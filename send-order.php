<?php
if ($_SERVER["REQUEST_METHOD"] === "POST") {
    // Pobierz dane z POST
    $name = htmlspecialchars($_POST['name']);
    $email = htmlspecialchars($_POST['email']);
    $address = htmlspecialchars($_POST['address']);
    $city = htmlspecialchars($_POST['city']);
    $postalCode = htmlspecialchars($_POST['postalCode']);
    $paymentMethod = htmlspecialchars($_POST['paymentMethod']);
    $cart = json_decode($_POST['cart'], true);

    $toAdmin = "kontakt@hurtowniarochu.pl";
    $subjectAdmin = "📦 Nowe zamówienie od $name";

    $messageAdmin = "Nowe zamówienie:\n\n";
    foreach ($cart as $item) {
        $messageAdmin .= "{$item['title']} x{$item['quantity']} - {$item['price']} zł\n";
    }
    $total = array_reduce($cart, fn($sum, $i) => $sum + $i['price'] * $i['quantity'], 0) + 20;
    $messageAdmin .= "\nDostawa: 20 zł\nRazem: $total zł\n\n";
    $messageAdmin .= "Dane klienta:\n$name\n$email\n$address, $city, $postalCode\n";
    $messageAdmin .= "Metoda płatności: $paymentMethod\n";

    $headersAdmin = "From: $name <$email>\r\nReply-To: $email\r\nContent-Type: text/plain; charset=UTF-8\r\n";

    mail($toAdmin, $subjectAdmin, $messageAdmin, $headersAdmin);

    // Mail do klienta
    $toClient = $email;
    $subjectClient = "Potwierdzenie zamówienia";
    $messageClient = "Dziękujemy za zamówienie, $name!\n\nTwoje zamówienie:\n";
    foreach ($cart as $item) {
        $messageClient .= "{$item['title']} x{$item['quantity']} - {$item['price']} zł\n";
    }
    $messageClient .= "\nDostawa: 20 zł\nRazem: $total zł\n\n";
    $messageClient .= "Adres dostawy:\n$address, $city, $postalCode\n";
    $messageClient .= "Metoda płatności: $paymentMethod\n\n";
    $messageClient .= "Pozdrawiamy, zespół ROCHU";

    $headersClient = "From: ROCHU <kontakt@hurtowniarochu.pl>\r\nContent-Type: text/plain; charset=UTF-8\r\n";

    mail($toClient, $subjectClient, $messageClient, $headersClient);

    echo json_encode(["status" => "ok"]);
} else {
    http_response_code(405);
    echo json_encode(["status" => "error", "message" => "Metoda nieobsługiwana"]);
}
?>
