<?php
/**
 * Vulk Engenharia - Git Auto-Deploy
 * 
 * Atualiza o site automaticamente via git pull.
 * Requer configuração de cron job ou webhook do GitHub.
 */

// Configuração: Acesso livre (sem autenticação)
// Aviso: Use apenas em ambiente de desenvolvimento ou com proteção de IP
$restrict_ip = false; // Defina como true para restringir por IP
$allowed_ips = ['127.0.0.1', '::1']; // IPs permitidos (localhost)

if ($restrict_ip) {
    $client_ip = $_SERVER['REMOTE_ADDR'] ?? '0.0.0.0';
    if (!in_array($client_ip, $allowed_ips)) {
        http_response_code(403);
        die(json_encode([
            'status' => 'error',
            'message' => 'Acesso negado. IP não autorizado: ' . $client_ip
        ]));
    }
}

// Configurações do repositório
$repo_url = 'https://github.com/gabrielweb7/vulkengenharia.com.br.git';
$branch = 'main';
$project_dir = __DIR__; // Diretório onde está o update.php

// Log file
$log_file = __DIR__ . '/deploy.log';

/**
 * Executa comando shell e retorna saída
 */
function exec_command($command, $log_file) {
    $output = [];
    $return_code = 0;
    
    exec($command . ' 2>&1', $output, $return_code);
    
    // Log
    $timestamp = date('Y-m-d H:i:s');
    $log_entry = "[$timestamp] CMD: $command\n";
    $log_entry .= "[$timestamp] OUTPUT:\n" . implode("\n", $output) . "\n";
    $log_entry .= "[$timestamp] CODE: $return_code\n";
    $log_entry .= str_repeat('-', 50) . "\n";
    
    file_put_contents($log_file, $log_entry, FILE_APPEND | LOCK_EX);
    
    return [
        'output' => $output,
        'code' => $return_code,
        'success' => $return_code === 0
    ];
}

// Headers para JSON
header('Content-Type: application/json');

$result = [
    'status' => 'success',
    'timestamp' => date('Y-m-d H:i:s'),
    'steps' => []
];

// 1. Verificar se estamos em um repositório git
$git_check = exec_command('git rev-parse --git-dir', $log_file);
if (!$git_check['success']) {
    // Inicializar repositório se não existir
    $result['steps'][] = [
        'step' => 'git_init',
        'status' => 'running',
        'message' => 'Inicializando repositório git...'
    ];
    
    $init = exec_command('git init', $log_file);
    $result['steps'][] = [
        'step' => 'git_init',
        'status' => $init['success'] ? 'ok' : 'error',
        'output' => $init['output']
    ];
    
    if (!$init['success']) {
        http_response_code(500);
        $result['status'] = 'error';
        $result['message'] = 'Falha ao inicializar git';
        echo json_encode($result, JSON_PRETTY_PRINT);
        exit;
    }
    
    // Configurar remote
    exec_command('git remote add origin ' . escapeshellarg($repo_url), $log_file);
}

// 2. Fetch e checkout forçado
$result['steps'][] = [
    'step' => 'git_fetch',
    'status' => 'running',
    'message' => 'Buscando alterações do repositório...'
];

$fetch = exec_command('git fetch origin ' . escapeshellarg($branch), $log_file);
$result['steps'][] = [
    'step' => 'git_fetch',
    'status' => $fetch['success'] ? 'ok' : 'error',
    'output' => $fetch['output']
];

// 3. Reset hard para último commit (limpa alterações locais)
$result['steps'][] = [
    'step' => 'git_reset',
    'status' => 'running',
    'message' => 'Aplicando atualizações...'
];

$reset = exec_command('git reset --hard origin/' . escapeshellarg($branch), $log_file);
$result['steps'][] = [
    'step' => 'git_reset',
    'status' => $reset['success'] ? 'ok' : 'error',
    'output' => $reset['output']
];

// 4. Limpar arquivos não rastreados
$result['steps'][] = [
    'step' => 'git_clean',
    'status' => 'running',
    'message' => 'Limpando arquivos temporários...'
];

$clean = exec_command('git clean -fd', $log_file);
$result['steps'][] = [
    'step' => 'git_clean',
    'status' => $clean['success'] ? 'ok' : 'warning',
    'output' => $clean['output']
];

// 5. Verificar versão atual
$version = exec_command('git log -1 --oneline', $log_file);
$result['current_commit'] = $version['success'] ? $version['output'][0] : 'unknown';

// Verificar se houve erro em algum passo crítico
$critical_steps = ['git_fetch', 'git_reset'];
$has_error = false;

foreach ($result['steps'] as $step) {
    if (in_array($step['step'], $critical_steps) && $step['status'] === 'error') {
        $has_error = true;
        break;
    }
}

if ($has_error) {
    http_response_code(500);
    $result['status'] = 'error';
    $result['message'] = 'Deploy falhou. Verifique o log em deploy.log';
} else {
    $result['message'] = 'Deploy realizado com sucesso!';
}

// Output JSON formatado
echo json_encode($result, JSON_PRETTY_PRINT);
