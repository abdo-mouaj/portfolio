/* ============================================
   PRELOADER
============================================ */
window.addEventListener('load', () => {
    const preloader = document.getElementById('preloader');
    if (preloader) {
        setTimeout(() => {
            preloader.classList.add('hide');
            setTimeout(() => {
                preloader.style.display = 'none';
            }, 500);
        }, 1000);
    }
});

/* ============================================
   TYPING EFFECT
============================================ */
const typingText = document.getElementById('typed-text');
const texts = [
    'Full Stack Developer',
    'Stage Septembre 2026',
    'React Developer',
    'Passionné par le code'
];
let textIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
    const currentText = texts[textIndex];
    
    if (isDeleting) {
        typingText.textContent = currentText.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typingText.textContent = currentText.substring(0, charIndex + 1);
        charIndex++;
    }
    
    if (!isDeleting && charIndex === currentText.length) {
        isDeleting = true;
        setTimeout(typeEffect, 2000);
        return;
    }
    
    if (isDeleting && charIndex === 0) {
        isDeleting = false;
        textIndex = (textIndex + 1) % texts.length;
        setTimeout(typeEffect, 500);
        return;
    }
    
    const speed = isDeleting ? 50 : 100;
    setTimeout(typeEffect, speed);
}

if (typingText) {
    typeEffect();
}

/* ============================================
   SCROLL PROGRESS BAR & BACK TO TOP
============================================ */
window.addEventListener('scroll', () => {
    const winScroll = document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;
    const progressBar = document.getElementById('scrollProgressBar');
    if (progressBar) {
        progressBar.style.width = scrolled + '%';
    }
    
    const backToTop = document.getElementById('backToTop');
    if (backToTop) {
        if (winScroll > 300) {
            backToTop.classList.add('show');
        } else {
            backToTop.classList.remove('show');
        }
    }
    
    const sections = document.querySelectorAll('.section');
    const navLinks = document.querySelectorAll('.nav-link-item');
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (winScroll >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

/* ============================================
   BACK TO TOP BUTTON
============================================ */
const backToTopBtn = document.getElementById('backToTop');
if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

/* ============================================
   DARK MODE
============================================ */
const darkModeBtn = document.getElementById('darkModeBtn');
if (darkModeBtn) {
    darkModeBtn.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        const icon = darkModeBtn.querySelector('i');
        if (document.body.classList.contains('dark-mode')) {
            icon.classList.remove('fa-moon');
            icon.classList.add('fa-sun');
            localStorage.setItem('darkMode', 'enabled');
        } else {
            icon.classList.remove('fa-sun');
            icon.classList.add('fa-moon');
            localStorage.setItem('darkMode', 'disabled');
        }
    });
    
    if (localStorage.getItem('darkMode') === 'enabled') {
        document.body.classList.add('dark-mode');
        darkModeBtn.querySelector('i').classList.remove('fa-moon');
        darkModeBtn.querySelector('i').classList.add('fa-sun');
    }
}

/* ============================================
   SMOOTH SCROLL
============================================ */
document.querySelectorAll('.scroll-link').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        if (targetId && targetId !== '#') {
            const target = document.querySelector(targetId);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
});

/* ============================================
   TOGGLE CONTACT INFO
============================================ */
const toggleBtn = document.getElementById('toggleContactBtn');
const contactInfo = document.getElementById('contactInfo');
let showContact = true;

if (toggleBtn && contactInfo) {
    toggleBtn.addEventListener('click', () => {
        showContact = !showContact;
        if (showContact) {
            contactInfo.style.display = 'block';
            toggleBtn.innerHTML = '<i class="fas fa-eye-slash me-2"></i>Masquer les coordonnées';
        } else {
            contactInfo.style.display = 'none';
            toggleBtn.innerHTML = '<i class="fas fa-eye me-2"></i>Afficher les coordonnées';
        }
    });
}

/* ============================================
   COPY BUTTONS
============================================ */
document.querySelectorAll('.copy-btn').forEach(btn => {
    btn.addEventListener('click', async () => {
        const textToCopy = btn.getAttribute('data-copy');
        try {
            await navigator.clipboard.writeText(textToCopy);
            const originalText = btn.innerHTML;
            btn.innerHTML = '<i class="fas fa-check"></i>';
            btn.classList.add('copied');
            setTimeout(() => {
                btn.innerHTML = originalText;
                btn.classList.remove('copied');
            }, 2000);
        } catch (err) {
            console.error('Erreur de copie:', err);
        }
    });
});

