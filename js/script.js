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

// ============================================
// DADOS DOS SERVIÇOS
// ============================================

// Dados dos serviços
const servicesData = {
    'nr13': {
        icon: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512" fill="currentColor"><path d="M0 64C0 28.65 28.65 0 64 0H229.5C242.5 0 255 5.156 264.5 14.51L365.5 115.5C374.8 125 380 137.5 380 150.5V448C380 483.3 351.3 512 316 512H64C28.65 512 0 483.3 0 448V64zM224 80V160H304C304 128 272 96 224 80zM336 448V192H208C190.3 192 176 177.7 176 160V32H64C55.16 32 48 39.16 48 48V448C48 456.8 55.16 464 64 464H320C328.8 464 336 456.8 336 448z"/></svg>',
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
        icon: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 512" fill="currentColor"><path d="M425.7 256c-16.9 0-33.1 3.1-48.1 8.8l-68.6-136.8C319.8 110.8 328 95.8 328 80c0-44.2-35.8-80-80-80s-80 35.8-80 80c0 15.8 8.2 30.8 11 48.1l-68.6 136.8C95.4 259.1 79.2 256 62.3 256C27.9 256 0 283.9 0 318.3S27.9 380.6 62.3 380.6c34.4 0 62.3-27.9 62.3-62.3 0-15.8-8.2-30.8-11-48.1l68.6-136.8c15 5.7 31.2 8.8 48.1 8.8s33.1-3.1 48.1-8.8l68.6 136.8c-2.8 17.3-11 32.3-11 48.1 0 34.4 27.9 62.3 62.3 62.3s62.3-27.9 62.3-62.3-27.9-62.3-62.3-62.3zM248 48c17.7 0 32 14.3 32 32s-14.3 32-32 32-32-14.3-32-32 14.3-32 32-32zM62.3 332.6c-7.9 0-14.3-6.4-14.3-14.3s6.4-14.3 14.3-14.3 14.3 6.4 14.3 14.3-6.4 14.3-14.3 14.3zm363.4 0c-7.9 0-14.3-6.4-14.3-14.3s6.4-14.3 14.3-14.3 14.3 6.4 14.3 14.3-6.4 14.3-14.3 14.3z"/></svg>',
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
        icon: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" fill="currentColor"><path d="M352 256c0 22.2-1.2 43.6-3.3 64H163.3c-2.2-20.4-3.3-41.8-3.3-64 0-20.9 1.1-41.2 3.1-60.9l-47.5-47.5c-11.5-11.5-30.2-11.5-41.7 0s-11.5 30.2 0 41.7l59.5 59.5c-2.6 22.8-3.9 46.7-3.9 71.2 0 33.7 2.8 65.9 7.8 96H256h119.2c5-30.1 7.8-62.3 7.8-96 0-24.5-1.3-48.4-3.9-71.2l59.5-59.5c11.5-11.5 11.5-30.2 0-41.7s-30.2-11.5-41.7 0l-47.5 47.5c2 19.7 3.1 40 3.1 60.9zM256 32c35.3 0 64 28.7 64 64s-28.7 64-64 64-64-28.7-64-64 28.7-64 64-64zm0 160c17.7 0 32 14.3 32 32s-14.3 32-32 32-32-14.3-32-32 14.3-32 32-32z"/></svg>',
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
        icon: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" fill="currentColor"><path d="M416 256c0-88.4-71.6-160-160-160s-160 71.6-160 160c0 17.7 2.9 34.7 8.2 50.6-26.4-18.2-44-48.7-44-83.6 0-53 43-96 96-96 24.6 0 47.1 9.3 64.1 24.6 5.8-35.7 36.4-63.2 73.3-63.2 41 0 74.3 33.3 74.3 74.3 0 17.7-6.2 33.9-16.5 46.7 31.3 10.1 54.1 39.5 54.1 74.6 0 43-34.9 78-77.9 78-6.7 0-13.2-.9-19.4-2.5 6.8-12.7 10.7-27.2 10.7-42.5 0-48.5-39.4-88-88-88-30.6 0-57.5 15.6-73.3 39.3-2.4-10.2-3.7-20.9-3.7-31.9z"/></svg>',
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
        icon: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" fill="currentColor"><path d="M440 112h-8V80c0-44.2-35.8-80-80-80h-16c-44.2 0-80 35.8-80 80v32h-8c-26.5 0-48 21.5-48 48v288c0 26.5 21.5 48 48 48h192c26.5 0 48-21.5 48-48V160c0-26.5-21.5-48-48-48zm-144-32c0-17.7 14.3-32 32-32h16c17.7 0 32 14.3 32 32v32H296V80zm128 368H256V176h168v272zm-208 0H48V176h168v272zm24-128c0 13.3-10.7 24-24 24s-24-10.7-24-24 10.7-24 24-24 24 10.7 24 24zm48 0c0 13.3-10.7 24-24 24s-24-10.7-24-24 10.7-24 24-24 24 10.7 24 24zm-48 64c0 13.3-10.7 24-24 24s-24-10.7-24-24 10.7-24 24-24 24 10.7 24 24zm48 0c0 13.3-10.7 24-24 24s-24-10.7-24-24 10.7-24 24-24 24 10.7 24 24z"/></svg>',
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
        icon: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" fill="currentColor"><path d="M256 512A256 256 0 1 0 256 0a256 256 0 1 0 0 512zM369 209L241 337c-9.4 9.4-24.6 9.4-33.9 0l-64-64c-9.4-9.4-9.4-24.6 0-33.9s24.6-9.4 33.9 0l47 47L335 175c9.4-9.4 24.6-9.4 33.9 0s9.4 24.6 0 33.9z"/></svg>',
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
        icon: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" fill="currentColor"><path d="M288 128c0-17.7-14.3-32-32-32s-32 14.3-32 32V256H160V128c0-53 43-96 96-96s96 43 96 96V256H288V128zM0 288c0-17.7 14.3-32 32-32H64c17.7 0 32 14.3 32 32V448c0 17.7-14.3 32-32 32H32c-17.7 0-32-14.3-32-32V288zM480 288c0-17.7-14.3-32-32-32H416c-17.7 0-32 14.3-32 32V448c0 17.7 14.3 32 32 32h32c17.7 0 32-14.3 32-32V288zM256 320c-17.7 0-32 14.3-32 32v96c0 17.7 14.3 32 32 32s32-14.3 32-32v-96c0-17.7-14.3-32-32-32z"/></svg>',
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
    
    if (modalIcon) modalIcon.textContent = service.icon;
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
