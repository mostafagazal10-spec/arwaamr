<?php
// معالجة فورم التواصل
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $name    = htmlspecialchars($_POST['name']);
    $email   = htmlspecialchars($_POST['email']);
    $message = htmlspecialchars($_POST['message']);

    $to      = "yourmail@example.com"; // ✨ غيّر ده لإيميلك
    $subject = "رسالة جديدة من موقعك";
    $body    = "الاسم: $name\nالبريد: $email\n\nالرسالة:\n$message";
    $headers = "From: $email";

    if (mail($to, $subject, $body, $headers)) {
        $success = "تم إرسال رسالتك بنجاح ✅";
    } else {
        $error = "حصل خطأ حاول تاني ❌";
    }
}
?>

<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8">
  <title>ARWA ELREIDY - Marketing Agency</title>
  <style>
    body {margin:0;font-family:sans-serif;transition:background .3s,color .3s;}
    header {display:flex;justify-content:space-between;align-items:center;padding:15px;background:#111;color:#fff;}
    header img {height:50px;}
    nav a {margin:0 10px;color:#fff;text-decoration:none;font-weight:bold;}
    .hero {text-align:center;padding:60px;background:linear-gradient(45deg,#111,#444);color:#fff;}
    .services,.portfolio,.contact {padding:40px;text-align:center;}
    .services h2,.portfolio h2,.contact h2 {margin-bottom:20px;}
    .service-box {background:#f9f9f9;padding:20px;margin:10px;border-radius:10px;display:inline-block;width:250px;vertical-align:top;}
    .dark .service-box {background:#222;color:#fff;}
    footer {background:#111;color:#fff;padding:20px;text-align:center;}
    button {padding:10px 20px;margin:10px;cursor:pointer;border:none;border-radius:5px;}
    form {max-width:400px;margin:0 auto;text-align:left;}
    form input,form textarea {width:100%;padding:10px;margin:8px 0;border-radius:5px;border:1px solid #ccc;}
  </style>
</head>
<body>
  <header>
    <img src="logo.png" alt="ARWA ELREIDY">
    <nav>
      <a href="#services">الخدمات</a>
      <a href="#portfolio">أعمالنا</a>
      <a href="#contact">تواصل معنا</a>
    </nav>
    <div>
      <button onclick="toggleTheme()">🌙/☀️</button>
      <button onclick="toggleLang()">EN/AR</button>
    </div>
  </header>

  <section class="hero">
    <h1 id="hero-title">مرحباً بكم في ARWA ELREIDY</h1>
    <p id="hero-text">وكالة تسويق إلكتروني تخدم الشركات الكبيرة بأفكار مبتكرة</p>
  </section>

  <section class="services" id="services">
    <h2 id="services-title">خدماتنا</h2>
    <div class="service-box">توثيق الصفحات</div>
    <div class="service-box">فيديوهات وصور بالذكاء الاصطناعي</div>
    <div class="service-box">زيادة التفاعل والمتابعين</div>
    <div class="service-box">تصميم جرافيك</div>
    <div class="service-box">أمن سيبراني</div>
    <div class="service-box">إنشاء ويب سايت</div>
    <div class="service-box">موبايل أبلكيشن</div>
    <div class="service-box">إدارة صفحات</div>
    <div class="service-box">ميديا باير</div>
  </section>

  <section class="portfolio" id="portfolio">
    <h2 id="portfolio-title">أعمالنا</h2>
    <p>معرض الأعمال سيظهر هنا.</p>
  </section>

  <section class="contact" id="contact">
    <h2 id="contact-title">تواصل معنا</h2>
    <?php if(!empty($success)) echo "<p style='color:green;'>$success</p>"; ?>
    <?php if(!empty($error)) echo "<p style='color:red;'>$error</p>"; ?>
    <form method="POST">
      <label>الاسم</label>
      <input type="text" name="name" required>
      <label>البريد الإلكتروني</label>
      <input type="email" name="email" required>
      <label>الرسالة</label>
      <textarea name="message" required></textarea>
      <button type="submit">إرسال</button>
    </form>
  </section>

  <footer>
    <p>© 2025 ARWA ELREIDY - All Rights Reserved</p>
  </footer>

  <script>
    function toggleTheme(){
      document.body.classList.toggle('dark');
    }
    function toggleLang(){
      let lang = document.documentElement.lang;
      if(lang === "ar"){
        document.documentElement.lang = "en";
        document.documentElement.dir = "ltr";
        document.getElementById("hero-title").innerText = "Welcome to ARWA ELREIDY";
        document.getElementById("hero-text").innerText = "A digital marketing agency serving enterprises with innovation";
        document.getElementById("services-title").innerText = "Our Services";
        document.getElementById("portfolio-title").innerText = "Portfolio";
        document.getElementById("contact-title").innerText = "Contact Us";
      } else {
        document.documentElement.lang = "ar";
        document.documentElement.dir = "rtl";
        document.getElementById("hero-title").innerText = "مرحباً بكم في ARWA ELREIDY";
        document.getElementById("hero-text").innerText = "وكالة تسويق إلكتروني تخدم الشركات الكبيرة بأفكار مبتكرة";
        document.getElementById("services-title").innerText = "خدماتنا";
        document.getElementById("portfolio-title").innerText = "أعمالنا";
        document.getElementById("contact-title").innerText = "تواصل معنا";
      }
    }
  </script>
</body>
</html>