/* ============================================
   QR CODE GENERATION
============================================ */
const qrCanvas = document.getElementById('qrCanvas');
if (qrCanvas) {
    const qr = new QRCode(qrCanvas, {
        text: 'https://github.com/abdo-mouaj',
        width: 100,
        height: 100,
        colorDark: '#667eea',
        colorLight: '#ffffff',
        correctLevel: QRCode.CorrectLevel.H
    });
}

/* ============================================
   EDIT NAME
============================================ */
const editNameBtn = document.getElementById('editNameBtn');
if (editNameBtn) {
    editNameBtn.addEventListener('click', () => {
        const newName = prompt('Entrez votre nom complet:', 'Abdedaime Mouaj');
        if (newName && newName.trim()) {
            document.querySelector('.card-title').innerHTML = `<i class="fas fa-user-circle text-primary me-2"></i>${newName}`;
            document.querySelector('header h1').innerHTML = `<i class="fas fa-code me-3"></i>${newName}`;
        }
    });
}

/* ============================================
   COUNTDOWN TIMER
============================================ */
function updateCountdown() {
    const targetDate = new Date('September 1, 2026 00:00:00');
    const now = new Date();
    const diff = targetDate - now;
    
    if (diff <= 0) {
        document.getElementById('days').textContent = '0';
        document.getElementById('hours').textContent = '0';
        document.getElementById('minutes').textContent = '0';
        document.getElementById('seconds').textContent = '0';
        return;
    }
    
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);
    
    document.getElementById('days').textContent = days;
    document.getElementById('hours').textContent = hours;
    document.getElementById('minutes').textContent = minutes;
    document.getElementById('seconds').textContent = seconds;
}

if (document.getElementById('countdownTimer')) {
    updateCountdown();
    setInterval(updateCountdown, 1000);
}

/* ============================================
   ANIMATE STATS NUMBERS
============================================ */
function animateNumbers() {
    const statNumbers = document.querySelectorAll('.stat-number');
    statNumbers.forEach(stat => {
        const target = parseInt(stat.getAttribute('data-count'));
        let current = 0;
        const increment = target / 50;
        const updateNumber = () => {
            if (current < target) {
                current += increment;
                stat.textContent = Math.ceil(current);
                requestAnimationFrame(updateNumber);
            } else {
                stat.textContent = target;
            }
        };
        updateNumber();
    });
}

const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateNumbers();
            statsObserver.unobserve(entry.target);
        }
    });
});

const statsGrid = document.querySelector('.stats-grid');
if (statsGrid) {
    statsObserver.observe(statsGrid);
}

/* ============================================
   SKILLS DATA
============================================ */
const techSkillsData = [
    { name: 'HTML5', level: 'Avancé', percentage: 90, icon: 'fab fa-html5' },
    { name: 'CSS3 / Flexbox', level: 'Avancé', percentage: 85, icon: 'fab fa-css3-alt' },
    { name: 'JavaScript ES6', level: 'Intermédiaire', percentage: 70, icon: 'fab fa-js' },
    { name: 'Bootstrap 5', level: 'Intermédiaire', percentage: 75, icon: 'fab fa-bootstrap' },
    { name: 'Git/GitHub', level: 'Intermédiaire', percentage: 70, icon: 'fab fa-git-alt' },
    { name: 'Java', level: 'Débutant', percentage: 40, icon: 'fab fa-java' },
    { name: 'Python', level: 'Débutant', percentage: 45, icon: 'fab fa-python' },
    { name: 'PHP', level: 'Débutant', percentage: 35, icon: 'fab fa-php' },
    { name: 'MySQL', level: 'Débutant', percentage: 40, icon: 'fas fa-database' },
    { name: 'React', level: 'Intermédiaire', percentage: 65, icon: 'fab fa-react' }
];

const langSkillsData = [
    { name: 'Arabe', level: 'Langue maternelle', percentage: 100, icon: '🇲🇦' },
    { name: 'Français', level: 'Avancé / Courant', percentage: 85, icon: '🇫🇷' },
    { name: 'Anglais', level: 'Intermédiaire', percentage: 65, icon: '🇬🇧' }
];

const softSkillsData = [
    { name: 'Travail d\'équipe', level: 'Excellent', percentage: 90 },
    { name: 'Communication', level: 'Très bien', percentage: 85 },
    { name: 'Résolution de problèmes', level: 'Avancé', percentage: 85 },
    { name: 'Adaptabilité', level: 'Très bien', percentage: 88 },
    { name: 'Gestion du temps', level: 'Bien', percentage: 80 },
    { name: 'Créativité', level: 'Bien', percentage: 78 }
];

