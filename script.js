// 1. Səhifə Keçidləri
function showSection(id) {
    const sections = document.querySelectorAll('.content-view');
    sections.forEach(s => s.classList.remove('active'));
    
    document.getElementById(id).classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// 2. Xidmət Detalları (Bütün düymələr artıq işləyir)
const serviceData = {
    tax: {
        title: "Vergi Strategiyası",
        desc: "Biznesinizin vergi yükünü qanun çərçivəsində minimuma endiririk. Xidmətə daxildir: Beynəlxalq vergi planlaması, Transfer qiymətqoyma və vergi auditi üzrə tam bələdçilik.",
        img: "https://images.unsplash.com/photo-1554224154-26032ffc0d07" // Qapaqdakı ilə eyni link
    },
    audit: {
        title: "Audit & Analitika",
        desc: "Maliyyə hesabatlarınızın dəqiqliyini təmin edirik. Daxili nəzarət sistemlərinin qurulması və risk menecmenti üzrə ixtisaslaşmışıq.",
        img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f"
    },
    legal: {
        title: "Korporativ Hüquq",
        desc: "Biznesin qeydiyyatından tutmuş, ləğvinə qədər bütün mərhələlərdə hüquqi dəstək. Müqavilələrin hazırlanması və məhkəmə təmsilçiliyi.",
        img: "https://images.unsplash.com/photo-1505664194779-8beaceb93744"
    },
    corp: {
        title: "Holdinqlər üçün Həllər",
        desc: "Böyük şirkətlər qrupu üçün konsolidə edilmiş hesabatların hazırlanması və struktur islahatları üzrə strateji məsləhətlər.",
        img: "https://images.unsplash.com/photo-1497366811353-6870744d04b2"
    },
    startup: {
        title: "Startaplar üçün İnkubasiya",
        desc: "Texnopark rezidentliyi, vergi güzəştləri və investisiya cəlbi mərhələsində maliyyə bələdçiliyi.",
        img: "https://images.unsplash.com/photo-1559136555-9303baea8ebd"
    }
};

function openServiceDetail(key) {
    const item = serviceData[key];
    const modal = document.getElementById('serviceModal');
    const content = document.getElementById('modal-body-content');

    content.innerHTML = `
        <div class="row align-items-center">
            <div class="col-md-5">
                <img src="${item.img}?auto=format&fit=crop&w=500" class="img-fluid border-gold">
            </div>
            <div class="col-md-7 ps-md-5">
                <h2 style="font-family: 'Cormorant Garamond', serif; font-size: 45px; color: #c5a059;">${item.title}</h2>
                <p style="color: #aaa; line-height: 1.8; margin: 25px 0;">${item.desc}</p>
                <button class="btn-gold" onclick="closeServiceDetail(); showSection('contact');">MƏSLƏHƏT AL</button>
            </div>
        </div>
    `;
    modal.style.display = 'flex';
}

function closeServiceDetail() {
    document.getElementById('serviceModal').style.display = 'none';
}

// 3. Form İdarəetməsi
function handleForm() {
    alert("Hörmətli müştəri, sorğunuz VIP statusu ilə qəbul edildi. Tezliklə sizinlə əlaqə saxlanılacaq.");
    document.getElementById('proForm').reset();
}

function openBooking() {
    prompt("Zəhmət olmasa mobil nömrənizi qeyd edin (Sizə geri zəng ediləcək):");
}

// Scroll effekti
window.addEventListener('scroll', () => {
    let nav = document.querySelector('.main-nav');
    if (window.scrollY > 80) nav.style.padding = '15px 50px';
    else nav.style.padding = '25px 50px';
});