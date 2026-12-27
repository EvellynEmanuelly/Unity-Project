<?php
declare(strict_types=1);
session_set_cookie_params(['httponly'=>true,'samesite'=>'Lax','path'=>'/']);
session_start();
if (!isset($_SESSION['formData']) || !is_array($_SESSION['formData'])) {
    header('Location: index.html#contato');
    exit;
}
$formData = $_SESSION['formData'];
unset($_SESSION['formData']);
$e = static fn($v): string => htmlspecialchars((string)$v, ENT_QUOTES, 'UTF-8');
?>
<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Mensagem enviada — UnityPlay</title>
<link rel="stylesheet" href="styles.css?v=1.5.2">
</head>
<body>
<main class="section">
  <h1>Dados enviados</h1>
  <p><strong>Nome:</strong> <?= $e($formData['name'] ?? '') ?></p>
  <p><strong>E-mail:</strong> <?= $e($formData['email'] ?? '') ?></p>
  <p><strong>Comentário:</strong> <?= $e($formData['comment'] ?? '') ?></p>
  <p><a class="btn" href="index.html#contato">Voltar para o formulário</a></p>
</main>
</body>
</html>