function renderSkills() {
    const techContainer = document.getElementById('techSkills');
    const langContainer = document.getElementById('langSkills');
    const softContainer = document.getElementById('softSkills');
    
    if (techContainer) {
        techContainer.innerHTML = techSkillsData.map(skill => `
            <div class="skill-item mb-3">
                <div class="d-flex justify-content-between align-items-center mb-1">
                    <div>
                        <i class="${skill.icon} me-2 skill-icon"></i>
                        <strong>${skill.name}</strong>
                    </div>
                    <span class="text-muted">${skill.level}</span>
                </div>
                <div class="progress">
                    <div class="progress-bar progress-bar-striped" style="width: ${skill.percentage}%">
                        ${skill.percentage}%
                    </div>
                </div>
            </div>
        `).join('');
    }
    
    if (langContainer) {
        langContainer.innerHTML = langSkillsData.map(lang => `
            <div class="skill-item mb-3">
                <div class="d-flex justify-content-between align-items-center mb-1">
                    <div>
                        <span class="me-2">${lang.icon}</span>
                        <strong>${lang.name}</strong>
                    </div>
                    <span class="text-muted">${lang.level}</span>
                </div>
                <div class="progress">
                    <div class="progress-bar bg-success progress-bar-striped" style="width: ${lang.percentage}%">
                        ${lang.percentage}%
                    </div>
                </div>
            </div>
        `).join('');
    }
    
    if (softContainer) {
        softContainer.innerHTML = softSkillsData.map(skill => `
            <div class="skill-item mb-3">
                <div class="d-flex justify-content-between align-items-center mb-1">
                    <div>
                        <i class="fas fa-users me-2 skill-icon"></i>
                        <strong>${skill.name}</strong>
                    </div>
                    <span class="text-muted">${skill.level}</span>
                </div>
                <div class="progress">
                    <div class="progress-bar progress-bar-striped" style="width: ${skill.percentage}%">
                        ${skill.percentage}%
                    </div>
                </div>
            </div>
        `).join('');
    }
    
    const totalSkills = techSkillsData.length + langSkillsData.length + softSkillsData.length;
    const avgLevel = Math.round(techSkillsData.reduce((sum, s) => sum + s.percentage, 0) / techSkillsData.length);
    const expertSkills = techSkillsData.filter(s => s.percentage >= 80).length;
    
    const totalSkillsEl = document.getElementById('totalSkills');
    const avgSkillLevelEl = document.getElementById('avgSkillLevel');
    const expertSkillsEl = document.getElementById('expertSkills');
    
    if (totalSkillsEl) totalSkillsEl.textContent = totalSkills;
    if (avgSkillLevelEl) avgSkillLevelEl.textContent = avgLevel + '%';
    if (expertSkillsEl) expertSkillsEl.textContent = expertSkills;
}

renderSkills();

/* ============================================
   SKILLS TABS
============================================ */
const techTabBtn = document.getElementById('techTabBtn');
const langTabBtn = document.getElementById('langTabBtn');
const softTabBtn = document.getElementById('softTabBtn');
const techSkills = document.getElementById('techSkills');
const langSkills = document.getElementById('langSkills');
const softSkills = document.getElementById('softSkills');

if (techTabBtn && langTabBtn && softTabBtn) {
    techTabBtn.addEventListener('click', () => {
        techTabBtn.classList.add('active');
        langTabBtn.classList.remove('active');
        softTabBtn.classList.remove('active');
        if (techSkills) techSkills.style.display = 'block';
        if (langSkills) langSkills.style.display = 'none';
        if (softSkills) softSkills.style.display = 'none';
    });
    
    langTabBtn.addEventListener('click', () => {
        langTabBtn.classList.add('active');
        techTabBtn.classList.remove('active');
        softTabBtn.classList.remove('active');
        if (techSkills) techSkills.style.display = 'none';
        if (langSkills) langSkills.style.display = 'block';
        if (softSkills) softSkills.style.display = 'none';
    });
    
    softTabBtn.addEventListener('click', () => {
        softTabBtn.classList.add('active');
        techTabBtn.classList.remove('active');
        langTabBtn.classList.remove('active');
        if (techSkills) techSkills.style.display = 'none';
        if (langSkills) langSkills.style.display = 'none';
        if (softSkills) softSkills.style.display = 'block';
    });
}

