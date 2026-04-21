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
        icon: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" fill="currentColor"><path d="M416 0C369.5 0 328.7 23.4 300.6 58.6L234.6 140.6C227.4 149.4 224 160.5 224 171.9V192H192V171.9C192 160.5 188.6 149.4 181.4 140.6L115.4 58.6C87.27 23.4 46.53 0 0 0V64C28.65 64 53.81 79.38 67.19 96.4L133.2 178.4C140.4 187.2 144 198.3 144 209.7V448C144 483.3 172.7 512 208 512H304C339.3 512 368 483.3 368 448V209.7C368 198.3 371.6 187.2 378.8 178.4L444.8 96.4C458.2 79.38 483.4 64 512 64V0H416zM208 448C199.2 448 192 440.8 192 432V352H320V432C320 440.8 312.8 448 304 448H208z"/></svg>',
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
        icon: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" fill="currentColor"><path d="M96 192C96 156.7 124.7 128 160 128H352C387.3 128 416 156.7 416 192V416C416 451.3 387.3 480 352 480H160C124.7 480 96 451.3 96 416V192zM128 192V416C128 433.7 142.3 448 160 448H352C369.7 448 384 433.7 384 416V192C384 174.3 369.7 160 352 160H160C142.3 160 128 174.3 128 192zM64 96C28.65 96 0 124.7 0 160V416C0 451.3 28.65 480 64 480H96V416H64V160H96V96H64zM448 96H416V160H448V416H416V480H448C483.3 480 512 451.3 512 416V160C512 124.7 483.3 96 448 96zM192 64H320V32H192V64zM176 0C167.2 0 160 7.164 160 16V64C160 81.67 174.3 96 192 96H320C337.7 96 352 81.67 352 64V16C352 7.164 344.8 0 336 0H176z"/></svg>',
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
        icon: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 512" fill="currentColor"><path d="M320 32C284.7 32 256 60.65 256 96V160H224V96C224 60.65 195.3 32 160 32C124.7 32 96 60.65 96 96V416C96 451.3 124.7 480 160 480C195.3 480 224 451.3 224 416V192H256V416C256 451.3 284.7 480 320 480C355.3 480 384 451.3 384 416V96C384 60.65 355.3 32 320 32zM160 64C177.7 64 192 78.33 192 96V416C192 433.7 177.7 448 160 448C142.3 448 128 433.7 128 416V96C128 78.33 142.3 64 160 64zM320 64C337.7 64 352 78.33 352 96V416C352 433.7 337.7 448 320 448C302.3 448 288 433.7 288 416V96C288 78.33 302.3 64 320 64zM480 192C453.5 192 432 213.5 432 240V416C432 451.3 460.7 480 496 480C531.3 480 560 451.3 560 416V240C560 213.5 538.5 192 512 192H480zM480 224H512C529.7 224 544 238.3 544 256V416C544 433.7 529.7 448 512 448C494.3 448 480 433.7 480 416V224zM64 192C37.49 192 16 213.5 16 240V416C16 451.3 44.65 480 80 480C115.3 480 144 451.3 144 416V240C144 213.5 122.5 192 96 192H64zM64 224H96C113.7 224 128 238.3 128 256V416C128 433.7 113.7 448 96 448C78.33 448 64 433.7 64 416V224z"/></svg>',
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
        icon: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 512" fill="currentColor"><path d="M128 0C92.65 0 64 28.65 64 64V384C64 419.3 92.65 448 128 448H256V512H128C57.31 512 0 454.7 0 384V64C0 28.65 57.31 0 128 0H512C582.7 0 640 57.31 640 128V384C640 454.7 582.7 512 512 512H384V448H512C547.3 448 576 419.3 576 384V128C576 92.65 547.3 64 512 64H128zM336 224C336 216.5 328.5 208 320 208H288C279.5 208 272 216.5 272 224V256H336V224zM272 288V320C272 328.5 279.5 336 288 336H320C328.5 336 336 328.5 336 320V288H272zM160 224C160 216.5 152.5 208 144 208H112C103.5 208 96 216.5 96 224V256H160V224zM96 288V320C96 328.5 103.5 336 112 336H144C152.5 336 160 328.5 160 320V288H96zM416 224C416 216.5 408.5 208 400 208H368C359.5 208 352 216.5 352 224V256H416V224zM352 288V320C352 328.5 359.5 336 368 336H400C408.5 336 416 328.5 416 320V288H352zM544 224C544 216.5 536.5 208 528 208H496C487.5 208 480 216.5 480 224V256H544V224zM480 288V320C480 328.5 487.5 336 496 336H528C536.5 336 544 328.5 544 320V288H480z"/></svg>',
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
        icon: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" fill="currentColor"><path d="M192 32C156.7 32 128 60.65 128 96V416C128 451.3 156.7 480 192 480C227.3 480 256 451.3 256 416V96C256 60.65 227.3 32 192 32zM192 64C209.7 64 224 78.33 224 96V416C224 433.7 209.7 448 192 448C174.3 448 160 433.7 160 416V96C160 78.33 174.3 64 192 64zM320 32C284.7 32 256 60.65 256 96V416C256 451.3 284.7 480 320 480C355.3 480 384 451.3 384 416V96C384 60.65 355.3 32 320 32zM320 64C337.7 64 352 78.33 352 96V416C352 433.7 337.7 448 320 448C302.3 448 288 433.7 288 416V96C288 78.33 302.3 64 320 64zM256 128C238.3 128 224 142.3 224 160V352C224 369.7 238.3 384 256 384C273.7 384 288 369.7 288 352V160C288 142.3 273.7 128 256 128zM128 192C110.3 192 96 206.3 96 224V288C96 305.7 110.3 320 128 320C145.7 320 160 305.7 160 288V224C160 206.3 145.7 192 128 192zM384 192C366.3 192 352 206.3 352 224V288C352 305.7 366.3 320 384 320C401.7 320 416 305.7 416 288V224C416 206.3 401.7 192 384 192z"/></svg>',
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
        icon: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" fill="currentColor"><path d="M256 0C114.6 0 0 114.6 0 256s114.6 256 256 256 256-114.6 256-256S397.4 0 256 0zM256 448c-106 0-192-86-192-192S150 64 256 64s192 86 192 192-86 192-192 192zM256 96C167.6 96 96 167.6 96 256s71.63 160 160 160 160-71.63 160-160S344.4 96 256 96zM256 368c-61.86 0-112-50.14-112-112s50.14-112 112-112 112 50.14 112 112-50.14 112-112 112zM256 208c-26.51 0-48 21.49-48 48s21.49 48 48 48 48-21.49 48-48-21.49-48-48-48z"/></svg>',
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
        icon: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" fill="currentColor"><path d="M192 32C156.7 32 128 60.65 128 96V192H64C28.65 192 0 220.7 0 256V416C0 451.3 28.65 480 64 480H192C227.3 480 256 451.3 256 416V256C256 220.7 227.3 192 192 192V96C192 60.65 163.3 32 128 32H192zM192 64C209.7 64 224 78.33 224 96V192H160V96C160 78.33 174.3 64 192 64zM320 32C284.7 32 256 60.65 256 96V192H448C483.3 192 512 220.7 512 256V416C512 451.3 483.3 480 448 480H320C284.7 480 256 451.3 256 416V256C256 220.7 284.7 192 320 192V96C320 60.65 291.3 32 256 32H320zM320 64C337.7 64 352 78.33 352 96V192H288V96C288 78.33 302.3 64 320 64zM192 224H320V416H192V224z"/></svg>',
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
