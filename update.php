<?php
/**
 * Vulk Engenharia - Update via GitHub Token
 * 
 * Acesse: https://vulkengenharia.com.br/update.php
 * 
 * CONFIGURAÇÃO:
 * 1. Gere um token em: github.com > Settings > Developer settings > Personal access tokens > Tokens (classic)
 * 2. Clique "Generate new token (classic)"
 * 3. Marque apenas "repo" (acesso completo aos repositórios privados)
 * 4. Cole o token abaixo (substitua GITHUB_TOKEN_AQUI)
 */

header('Content-Type: text/plain');

echo "=== VULK ENGENHARIA - UPDATE ===\n\n";

// 🔑 COLE SEU TOKEN AQUI (substitua GITHUB_TOKEN_AQUI pelo token real)
$github_token = 'GITHUB_TOKEN_AQUI';

// Verificar se token foi configurado
if ($github_token === 'GITHUB_TOKEN_AQUI' || empty($github_token)) {
    echo "⚠ TOKEN NÃO CONFIGURADO!\n\n";
    echo "Como configurar:\n";
    echo "1. Vá em: github.com > Settings > Developer settings\n";
    echo "2. Personal access tokens > Tokens (classic)\n";
    echo "3. Generate new token > Marque 'repo'\n";
    echo "4. Copie o token e cole no update.php na linha 15\n";
    echo "5. Suba o arquivo atualizado para o Hostgator\n";
    exit;
}

// Configurações
$github_user = 'gabrielweb7';
$repo_name = 'vulkengenharia.com.br';
$branch = 'main';
$target_dir = __DIR__;
$temp_dir = $target_dir . '/.update-temp-' . time();

// URL do repositório com token embutido
$repo_url = "https://$github_token@github.com/$github_user/$repo_name.git";

// Verificar se já é um repositório git
exec('git rev-parse --git-dir 2>&1', $output, $code);
$is_git = ($code === 0);

if ($is_git) {
    // Já é git, só atualizar via token
    $commands = [
        'git fetch origin ' . $branch => 'Buscando alterações...',
        'git reset --hard origin/' . $branch => 'Aplicando atualizações...',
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
            if (strpos(implode("\n", $output), 'Authentication failed') !== false) {
                echo "\n⚠ Token inválido ou expirado!\n";
                echo "Gere um novo token em: GitHub > Settings > Developer settings > Tokens\n";
            }
        }
        
        echo "\n";
    }
} else {
    // Primeira execução - clonar via token
    echo "Primeira execução - clonando repositório...\n";
    echo str_repeat('-', 40) . "\n";
    
    // Criar diretório temporário
    if (!mkdir($temp_dir, 0755, true)) {
        echo "✗ Erro: Não foi possível criar diretório temporário\n";
        exit;
    }
    
    // Clonar com token na URL
    $clone_cmd = "git clone --depth 1 --branch $branch " . escapeshellarg($repo_url) . " " . escapeshellarg($temp_dir) . " 2>&1";
    exec($clone_cmd, $output, $code);
    
    foreach ($output as $line) {
        // Esconder o token no output (segurança)
        $line = str_replace($github_token, '***TOKEN***', $line);
        echo $line . "\n";
    }
    
    if ($code !== 0) {
        echo "\n✗ Erro ao clonar\n";
        if (strpos(implode("\n", $output), 'Authentication failed') !== false ||
            strpos(implode("\n", $output), '403') !== false) {
            echo "\n⚠ Token inválido! Verifique:\n";
            echo "1. O token está correto no código?\n";
            echo "2. O token tem permissão 'repo'?\n";
            echo "3. O token não expirou?\n";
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
    
    // Limpar temp
    exec('rm -rf ' . escapeshellarg($temp_dir));
    
    echo "\n✓ Site atualizado! Próximas vezes: git fetch + reset\n";
}

echo "\n=== FIM ===\n";
