<?php
/**
 * Vulk Engenharia - Update
 * 
 * Acesse: https://vulkengenharia.com.br/update.php
 * Baixa as últimas alterações do GitHub e atualiza o site.
 */

header('Content-Type: text/plain');

echo "=== VULK ENGENHARIA - UPDATE ===\n\n";

// Configurações
$repo_url = 'https://github.com/gabrielweb7/vulkengenharia.com.br.git';
$branch = 'main';
$target_dir = __DIR__;
$temp_dir = $target_dir . '/.git-temp-' . time();

// Verificar se já é um repositório git
exec('git rev-parse --git-dir 2>&1', $output, $code);
$is_git = ($code === 0);

if ($is_git) {
    // Já é git, só atualizar
    $commands = [
        'git fetch origin main' => 'Buscando alterações...',
        'git reset --hard origin/main' => 'Aplicando atualizações...',
        'git clean -fd' => 'Limpando arquivos...',
        'git log -1 --oneline' => 'Versão atual:'
    ];
    
    foreach ($commands as $cmd => $desc) {
        echo $desc . "\n";
        echo str_repeat('-', 40) . "\n";
        
        $output = [];
        $code = 0;
        exec($cmd . ' 2>&1', $output, $code);
        
        foreach ($output as $line) {
            echo $line . "\n";
        }
        
        if ($code !== 0) {
            echo "[ERRO] Comando falhou\n";
        }
        
        echo "\n";
    }
} else {
    // Não é git - clonar em pasta temporária e mover
    echo "Primeira execução - clonando repositório...\n";
    echo str_repeat('-', 40) . "\n";
    
    // Criar diretório temporário
    if (!mkdir($temp_dir, 0755, true)) {
        echo "✗ Erro: Não foi possível criar diretório temporário\n";
        exit;
    }
    
    // Clonar no temporário
    $clone_cmd = "git clone --depth 1 --branch $branch " . escapeshellarg($repo_url) . " " . escapeshellarg($temp_dir) . " 2>&1";
    exec($clone_cmd, $output, $code);
    
    foreach ($output as $line) {
        echo $line . "\n";
    }
    
    if ($code !== 0) {
        echo "\n✗ Erro ao clonar\n";
        // Limpar temp
        exec('rm -rf ' . escapeshellarg($temp_dir));
        exit;
    }
    
    echo "\nMovendo arquivos...\n";
    echo str_repeat('-', 40) . "\n";
    
    // Listar arquivos do temp (exceto .git)
    $files = scandir($temp_dir);
    $moved = 0;
    
    foreach ($files as $file) {
        // Preservar update.php atual (não sobrescrever)
        if ($file === '.' || $file === '..' || $file === '.git' || $file === 'update.php') {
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
    echo "ℹ update.php preservado (não alterado)\n";
    
    // Mover também a pasta .git
    if (rename($temp_dir . '/.git', $target_dir . '/.git')) {
        echo "✓ Repositório git configurado\n";
    }
    
    // Limpar temp
    exec('rm -rf ' . escapeshellarg($temp_dir));
    
    echo "\n✓ Site atualizado com sucesso!\n";
}

echo "\n=== FIM ===\n";
