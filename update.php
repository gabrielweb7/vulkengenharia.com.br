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
$temp_dir = $target_dir . '/.update-temp-' . time();

// Verificar se já é um repositório git (no diretório correto)
exec('cd ' . escapeshellarg($target_dir) . ' && git rev-parse --git-dir 2>&1', $output, $code);
$is_git = ($code === 0);

if ($is_git) {
    // Já é git, só atualizar via SSH
    echo "Repositório encontrado em: $target_dir\n\n";
    
    $commands = [
        'git fetch origin ' . $branch => 'Buscando alterações via SSH...',
        'git reset --hard origin/' . $branch => 'Aplicando atualizações...',
        'git clean -fd' => 'Limpando arquivos locais...',
        'git log -1 --oneline' => 'Versão atual:'
    ];
    
    foreach ($commands as $cmd => $desc) {
        echo $desc . "\n";
        echo str_repeat('-', 40) . "\n";
        
        $output = [];
        $code = 0;
        // SEMPRE executar do diretório target
        exec('cd ' . escapeshellarg($target_dir) . ' && ' . $cmd . ' 2>&1', $output, $code);
        
        foreach ($output as $line) {
            echo $line . "\n";
        }
        
        if ($code !== 0) {
            echo "[ERRO] Comando falhou (code: $code)\n";
            if (strpos(implode("\n", $output), 'Permission denied') !== false) {
                echo "\n⚠ SSH não configurado! Verifique:\n";
                echo "1. Chave SSH adicionada no GitHub Deploy keys?\n";
                echo "2. ssh -T git@github.com funcionou?\n";
            }
        }
        
        echo "\n";
    }
    
    // Criar/atualizar arquivo de versão
    $version_output = [];
    exec('cd ' . escapeshellarg($target_dir) . ' && git log -1 --format="%h %s" --date=short 2>&1', $version_output);
    if (!empty($version_output) && !empty($version_output[0]) && !strpos($version_output[0], 'fatal')) {
        $version = $version_output[0];
        file_put_contents($target_dir . '/version.json', json_encode([
            'commit' => $version,
            'date' => date('Y-m-d H:i:s'),
            'branch' => $branch
        ], JSON_PRETTY_PRINT));
        echo "✓ version.json atualizado: $version\n";
    }
} else {
    // Primeira execução - clonar via SSH
    echo "Primeira execução - clonando via SSH...\n";
    echo str_repeat('-', 40) . "\n";
    
    // Criar diretório temporário
    if (!mkdir($temp_dir, 0755, true)) {
        echo "✗ Erro: Não foi possível criar diretório temporário\n";
        exit;
    }
    
    // Clonar via SSH
    $clone_cmd = "git clone --depth 1 --branch $branch " . escapeshellarg($repo_ssh) . " " . escapeshellarg($temp_dir) . " 2>&1";
    exec($clone_cmd, $output, $code);
    
    foreach ($output as $line) {
        echo $line . "\n";
    }
    
    if ($code !== 0) {
        echo "\n✗ Erro ao clonar via SSH\n";
        if (strpos(implode("\n", $output), 'Permission denied') !== false ||
            strpos(implode("\n", $output), 'Could not resolve') !== false) {
            echo "\n⚠ SSH não configurado! Siga:\n";
            echo "1. ssh-keygen -t ed25519 -C 'deploy@vulk'\n";
            echo "2. cat ~/.ssh/id_ed25519.pub\n";
            echo "3. Adicione a chave em GitHub > Settings > Deploy keys\n";
            echo "4. ssh -T git@github.com\n";
        }
        // Limpar temp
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
    
    echo "\n✓ Site atualizado! Próximas vezes: git fetch + reset\n";
}

echo "\n=== FIM ===\n";
