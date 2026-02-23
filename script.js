// Dicionário de Tradução
const translations = {
    pt: {
        "nav-profile": "Perfil",
        "nav-skills": "Habilidades",
        "nav-certs": "Certificados",
        "nav-projects": "Projetos",
        "nav-contact": "Contatos",
        "profile-title": "Olá, eu sou Luiz Felipe",
        "profile-desc": "Desenvolvedor Front-end focado em criar experiências incríveis."
    },
    en: {
        "nav-profile": "Profile",
        "nav-skills": "Skills",
        "nav-certs": "Certificates",
        "nav-projects": "Projects",
        "nav-contact": "Contact",
        "profile-title": "Hi, I'm Luiz Felipe",
        "profile-desc": "Front-end Developer focused on creating amazing experiences."
    }
};

// Troca de Tema
const themeSwitch = document.getElementById('theme-switch');
const html = document.documentElement;

themeSwitch.addEventListener('click', () => {
    const currentTheme = html.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    html.setAttribute('data-theme', newTheme);
    
    // Troca o ícone
    themeSwitch.innerHTML = newTheme === 'light' ? '<i class="fas fa-moon"></i>' : '<i class="fas fa-sun"></i>';
});

// Troca de Idioma
const langSwitch = document.getElementById('lang-switch');
let currentLang = 'pt';

langSwitch.addEventListener('click', () => {
    currentLang = currentLang === 'pt' ? 'en' : 'pt';
    langSwitch.innerText = currentLang === 'pt' ? 'EN' : 'PT';
    
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        el.innerText = translations[currentLang][key];
    });
});
function copyEmail() {
    const email = document.getElementById('email-text').innerText;
    navigator.clipboard.writeText(email).then(() => {
        alert("E-mail copiado para a área de transferência!");
    });
}

// Não esqueça de adicionar a tradução do botão no dicionário translations:
// pt: { ... "copy-btn": "Copiar E-mail" }
// en: { ... "copy-btn": "Copy Email" }

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.section').forEach(section => {
    observer.observe(section);
});