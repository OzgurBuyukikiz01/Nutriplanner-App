// Sayfa Yüklendiğinde Login Formunu Göster
document.getElementById('login').classList.add('active');

// Register Formuna Geçiş
document.getElementById('show-register').addEventListener('click', function (e) {
    e.preventDefault(); // Linkin varsayılan davranışını engelle
    document.getElementById('login').classList.remove('active'); // Login formunu gizle
    document.getElementById('register').classList.add('active'); // Register formunu göster
});

// Login Formuna Geri Dönüş
document.getElementById('show-login').addEventListener('click', function (e) {
    e.preventDefault(); // Linkin varsayılan davranışını engelle
    document.getElementById('register').classList.remove('active'); // Register formunu gizle
    document.getElementById('login').classList.add('active'); // Login formunu göster
});

// Login Formu Gönderildiğinde
document.querySelector('.login-form').addEventListener('submit', function (e) {
    e.preventDefault(); // Sayfanın yeniden yüklenmesini engelle

    // Simulating a successful login (you can replace this with real validation)
    alert('Login Successful!'); // Kullanıcıya başarılı mesajı göster

    // Redirecting to the home page using Flask's route for the index page
    window.location.href = '/'; // Flask route for the home page
});

// Register Formu Gönderildiğinde
document.querySelector('.register-form').addEventListener('submit', function (e) {
    e.preventDefault(); // Sayfanın yeniden yüklenmesini engelle
    alert('Registration Successful!'); // Kullanıcıya başarılı mesajı göster
});
