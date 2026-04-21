<?php
/**
 * Vulk Engenharia - Update via SSH
 * 
 * Acesse: https://vulkengenharia.com.br/update.php
 * 
 * REQUER: SSH configurado no Hostgator com chave adicionada no GitHub Deploy keys
 */

header('Content-Type: text/plain');

echo "=== VULK ENGENHARIA - UPDATE (SSH) ===\n\n";

// Configurações
$repo_ssh = 'git@github.com:gabrielweb7/vulkengenharia.com.br.git';
$branch = 'main';
$target_dir = __DIR__;

// Verificar se já é um repositório git (no diretório correto)
exec('cd ' . escapeshellarg($target_dir) . ' && git rev-parse --git-dir 2>&1', $output, $code);
$is_git = ($code === 0);

if ($is_git) {
    echo "Repositório encontrado em: $target_dir\n\n";
    
    // 1. Verificar versão atual
    $before_output = [];
    exec('cd ' . escapeshellarg($target_dir) . ' && git log -1 --oneline 2>&1', $before_output);
    $before_commit = !empty($before_output) ? $before_output[0] : 'desconhecido';
    echo "Versão ATUAL (antes): $before_commit\n";
    echo str_repeat('-', 40) . "\n\n";
    
    // 2. Fetch
    echo "Buscando alterações no GitHub...\n";
    echo str_repeat('-', 40) . "\n";
    $fetch_output = [];
    $fetch_code = 0;
    exec('cd ' . escapeshellarg($target_dir) . ' && git fetch origin ' . $branch . ' 2>&1', $fetch_output, $fetch_code);
    foreach ($fetch_output as $line) {
        echo $line . "\n";
    }
    echo "\n";
    
    // 3. Verificar se há novidades
    $remote_output = [];
    exec('cd ' . escapeshellarg($target_dir) . ' && git log origin/' . $branch . ' -1 --oneline 2>&1', $remote_output);
    $remote_commit = !empty($remote_output) ? $remote_output[0] : 'desconhecido';
    echo "Versão REMOTA (GitHub): $remote_commit\n";
    echo str_repeat('-', 40) . "\n\n";
    
    if ($before_commit === $remote_commit) {
        echo "✓ Nada novo para atualizar.\n";
        echo "  Local e remoto estão no mesmo commit.\n\n";
    } else {
        echo "Novas alterações detectadas! Atualizando...\n\n";
        
        // 4. Reset hard para o commit remoto
        echo "Aplicando atualizações...\n";
        echo str_repeat('-', 40) . "\n";
        $reset_output = [];
        $reset_code = 0;
        exec('cd ' . escapeshellarg($target_dir) . ' && git reset --hard origin/' . $branch . ' 2>&1', $reset_output, $reset_code);
        foreach ($reset_output as $line) {
            echo $line . "\n";
        }
        
        if ($reset_code === 0) {
            echo "\n✓ Arquivos atualizados com sucesso!\n";
            
            // 5. Limpar arquivos não rastreados (exceto update.php e version.json)
            echo "\nLimpando arquivos órfãos...\n";
            echo str_repeat('-', 40) . "\n";
            $clean_output = [];
            exec('cd ' . escapeshellarg($target_dir) . ' && git clean -fd 2>&1', $clean_output);
            foreach ($clean_output as $line) {
                // Ignorar se tentar remover update.php ou version.json
                if (strpos($line, 'update.php') !== false || strpos($line, 'version.json') !== false) {
                    echo "ℹ Preservado: $line\n";
                } else {
                    echo $line . "\n";
                }
            }
        } else {
            echo "\n✗ Erro ao aplicar atualizações (code: $reset_code)\n";
        }
        
        echo "\n";
    }
    
    // 6. Mostrar versão final
    echo "Versão atual (depois):\n";
    echo str_repeat('-', 40) . "\n";
    $after_output = [];
    exec('cd ' . escapeshellarg($target_dir) . ' && git log -1 --oneline 2>&1', $after_output);
    if (!empty($after_output)) {
        echo $after_output[0] . "\n";
    }
    
    // 7. Criar/atualizar arquivo de versão
    $version_output = [];
    exec('cd ' . escapeshellarg($target_dir) . ' && git log -1 --format="%h %s" 2>&1', $version_output);
    if (!empty($version_output) && !empty($version_output[0]) && strpos($version_output[0], 'fatal') === false) {
        $version = $version_output[0];
        file_put_contents($target_dir . '/version.json', json_encode([
            'commit' => $version,
            'date' => date('Y-m-d H:i:s'),
            'branch' => $branch
        ], JSON_PRETTY_PRINT));
        echo "\n✓ version.json atualizado\n";
    }
} else {
    echo "✗ Repositório git não encontrado em: $target_dir\n";
    echo "   Execute uma vez manualmente: git init && git remote add origin ... && git pull\n";
}

echo "\n=== FIM ===\n";
