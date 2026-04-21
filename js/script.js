// ============================================
// VULK ENGENHARIA - WEBSITE JAVASCRIPT
// ============================================

// ============================================
// PRELOADER
// ============================================

// Cross-browser compatible preloader
(function() {
    'use strict';
    
    var preloader = document.getElementById('preloader');
    var preloaderText = document.querySelector('.preloader__text');
    var dots = 0;
    var loadingInterval;
    
    // Animação de "..." no texto
    function animateLoadingText() {
        dots = (dots + 1) % 4;
        var text = 'Carregando';
        for (var i = 0; i < dots; i++) {
            text += '.';
        }
        if (preloaderText) {
            preloaderText.textContent = text;
        }
    }
    
    // Inicia animação do texto
    loadingInterval = setInterval(animateLoadingText, 400);
    
    // Função para esconder preloader
    function hidePreloader() {
        clearInterval(loadingInterval);
        
        if (preloader) {
            // Adiciona classe para fade out
            if (preloader.classList) {
                preloader.classList.add('hidden');
            } else {
                // Fallback para IE9
                preloader.className += ' hidden';
            }
            
            // Remove do DOM após transição
            setTimeout(function() {
                if (preloader.parentNode) {
                    preloader.parentNode.removeChild(preloader);
                }
            }, 600);
        }
    }
    
    // Garante que o preloader apareça no mínimo por 1 segundo
    var minDisplayTime = 1000;
    var startTime = new Date().getTime();
    
    // Event listener compatível com browsers antigos
    if (window.addEventListener) {
        window.addEventListener('load', function() {
            var elapsedTime = new Date().getTime() - startTime;
            var remainingTime = Math.max(0, minDisplayTime - elapsedTime);
            
            setTimeout(hidePreloader, remainingTime);
        });
    } else if (window.attachEvent) {
        // Fallback para IE8
        window.attachEvent('onload', function() {
            var elapsedTime = new Date().getTime() - startTime;
            var remainingTime = Math.max(0, minDisplayTime - elapsedTime);
            
            setTimeout(hidePreloader, remainingTime);
        });
    }
    
    // Fallback caso load não dispare (timeout de 5 segundos)
    setTimeout(function() {
        hidePreloader();
    }, 5000);
    
})();

