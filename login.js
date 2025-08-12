document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.querySelector('.login-form');

    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();

            const username = document.getElementById('username').value;
            const password = document.getElementById('password').value;

            // ตรวจสอบข้อมูลล็อกอิน (ตัวอย่างง่ายๆ)
            if (username === 'employee' && password === 'password123') {
                // บันทึกสถานะการล็อกอินลงใน Local Storage
                localStorage.setItem('isLoggedIn', 'true');
                // เปลี่ยนเส้นทางไปยังหน้าสำหรับพนักงาน
                window.location.href = 'dashboard.html';
            } else {
                alert('ชื่อผู้ใช้งานหรือรหัสผ่านไม่ถูกต้อง');
            }
        });
    }
});