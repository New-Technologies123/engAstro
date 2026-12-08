<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER["REQUEST_METHOD"] === "POST") {

    $data = json_decode(file_get_contents("php://input"), true);

    $name = htmlspecialchars($data['name'] ?? '');
    $email = htmlspecialchars($data['email'] ?? '');
    $phone = htmlspecialchars($data['phone'] ?? '');
    $messageText = htmlspecialchars($data['message'] ?? '');

    // ✅ Получаем состояние чекбоксов
    $agreement = !empty($data['agreement']) ? '✅ YES' : '❌ NO';
    $privacyAgreement = !empty($data['privacyAgreement']) ? '✅ YES' : '❌ NO';

    // ✅ Метаданные
    $date = date("d.m.Y H:i:s"); // Локальное время
    $dateISO = gmdate("c"); // ISO 8601 (UTC)
    $policyVersion = 'v1.0 (1 April 2024)';
    $ip = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
    $userAgent = $_SERVER['HTTP_USER_AGENT'] ?? 'unknown';
    $referer = $_SERVER['HTTP_REFERER'] ?? 'Direct visit';
    
    // ✅ Формирование красивого письма
    $message = "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n";
    $message .= "📨 NEW WEBSITE INQUIRY\n";
    $message .= "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n\n";
    
    $message .= "👤 USER INFORMATION:\n";
    $message .= "────────────────────────────────────────\n";
    $message .= "Name: $name\n";
    $message .= "Email: $email\n";
    $message .= "Phone: $phone\n\n";
    
    $message .= "💬 MESSAGE:\n";
    $message .= "────────────────────────────────────────\n";
    $message .= "$messageText\n\n";
    
    $message .= "✅ CONSENT:\n";
    $message .= "────────────────────────────────────────\n";
    $message .= "Consent to personal data processing: $agreement\n";
    $message .= "Privacy policy acknowledgment: $privacyAgreement\n\n";
    
    $message .= "📊 TECHNICAL INFORMATION:\n";
    $message .= "────────────────────────────────────────\n";
    $message .= "Date and time: $date\n";
    $message .= "Timestamp (UTC): $dateISO\n";
    $message .= "Privacy policy version: $policyVersion\n";
    $message .= "IP address: $ip\n";
    $message .= "Source: $referer\n";
    $message .= "User-Agent: $userAgent\n";
    $message .= "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n";

    // Email получателя
    $to = "nt@tech-new.ru";
    $subject = "=?UTF-8?B?" . base64_encode("📨 New website inquiry") . "?=";

    // Заголовки письма
    $headers = "MIME-Version: 1.0\r\n";
    $headers .= "Content-type: text/plain; charset=UTF-8\r\n";
    $headers .= "From: no-reply@tech-new.ru\r\n";
    $headers .= "Reply-To: $email\r\n";
    $headers .= "X-Mailer: PHP/" . phpversion();

    // Логирование для отладки
    $logData = [
        'timestamp' => date('Y-m-d H:i:s'),
        'to' => $to,
        'subject' => $subject,
        'from' => $email,
        'name' => $name,
        'agreement' => $agreement,
        'privacyAgreement' => $privacyAgreement,
        'ip' => $ip
    ];
    
    // Сохраняем лог (опционально)
    $logFile = 'form-submissions.log';
    file_put_contents($logFile, json_encode($logData) . PHP_EOL, FILE_APPEND);

    // Отправка письма
    if (mail($to, $subject, $message, $headers)) {
        echo json_encode([
            "success" => true,
            "message" => "Your message has been sent successfully."
        ]);
    } else {
        error_log("Mail send failed to: $to");
        echo json_encode([
            "success" => false,
            "error" => "Unable to send your message. Please try again later."
        ]);
    }

} else {
    echo json_encode([
        "success" => false,
        "error" => "Invalid request method. Use POST."
    ]);
}
?>