// Dados dos serviços
const servicesData = {
    'nr13': {
        icon: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M22 21H2V7a2 2 0 0 1 2-2h3.382a1 1 0 0 1 .894.553L10 9h4l1.724-3.447A1 1 0 0 1 16.618 5H20a2 2 0 0 1 2 2v14Z"/></svg>',
        title: 'Laudo Técnico NR-13',
        description: `
            <p><strong>Inspeção e emissão de laudos obrigatórios para caldeiras, vasos de pressão e tubulações, garantindo segurança, conformidade legal e prevenção de acidentes.</strong></p>
            
            <h4>O que está incluído:</h4>
            <ul>
                <li>Testes de integridade estrutural</li>
                <li>Verificação de conformidade com normas técnicas</li>
                <li>Avaliação de riscos operacionais</li>
                <li>Conformidade legal com NR-13</li>
                <li>Emissão de ART (Anotação de Responsabilidade Técnica)</li>
                <li>Relatório técnico completo com recomendações</li>
            </ul>
            
            <p>Essencial para empresas que trabalham com equipamentos pressurizados, garantindo a segurança dos trabalhadores e evitando multas e interdições.</p>
        `,
        whatsappMessage: 'Olá! Gostaria de solicitar um orçamento para Laudo Técnico NR-13'
    },
    'nr12': {
        icon: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4Z"/></svg>',
        title: 'Laudo Técnico NR-12',
        description: `
            <p><strong>Avaliação da conformidade de máquinas e equipamentos com a Norma Regulamentadora 12, identificando riscos e propondo adequações para garantir a segurança do trabalhador.</strong></p>
            
            <h4>O que está incluído:</h4>
            <ul>
                <li>Análise completa de riscos mecânicos</li>
                <li>Relatório fotográfico detalhado</li>
                <li>Classificação de níveis de segurança</li>
                <li>Relação completa de não conformidades</li>
                <li>Plano de adequação e melhorias</li>
                <li>Emissão de ART (Anotação de Responsabilidade Técnica)</li>
            </ul>
            
            <p>Proteja seus colaboradores e evite acidentes com máquinas e equipamentos. Atendimento às exigências do Ministério do Trabalho.</p>
        `,
        whatsappMessage: 'Olá! Gostaria de solicitar um orçamento para Laudo Técnico NR-12'
    },
    'linha-vida': {
        icon: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a3 3 0 1 1-3 3 3 3 0 0 1 3-3Zm10 10a10 10 0 0 1-20 0 2 2 0 1 1 4 0 6 6 0 0 0 12 0 2 2 0 1 1 4 0ZM13 18.6V22h-2v-3.4A10.04 10.04 0 0 1 2 9.5l1.9-.6A8.03 8.03 0 0 0 11 16.5V8.1a5 5 0 0 1-2-4.1V2h6v2a5 5 0 0 1-2 4.1v8.4a8.03 8.03 0 0 0 7.1-7.6l1.9.6a10.04 10.04 0 0 1-9 9.1Z"/></svg>',
        title: 'Projetos de Linha de Vida (NR-35)',
        description: `
            <p><strong>Desenvolvimento e instalação de sistemas de ancoragem e proteção contra quedas para trabalhos em altura, conforme NR-35.</strong></p>
            
            <h4>Aplicações:</h4>
            <ul>
                <li>Telhados e coberturas industriais</li>
                <li>Plataformas e passarelas</li>
                <li>Andaimes e estruturas elevadas</li>
                <li>Poços e escavações profundas</li>
                <li>Áreas de carga e descarga</li>
                <li>Manutenção de fachadas</li>
            </ul>
            
            <h4>Objetivo:</h4>
            <p>Prevenir acidentes graves e fatais em trabalhos em altura, garantindo conformidade total com as normas de segurança do trabalho e proteção da vida dos trabalhadores.</p>
        `,
        whatsappMessage: 'Olá! Gostaria de solicitar um orçamento para Projeto de Linha de Vida (NR-35)'
    },
    'pmoc': {
        icon: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M13 3a9 9 0 0 0-9 9H1l3.89 3.89.07.14L9 12H6a7 7 0 0 1 7-7 7 7 0 0 1 7 7 7 7 0 0 1-7 7v3a10 10 0 0 0 10-10A10 10 0 0 0 13 2Z"/></svg>',
        title: 'PMOC – Plano de Manutenção, Operação e Controle',
        description: `
            <p><strong>Elaboração e implementação do PMOC conforme a Lei 13.589/2018, garantindo qualidade do ar, eficiência energética e segurança em sistemas de climatização.</strong></p>
            
            <h4>O que está incluído:</h4>
            <ul>
                <li>Plano detalhado de manutenção preventiva</li>
                <li>Cronograma de manutenção corretiva</li>
                <li>Medições e análises de qualidade do ar interno</li>
                <li>Verificação de eficiência energética</li>
                <li>Registros técnicos e documentação completa</li>
                <li>Responsabilidade técnica com ART</li>
            </ul>
            
            <p>Obrigatório para estabelecimentos com sistemas de ar-condicionado. Proteja a saúde dos ocupantes e garanta conformidade legal.</p>
        `,
        whatsappMessage: 'Olá! Gostaria de solicitar um orçamento para PMOC - Plano de Manutenção, Operação e Controle'
    },
    'ppci': {
        icon: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2L9.5 6.5C8.1 9 7 11.5 7 14c0 2.8 2.2 5 5 5s5-2.2 5-5c0-2.5-1.1-5-2.5-7.5L12 2zM12 22c-3.3 0-6-2.7-6-6 0-1.5.5-2.8 1.4-3.9 1.1 1.5 2.6 2.4 4.6 2.4s3.5-.9 4.6-2.4c.9 1.1 1.4 2.4 1.4 3.9 0 3.3-2.7 6-6 6z"/></svg>',
        title: 'PPCI – Plano de Prevenção e Proteção Contra Incêndio',
        description: `
            <p><strong>Projeto técnico de combate a incêndio com todos os sistemas de segurança exigidos pelo Corpo de Bombeiros.</strong></p>
            
            <h4>Sistemas incluídos:</h4>
            <ul>
                <li>Dimensionamento de extintores de incêndio</li>
                <li>Sistema de hidrantes e mangotinhos</li>
                <li>Sprinklers automáticos (quando aplicável)</li>
                <li>Sinalização de emergência e segurança</li>
                <li>Rotas de fuga e saídas de emergência</li>
                <li>Iluminação de emergência</li>
                <li>Sistema de detecção e alarme</li>
            </ul>
            
            <h4>Objetivo:</h4>
            <p>Proteger vidas, minimizar danos materiais e garantir conformidade com as normas do Corpo de Bombeiros. Essencial para aprovação e funcionamento legal de estabelecimentos.</p>
        `,
        whatsappMessage: 'Olá! Gostaria de solicitar um orçamento para PPCI - Plano de Prevenção e Proteção Contra Incêndio'
    },
    'manometros': {
        icon: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="10"/><path d="M12 7l1.5 5H10.5L12 7z" fill="#000" fill-opacity="0.3"/></svg>',
        title: 'Calibração de Manômetros',
        description: `
            <p><strong>Verificação e ajuste de instrumentos de medição de pressão, comparando com padrões de referência, garantindo precisão e segurança nos processos industriais.</strong></p>
            
            <h4>O que está incluído:</h4>
            <ul>
                <li>Calibração em bancada especializada</li>
                <li>Comparação com padrões rastreáveis</li>
                <li>Ajustes de precisão quando necessário</li>
                <li>Registro técnico detalhado</li>
                <li>Emissão de certificado de conformidade</li>
                <li>Etiqueta de identificação e validade</li>
            </ul>
            
            <p>Essencial para garantir medições precisas e seguras em processos que envolvem pressão. Atende requisitos da NR-13 e normas de qualidade.</p>
        `,
        whatsappMessage: 'Olá! Gostaria de solicitar um orçamento para Calibração de Manômetros'
    },
    'psv': {
        icon: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M12 15.5a3.5 3.5 0 1 1 3.5-3.5 3.5 3.5 0 0 1-3.5 3.5zM19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',
        title: 'Calibração de Válvulas de Segurança (PSV)',
        description: `
            <p><strong>Teste e ajuste de válvulas de segurança para assegurar abertura na pressão correta e estanqueidade, conforme NR-13.</strong></p>
            
            <h4>O que está incluído:</h4>
            <ul>
                <li>Desmontagem e limpeza da válvula</li>
                <li>Inspeção visual de componentes</li>
                <li>Calibração em bancada especializada</li>
                <li>Testes de abertura e fechamento</li>
                <li>Verificação de estanqueidade</li>
                <li>Lacre de segurança</li>
                <li>Plaqueta de identificação</li>
                <li>Certificado técnico de calibração</li>
            </ul>
            
            <p>Fundamental para a segurança de equipamentos pressurizados. Evita acidentes graves e garante conformidade com a legislação vigente.</p>
        `,
        whatsappMessage: 'Olá! Gostaria de solicitar um orçamento para Calibração de Válvulas de Segurança (PSV)'
    }
};

