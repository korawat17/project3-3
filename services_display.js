document.addEventListener('DOMContentLoaded', () => {
    // ดึงข้อมูลบริการจาก localStorage
    const storedData = localStorage.getItem('servicesData');
    const servicesData = storedData ? JSON.parse(storedData) : [
        // ถ้าไม่มีข้อมูลใน localStorage ให้ใช้ข้อมูลเริ่มต้นนี้
        { id: 1, title: 'งานก่อสร้างและต่อเติม', description: 'บริการรับเหมาก่อสร้างอาคาร, บ้านพักอาศัย, โรงงาน และงานต่อเติมทุกชนิด', icon: 'fas fa-hammer' },
        { id: 2, title: 'งานซ่อมแซมและบำรุงรักษา', description: 'แก้ไขปัญหาบ้านรั่วซึม, ระบบประปา, ไฟฟ้า, และงานบำรุงรักษาทั่วไป', icon: 'fas fa-tools' },
        { id: 3, title: 'งานทาสีและปรับปรุง', description: 'บริการทาสีบ้านและอาคารทั้งภายในและภายนอก พร้อมให้คำปรึกษาเรื่องสี', icon: 'fas fa-paint-roller' },
        { id: 4, title: 'งานระบบไฟฟ้าและประปา', description: 'ติดตั้งและวางระบบไฟฟ้า-ประปาสำหรับอาคารใหม่และปรับปรุงระบบเดิม', icon: 'fas fa-bolt' },
    ];

    const servicesContainer = document.getElementById('services-container');
    if (servicesContainer) {
        servicesContainer.innerHTML = '';
        servicesData.forEach(item => {
            const serviceItem = document.createElement('div');
            serviceItem.className = 'service-item';
            serviceItem.innerHTML = `
                <div class="service-icon"><i class="${item.icon}"></i></div>
                <div class="service-details">
                    <h3>${item.title}</h3>
                    <p>${item.description}</p>
                </div>
            `;
            servicesContainer.appendChild(serviceItem);
        });
    }
});