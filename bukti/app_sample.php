<?php
// Potongan kode autentikasi sederhana
$user = $_POST['username'];
$pass = $_POST['password'];

// Query langsung tanpa validasi/prepared statement
$query = "SELECT * FROM users WHERE username = '$user' AND password = '$pass'";
$result = mysqli_query($conn, $query);

if (mysqli_num_rows($result) > 0) {
    echo "Login berhasil sebagai " . $user;
} else {
    echo "Login gagal";
}
?>
