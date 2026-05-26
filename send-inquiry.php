<?php

// ================= SECURITY CHECK =================
if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    header("Location: index.html");
    exit();
}

// ================= DATA EXTRACTION & SANITIZATION =================
$name    = htmlspecialchars(trim($_POST['name'] ?? ''), ENT_QUOTES, 'UTF-8');
$phone   = preg_replace("/[^0-9]/", "", $_POST['phone'] ?? '');
$email   = filter_var(trim($_POST['email'] ?? ''), FILTER_SANITIZE_EMAIL);
$dateVal = htmlspecialchars(trim($_POST['date'] ?? ''), ENT_QUOTES, 'UTF-8');
$people  = htmlspecialchars(trim($_POST['people'] ?? ''), ENT_QUOTES, 'UTF-8');
$package = htmlspecialchars(trim($_POST['package'] ?? 'General Inquiry'), ENT_QUOTES, 'UTF-8');

// ================= INPUT VALIDATION =================
$errors = [];

if (empty($name) || strlen($name) < 3) {
    $errors[] = "Please enter your full name (minimum 3 characters).";
}

if (empty($phone) || strlen($phone) !== 10) {
    $errors[] = "Please enter a valid 10-digit Indian mobile number.";
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    $errors[] = "Please enter a valid email address.";
}

if (empty($dateVal)) {
    $errors[] = "Please select a travel date.";
}

if (empty($people)) {
    $errors[] = "Please select the number of travelers.";
}

if (!empty($errors)) {
    if (isset($_POST['ajax'])) {
        echo json_encode(["status" => "error", "message" => implode(" ", $errors)]);
        exit();
    }
    echo "Validation failed: " . implode(" ", $errors);
    exit();
}

// ================= EMAIL CONFIGURATION =================
$to = "sumitsharma639861@gmail.com";
$subject = "New Tour Inquiry from " . $name . " (" . $phone . ")";

$fromEmail = "no-reply@sumittravels.com";
$fromName  = "Sumit Tour & Travels";
$timestamp = date("d M Y, h:i A");

// ================= MESSAGE BODY =================
$message = "
<html>
<head>
  <style>
    body { font-family: Arial, sans-serif; background-color: #f8fafc; color: #0f172a; padding: 20px; }
    .card { background-color: #ffffff; border-radius: 12px; border: 1px solid #e2e8f0; padding: 30px; max-width: 600px; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05); }
    h2 { color: #0d9488; font-size: 20px; border-bottom: 2px solid #ecfeff; padding-bottom: 10px; margin-top: 0; }
    table { width: 100%; border-collapse: collapse; margin-top: 20px; }
    th, td { text-align: left; padding: 12px; border-bottom: 1px solid #f1f5f9; }
    th { color: #475569; width: 35%; font-weight: bold; }
    td { color: #0f172a; }
    .footer { margin-top: 25px; font-size: 12px; color: #94a3b8; text-align: center; }
  </style>
</head>
<body>
  <div class='card'>
    <h2>👑 New Shimla Manali Tour Booking Enquiry</h2>
    <table>
      <tr><th>Full Name</th><td>$name</td></tr>
      <tr><th>Mobile Number</th><td>$phone</td></tr>
      <tr><th>Email Address</th><td>$email</td></tr>
      <tr><th>Travel Date</th><td>$dateVal</td></tr>
      <tr><th>Travelers Count</th><td>$people</td></tr>
      <tr><th>Requested Tour</th><td>$package</td></tr>
      <tr><th>Received Time</th><td>$timestamp</td></tr>
    </table>
    <div class='footer'>
      © " . date("Y") . " Sumit Tour & Travels • Delhi NCR's Trusted Shimla Manali Experts
    </div>
  </div>
</body>
</html>
";

// ================= HEADERS =================
$headers  = "MIME-Version: 1.0\r\n";
$headers .= "Content-type:text/html;charset=UTF-8\r\n";
$headers .= "From: $fromName <$fromEmail>\r\n";
$headers .= "Reply-To: $email\r\n";

// ================= SEND EMAIL =================
if (mail($to, $subject, $message, $headers)) {
    if (isset($_POST['ajax'])) {
        echo json_encode(["status" => "success"]);
        exit();
    }
    header("Location: thank-you.html");
    exit();
} else {
    if (isset($_POST['ajax'])) {
        echo json_encode(["status" => "error", "message" => "Mail server error. Please try again or call us directly."]);
        exit();
    }
    echo "Mail sending failed. Please try again or call us.";
}

?>