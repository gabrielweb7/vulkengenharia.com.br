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
    
    // 2. Fetch completo
    echo "Buscando alterações no GitHub...\n";
    echo str_repeat('-', 40) . "\n";
    $fetch_output = [];
    $fetch_code = 0;
    exec('cd ' . escapeshellarg($target_dir) . ' && git fetch --all 2>&1', $fetch_output, $fetch_code);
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
        
        // Se ainda assim estiver em commit muito antigo, forçar clone
        if (strpos($before_commit, '904f6fd') !== false) {
            echo "⚠ ATENÇÃO: Repositório em commit antigo. Forçando clone completo...\n\n";
            // Remover .git e clonar novamente
            exec('rm -rf ' . escapeshellarg($target_dir . '/.git'));
            $is_git = false;
        }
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
            // Se falhar, forçar clone
            echo "Forçando clone completo...\n";
            exec('rm -rf ' . escapeshellarg($target_dir . '/.git'));
            $is_git = false;
        }
        
        echo "\n";
    }
    
    // 6. Mostrar versão final
    if ($is_git) {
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
    }
}

// Se não for git ou foi forçado a clonar novamente
if (!$is_git) {
    echo "Clonando repositório completo do GitHub...\n";
    echo str_repeat('-', 40) . "\n";
    
    $temp_dir = $target_dir . '/.update-temp-' . time();
    
    // Criar diretório temporário
    if (!mkdir($temp_dir, 0755, true)) {
        echo "✗ Erro: Não foi possível criar diretório temporário\n";
        exit;
    }
    
    // Clonar SEM --depth 1 (clone completo)
    $clone_cmd = "git clone --branch $branch " . escapeshellarg($repo_ssh) . " " . escapeshellarg($temp_dir) . " 2>&1";
    exec($clone_cmd, $output, $code);
    
    foreach ($output as $line) {
        echo $line . "\n";
    }
    
    if ($code !== 0) {
        echo "\n✗ Erro ao clonar\n";
        exec('rm -rf ' . escapeshellarg($temp_dir));
        exit;
    }
    
    echo "\nMovendo arquivos...\n";
    echo str_repeat('-', 40) . "\n";
    
    // Listar e mover arquivos (preservando update.php)
    $files = scandir($temp_dir);
    $moved = 0;
    $preserved = 0;
    
    foreach ($files as $file) {
        if ($file === '.' || $file === '..' || $file === 'update.php') {
            if ($file === 'update.php') {
                $preserved++;
            }
            continue;
        }
        
        $src = $temp_dir . '/' . $file;
        $dst = $target_dir . '/' . $file;
        
        // Se existe, remover primeiro
        if (file_exists($dst)) {
            if (is_dir($dst)) {
                exec('rm -rf ' . escapeshellarg($dst));
            } else {
                unlink($dst);
            }
        }
        
        // Mover
        if (rename($src, $dst)) {
            $moved++;
        }
    }
    
    echo "✓ $moved arquivos movidos\n";
    if ($preserved > 0) {
        echo "ℹ update.php preservado\n";
    }
    
    // Mover .git
    if (rename($temp_dir . '/.git', $target_dir . '/.git')) {
        echo "✓ Repositório configurado\n";
    }
    
    // Criar arquivo de versão
    $version_output = [];
    exec('cd ' . escapeshellarg($target_dir) . ' && git log -1 --format="%h %s" 2>&1', $version_output);
    if (!empty($version_output) && !empty($version_output[0])) {
        $version = $version_output[0];
        file_put_contents($target_dir . '/version.json', json_encode([
            'commit' => $version,
            'date' => date('Y-m-d H:i:s')
        ]));
        echo "✓ Versão: $version\n";
    }
    
    // Limpar temp
    exec('rm -rf ' . escapeshellarg($temp_dir));
    
    echo "\n✓ Site atualizado!\n";
}

echo "\n=== FIM ===\n";
