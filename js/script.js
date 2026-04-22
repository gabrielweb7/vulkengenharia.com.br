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
        icon: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M232,104a8,8,0,0,0-8-8H192V64a8,8,0,0,0-12.65-6.51L114,103.11V128H48a16,16,0,0,0-16,16v80a8,8,0,0,0,8,8H224a8,8,0,0,0,8-8V104Zm-16,104H48V144h64v16a8,8,0,0,0,8,8h56v16a8,8,0,0,0,16,0V112h24Z"></path></svg>',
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
        icon: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M208,40H48A16,16,0,0,0,32,56v58.78c0,89.61,75.82,119.34,91,124.39a15.82,15.82,0,0,0,10,0c15.18-5.05,91-34.78,91-124.39V56A16,16,0,0,0,208,40Zm-8,74.78c0,72.48-53,99.9-80,109.84-27-9.94-80-37.36-80-109.84V56H200Z"></path></svg>',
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
        icon: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M200,104a8,8,0,0,0-8-8H168V80a40,40,0,0,0-80,0v16H56a8,8,0,0,0,0,16h40.37a96.11,96.11,0,0,0,23.63,80.79V224H88a8,8,0,0,0,0,16h80a8,8,0,0,0,0-16H136V208.79A96.11,96.11,0,0,0,159.63,120H192v24a8,8,0,0,0,16,0V112A8,8,0,0,0,200,104ZM104,80a24,24,0,0,1,48,0v16H104Z"></path></svg>',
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
        icon: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M224.28,107a96,96,0,1,0-160,57.19V216a16,16,0,0,0,16,16h96a16,16,0,0,0,16-16V164.22A95.77,95.77,0,0,0,224.28,107ZM128,24a80,80,0,0,1,80,80,80.64,80.64,0,0,1-30,62.29,8,8,0,0,0-2,6.17V216H80V172.46a8,8,0,0,0-2-6.17,80.64,80.64,0,0,1-30-62.29A80,80,0,0,1,128,24Z"></path></svg>',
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
        icon: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M184,80a8,8,0,0,0,8-8V48a8,8,0,0,0-16,0V72A8,8,0,0,0,184,80Zm-24-8V48a8,8,0,0,0-16,0V72A8,8,0,0,0,160,80ZM80,96a32,32,0,0,0-32,32V216a16,16,0,0,0,16,16h80a16,16,0,0,0,16-16V128a32,32,0,0,0-32-32ZM144,216H64V128a16,16,0,0,1,16-16h48a16,16,0,0,1,16,16Z"></path></svg>',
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
        icon: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm45.66-133.66A8,8,0,0,0,162.34,71L128,105.37,93.66,71A8,8,0,0,0,82.34,82.34L116.63,116.63A16,16,0,1,0,139.37,139.37l34.29-34.29a8,8,0,0,0,0-11.32ZM128,144a8,8,0,1,1,8-8A8,8,0,0,1,128,144Z"></path></svg>',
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
        icon: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M224,48a8,8,0,0,0-8,8V88H136V48a8,8,0,0,0-16,0V88H40V56a8,8,0,0,0-16,0V200a8,8,0,0,0,16,0V168h80v40a8,8,0,0,0,16,0V168h80v32a8,8,0,0,0,16,0V56A8,8,0,0,0,224,48ZM120,152H40V104h80Zm96,0H136V104h80Z"></path></svg>',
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