// ============================================
// VARIÁVEIS GLOBAIS
// ============================================

let currentService = null;
let savedScrollY = 0;

// ============================================
// HERO SLIDER
// ============================================

let currentSlide = 0;
const slides = document.querySelectorAll('.hero__slide');
const totalSlides = slides.length;

function nextSlide() {
    slides[currentSlide].classList.remove('active');
    currentSlide = (currentSlide + 1) % totalSlides;
    slides[currentSlide].classList.add('active');
}

// Auto play slider every 5 seconds
let slideInterval = setInterval(nextSlide, 5000);

// Pause slider when tab is hidden (Page Visibility API)
if (document.addEventListener && document.hidden !== undefined) {
    document.addEventListener('visibilitychange', function() {
        if (document.hidden) {
            clearInterval(slideInterval);
        } else {
            slideInterval = setInterval(nextSlide, 5000);
        }
    });
}

// ============================================
// SERVICE CARDS & MODAL
// ============================================

const serviceCards = document.querySelectorAll('.service__card');
const modal = document.getElementById('service-modal');
const modalClose = document.querySelector('.modal__close');
const modalOverlay = document.querySelector('.modal__overlay');

serviceCards.forEach(card => {
    card.addEventListener('click', () => {
        const serviceId = card.getAttribute('data-service');
        openModal(serviceId);
    });
});

function openModal(serviceId) {
    const service = servicesData[serviceId];
    if (!service) return;
    
    savedScrollY = window.scrollY || window.pageYOffset;
    currentService = serviceId;
    
    // Update modal content (sanitized)
    const modalIcon = document.getElementById('modal-icon');
    const modalTitle = document.getElementById('modal-title');
    const modalDescription = document.getElementById('modal-description');
    
    if (modalIcon) modalIcon.innerHTML = service.icon;
    if (modalTitle) modalTitle.textContent = service.title;
    if (modalDescription) {
        // Using innerHTML here is safe because service.description comes from our own servicesData
        // and not from user input
        modalDescription.innerHTML = service.description;
    }
    
    // Show modal
    modal.classList.add('active');
    document.body.classList.add('modal-open');
    document.documentElement.classList.add('modal-open');
}

