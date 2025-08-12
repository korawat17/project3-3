document.addEventListener('DOMContentLoaded', () => {
    // Smooth scroll สำหรับลิงก์ที่อยู่ภายในหน้าเดียวกัน
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            // e.preventDefault() จะหยุดการทำงานเริ่มต้นของลิงก์
            e.preventDefault();

            // เลื่อนไปยังส่วนของหน้าที่มี id ตรงกับ href ของลิงก์
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });
});