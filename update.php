<?php
/**
 * Vulk Engenharia - Update
 * 
 * Acesse: https://vulkengenharia.com.br/update.php
 * Baixa as últimas alterações do GitHub e atualiza o site.
 */

header('Content-Type: text/plain');

echo "=== VULK ENGENHARIA - UPDATE ===\n\n";

// Comandos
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

echo "=== FIM ===\n";