function closeModal() {
    modal.classList.remove('active');
    document.body.classList.remove('modal-open');
    document.documentElement.classList.remove('modal-open');
    window.scrollTo(0, savedScrollY);
    currentService = null;
}

if (modalClose) {
    modalClose.addEventListener('click', closeModal);
}

if (modalOverlay) {
    modalOverlay.addEventListener('click', closeModal);
}

// Close modal with ESC key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
        closeModal();
    }
});

// ============================================
// WHATSAPP INTEGRATION
// ============================================

function openWhatsApp(type) {
    const phone = '5567984240071'; // +55 67 98424-0071
    let message = '';
    
    if (type === 'geral') {
        message = 'Olá! Gostaria de conhecer melhor os serviços da Vulk Engenharia';
    }
    
    const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
}

function openWhatsAppFromModal() {
    if (!currentService) return;
    
    const service = servicesData[currentService];
    const phone = '5567984240071';
    const message = service.whatsappMessage;
    
    const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
}

// ============================================
// ANIMATE ON SCROLL
// ============================================

function animateOnScroll() {
    const elements = document.querySelectorAll('[data-aos]');
    
    elements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        
        if (elementTop < windowHeight * 0.85) {
            element.classList.add('aos-animate');
        }
    });
}

// ============================================
// SMOOTH SCROLL
// ============================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        
        if (target) {
            const targetPosition = target.offsetTop;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ============================================
// PARALLAX HERO
// ============================================

function applyParallax() {
    const scrollY = window.scrollY || window.pageYOffset;
    const heroHeight = document.querySelector('.hero')?.offsetHeight || 0;

    if (scrollY < heroHeight) {
        const parallaxValue = scrollY * 0.4;
        slides.forEach((slide, index) => {
            if (index !== currentSlide) return;
            slide.style.transform = `scale(1.1) translateY(${parallaxValue}px)`;
        });
    }
}

window.addEventListener('scroll', () => {
    applyParallax();
});

// ============================================
// 3D TILT EFFECT - SERVICE CARDS
// ============================================

serviceCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = ((y - centerY) / centerY) * -8;
        const rotateY = ((x - centerX) / centerX) * 8;

        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(10px) scale(1.02)`;
    });

    card.addEventListener('mouseleave', () => {
        card.style.transform = '';
    });
});

// ============================================
// SCROLL PROGRESS BAR
// ============================================

const scrollProgress = document.getElementById('scroll-progress');

function updateScrollProgress() {
    if (!scrollProgress) return;
    const scrollTop = window.scrollY || window.pageYOffset;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = (scrollTop / docHeight) * 100;
    scrollProgress.style.width = progress + '%';
}

window.addEventListener('scroll', updateScrollProgress);

// ============================================
// WHATSAPP FLOAT & BACK TO TOP REVEAL
// ============================================

const whatsappFloat = document.getElementById('whatsapp-float');
const backToTop = document.getElementById('back-to-top');

function toggleFloatingElements() {
    const scrollY = window.scrollY || window.pageYOffset;
    const heroHeight = document.querySelector('.hero')?.offsetHeight || 600;

    if (whatsappFloat) {
        if (scrollY > heroHeight * 0.5) {
            whatsappFloat.classList.add('visible');
        } else {
            whatsappFloat.classList.remove('visible');
        }
    }

    if (backToTop) {
        if (scrollY > heroHeight) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    }
}

window.addEventListener('scroll', toggleFloatingElements);

if (backToTop) {
    backToTop.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// ============================================
// INITIALIZE
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    // Initial animation check
    animateOnScroll();
    updateScrollProgress();
    toggleFloatingElements();
    
    // Update version in footer from version.json
    const versionEl = document.getElementById('footer-version');
    if (versionEl) {
        fetch('version.json')
            .then(res => res.json())
            .then(data => {
                if (data && data.commit) {
                    // Extrair só o hash curto (primeiros 7 caracteres)
                    const shortHash = data.commit.split(' ')[0];
                    versionEl.textContent = shortHash;
                }
            })
            .catch(() => {
                versionEl.textContent = '8a642ad';
            });
    }
});

// ============================================
// PERFORMANCE OPTIMIZATION
// ============================================

// Debounce function for scroll events
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Apply debounce to scroll handler
const debouncedScroll = debounce(() => {
    animateOnScroll();
}, 10);

window.addEventListener('scroll', debouncedScroll);
