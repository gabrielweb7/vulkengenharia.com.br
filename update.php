<?php
/**
 * Vulk Engenharia - Update
 * 
 * Acesse: https://vulkengenharia.com.br/update.php
 * Baixa o ZIP do GitHub e atualiza o site.
 */

header('Content-Type: text/plain');

echo "=== VULK ENGENHARIA - UPDATE ===\n\n";

// Configurações
$github_user = 'gabrielweb7';
$repo_name = 'vulkengenharia.com.br';
$branch = 'main';
$target_dir = __DIR__;
$temp_dir = $target_dir . '/.update-temp-' . time();
$zip_file = $temp_dir . '/download.zip';

// Criar diretório temporário
if (!mkdir($temp_dir, 0755, true)) {
    echo "✗ Erro: Não foi possível criar diretório temporário\n";
    exit;
}

echo "Baixando arquivos do GitHub...\n";
echo str_repeat('-', 40) . "\n";

// URL do ZIP (público ou privado com token)
$zip_url = "https://github.com/$github_user/$repo_name/archive/refs/heads/$branch.zip";

// Baixar ZIP
$zip_content = file_get_contents($zip_url);

if ($zip_content === false || strlen($zip_content) < 100) {
    echo "✗ Erro ao baixar. Verifique se o repositório é público.\n";
    echo "Se for privado, use: Settings > Manage access > Invite collaborators\n";
    // Limpar
    exec('rm -rf ' . escapeshellarg($temp_dir));
    exit;
}

// Salvar ZIP
file_put_contents($zip_file, $zip_content);
echo "✓ ZIP baixado (" . round(strlen($zip_content)/1024) . " KB)\n\n";

echo "Extraindo arquivos...\n";
echo str_repeat('-', 40) . "\n";

// Extrair ZIP
$zip = new ZipArchive();
if ($zip->open($zip_file) !== TRUE) {
    echo "✗ Erro ao abrir ZIP\n";
    exec('rm -rf ' . escapeshellarg($temp_dir));
    exit;
}

$zip->extractTo($temp_dir);
$zip->close();
echo "✓ ZIP extraído\n\n";

echo "Atualizando site...\n";
echo str_repeat('-', 40) . "\n";

// Pasta extraída (nome do repo + hash)
$extracted_dirs = glob($temp_dir . '/*', GLOB_ONLYDIR);
if (empty($extracted_dirs)) {
    echo "✗ Pasta não encontrada no ZIP\n";
    exec('rm -rf ' . escapeshellarg($temp_dir));
    exit;
}
$source_dir = $extracted_dirs[0];

// Listar e mover arquivos
$files = scandir($source_dir);
$moved = 0;
$preserved = 0;

foreach ($files as $file) {
    // Preservar update.php e .git
    if ($file === '.' || $file === '..' || $file === 'update.php') {
        if ($file === 'update.php') {
            $preserved++;
        }
        continue;
    }
    
    $src = $source_dir . '/' . $file;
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

echo "✓ $moved arquivos atualizados\n";
if ($preserved > 0) {
    echo "ℹ update.php preservado\n";
}

// Limpar temp
exec('rm -rf ' . escapeshellarg($temp_dir));

echo "\n✓ Site atualizado com sucesso!\n";
echo "\n=== FIM ===\n";