/* ============================================
   RADAR CHART
============================================ */
const radarCtx = document.getElementById('skillsRadarChart');
if (radarCtx) {
    new Chart(radarCtx, {
        type: 'radar',
        data: {
            labels: techSkillsData.slice(0, 6).map(s => s.name),
            datasets: [{
                label: 'Niveau de compétence',
                data: techSkillsData.slice(0, 6).map(s => s.percentage),
                backgroundColor: 'rgba(102, 126, 234, 0.2)',
                borderColor: '#667eea',
                borderWidth: 2,
                pointBackgroundColor: '#764ba2',
                pointBorderColor: '#fff'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            scales: {
                r: {
                    beginAtZero: true,
                    max: 100,
                    ticks: { stepSize: 20 }
                }
            }
        }
    });
}

/* ============================================
   AVAILABILITY CHART
============================================ */
const availCtx = document.getElementById('availabilityChart');
if (availCtx) {
    const preparationRate = Math.round(techSkillsData.reduce((sum, s) => sum + s.percentage, 0) / techSkillsData.length);
    document.getElementById('preparationRate').textContent = preparationRate + '%';
    
    new Chart(availCtx, {
        type: 'doughnut',
        data: {
            labels: ['Prêt', 'En progression'],
            datasets: [{
                data: [preparationRate, 100 - preparationRate],
                backgroundColor: ['#28a745', '#e9ecef'],
                borderWidth: 0
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            cutout: '60%',
            plugins: {
                legend: { position: 'bottom' }
            }
        }
    });
}

/* ============================================
   SHOW MORE INFO
============================================ */
const showMoreBtn = document.getElementById('showMoreBtn');
const additionalInfo = document.getElementById('additionalInfo');
let showMore = false;

if (showMoreBtn && additionalInfo) {
    showMoreBtn.addEventListener('click', () => {
        showMore = !showMore;
        if (showMore) {
            additionalInfo.style.display = 'block';
            showMoreBtn.innerHTML = '<i class="fas fa-chevron-up me-2"></i>Voir moins';
        } else {
            additionalInfo.style.display = 'none';
            showMoreBtn.innerHTML = '<i class="fas fa-chevron-down me-2"></i>Plus d\'informations';
        }
    });
}

/* ============================================
   SPORTS DATA
============================================ */
const sportsData = [
    { name: 'Football', icon: '⚽', color: '#28a745' },
    { name: 'Basketball', icon: '🏀', color: '#ffc107' },
    { name: 'Natation', icon: '🏊', color: '#17a2b8' },
    { name: 'Golf', icon: '⛳', color: '#6f42c1' },
    { name: 'Course', icon: '🏃', color: '#fd7e14' },
    { name: 'Musculation', icon: '💪', color: '#dc3545' }
];

const interestsData = [
    { name: 'Lecture', icon: '📚' },
    { name: 'Voyages', icon: '✈️' },
    { name: 'Technologie', icon: '💻' },
    { name: 'Musique', icon: '🎵' },
    { name: 'Photographie', icon: '📷' },
    { name: 'Jeux vidéo', icon: '🎮' }
];

function renderActivities() {
    const sportsGrid = document.getElementById('sportsGrid');
    const interestsGrid = document.getElementById('interestsGrid');
    
    if (sportsGrid) {
        sportsGrid.innerHTML = sportsData.map(sport => `
            <div class="sport-item" style="background-color: ${sport.color}">
                <span class="sport-icon">${sport.icon}</span>
                <span class="sport-name">${sport.name}</span>
            </div>
        `).join('');
    }
    
    if (interestsGrid) {
        interestsGrid.innerHTML = interestsData.map(interest => `
            <div class="interest-item">
                <span class="me-1">${interest.icon}</span>
                ${interest.name}
            </div>
        `).join('');
    }
}

renderActivities();

/* ============================================
   CERTIFICATIONS
============================================ */
const certificationsData = [
    { name: 'JavaScript Algorithms', issuer: 'freeCodeCamp', date: '2024' },
    { name: 'Front End Development', issuer: 'freeCodeCamp', date: '2024' },
    { name: 'Responsive Web Design', issuer: 'freeCodeCamp', date: '2023' },
    { name: 'Git & GitHub', issuer: 'GitHub', date: '2024' }
];

function renderCertifications() {
    const certContainer = document.getElementById('certificationsList');
    if (certContainer) {
        certContainer.innerHTML = certificationsData.map(cert => `
            <div class="col-md-6">
                <div class="certification-card">
                    <i class="fas fa-certificate"></i>
                    <h6>${cert.name}</h6>
                    <p>${cert.issuer} - ${cert.date}</p>
                </div>
            </div>
        `).join('');
    }
}

renderCertifications();

/* ============================================
   EXPORT SKILLS (PDF)
============================================ */
const exportBtn = document.getElementById('exportSkillsBtn');
if (exportBtn) {
    exportBtn.addEventListener('click', async () => {
        const skillsCard = document.querySelector('.skills-card');
        if (skillsCard) {
            try {
                const canvas = await html2canvas(skillsCard);
                const imgData = canvas.toDataURL('image/png');
                const { jsPDF } = window.jspdf;
                const pdf = new jsPDF();
                pdf.addImage(imgData, 'PNG', 10, 10, 190, 0);
                pdf.save('mes-competences.pdf');
            } catch (err) {
                console.error('Erreur d\'export:', err);
                alert('Erreur lors de l\'export');
            }
        }
    });
}

/* ============================================
   CONTACT FORM
============================================ */
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('contactName').value;
        const email = document.getElementById('contactEmail').value;
        const subject = document.getElementById('contactSubject').value;
        const message = document.getElementById('contactMessage').value;
        
        if (name && email && subject && message) {
            alert(`Merci ${name} ! Votre message a été envoyé avec succès. Je vous répondrai dans les plus brefs délais.`);
            contactForm.reset();
        } else {
            alert('Veuillez remplir tous les champs');
        }
    });
}

/* ============================================
   MAP MODAL
============================================ */
const showMapBtn = document.getElementById('showMapBtn');
const mapModal = document.getElementById('mapModal');
const closeModal = document.querySelector('.close-modal');

if (showMapBtn && mapModal) {
    showMapBtn.addEventListener('click', () => {
        mapModal.style.display = 'flex';
    });
    
    if (closeModal) {
        closeModal.addEventListener('click', () => {
            mapModal.style.display = 'none';
        });
    }
    
    window.addEventListener('click', (e) => {
        if (e.target === mapModal) {
            mapModal.style.display = 'none';
        }
    });
}

/* ============================================
   PROFILE IMAGE UPLOAD
============================================ */
const fileInput = document.getElementById('fileInput');
const profileImg = document.getElementById('profileImg');

if (fileInput && profileImg) {
    fileInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (event) => {
                profileImg.src = event.target.result;
                localStorage.setItem('profileImage', event.target.result);
            };
            reader.readAsDataURL(file);
        }
    });
    
    const savedImage = localStorage.getItem('profileImage');
    if (savedImage) {
        profileImg.src = savedImage;
    }
}

