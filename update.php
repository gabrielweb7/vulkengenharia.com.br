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

// Verificar se é um repositório git
exec('git rev-parse --git-dir 2>&1', $output, $code);
$is_git = ($code === 0);

if (!$is_git) {
    echo "Inicializando repositório...\n";
    echo str_repeat('-', 40) . "\n";
    
    // Clonar o repositório
    $clone_cmd = "git clone --depth 1 --branch $branch " . escapeshellarg($repo_url) . " . 2>&1";
    exec($clone_cmd, $output, $code);
    
    foreach ($output as $line) {
        echo $line . "\n";
    }
    
    if ($code === 0) {
        echo "\n✓ Repositório clonado com sucesso!\n";
    } else {
        echo "\n✗ Erro ao clonar. Verifique se o Git está instalado.\n";
        exit;
    }
} else {
    // Comandos para atualizar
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
}

echo "\n=== FIM ===\n";