/* ============================================
   EXPORT CV AS PDF
============================================ */
const downloadCvBtn = document.querySelector('.scroll-link[href="#contact"]');
if (downloadCvBtn) {
    downloadCvBtn.addEventListener('click', async (e) => {
        e.preventDefault();
        const element = document.querySelector('.container');
        if (element) {
            try {
                const canvas = await html2canvas(element);
                const imgData = canvas.toDataURL('image/png');
                const { jsPDF } = window.jspdf;
                const pdf = new jsPDF('p', 'mm', 'a4');
                pdf.addImage(imgData, 'PNG', 0, 0, 210, 0);
                pdf.save('CV-Abdedaime-Mouaj.pdf');
            } catch (err) {
                console.error('Erreur d\'export:', err);
                alert('Erreur lors de la génération du PDF');
            }
        }
    });
}

/* ============================================
   ANIMATION ON SCROLL
============================================ */
const observerOptions = { threshold: 0.1, rootMargin: '0px 0px -50px 0px' };
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

document.querySelectorAll('.card, .section').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
    observer.observe(el);
});

/* ============================================
   ANIMATE PROGRESS BARS
============================================ */
const progressObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const progressBars = entry.target.querySelectorAll('.progress-bar');
            progressBars.forEach(bar => {
                const width = bar.style.width;
                bar.style.width = '0%';
                setTimeout(() => { bar.style.width = width; }, 100);
            });
            progressObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('.skills-card, .education-card').forEach(card => {
    progressObserver.observe(card);
});

/* ============================================
   SPORT ITEMS HOVER ANIMATION
============================================ */
document.querySelectorAll('.sport-item').forEach(item => {
    item.addEventListener('mouseenter', () => {
        item.style.transform = 'translateY(-5px) scale(1.05)';
    });
    item.addEventListener('mouseleave', () => {
        item.style.transform = 'translateY(0) scale(1)';
    });
});

/* ============================================
   SWIPER PROJECTS
============================================ */
new Swiper('.project-swiper', {
    slidesPerView: 1,
    spaceBetween: 20,
    loop: true,
    pagination: {
        el: '.swiper-pagination',
        clickable: true
    },
    navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev'
    },
    breakpoints: {
        768: { slidesPerView: 2 },
        1024: { slidesPerView: 3 }
    }
});

console.log('CV Website Loaded Successfully! - Version Pro avec images locales');