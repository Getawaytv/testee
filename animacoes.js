
// Registrar GSAP e ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

// ANIMAÇÃO DA NAVBAR
gsap.from(".navbar", {
    y: -80,
    opacity: 0,
    duration: 1,
    ease: "power3.out"
});

// ANIMAÇÃO DO DESTAQUE PRINCIPAL
gsap.from(".hero-content", {
    y: 100,
    opacity: 0,
    duration: 1.5,
    ease: "power3.out",
    delay: 0.3
});

// ANIMAÇÃO DA CIDADE
gsap.from(".cidade img", {
    scrollTrigger: {
        trigger: ".cidade",
        start: "top 80%",
        toggleActions: "play none none reverse"
    },
    x: -100,
    opacity: 0,
    duration: 1.2,
    ease: "power3.out"
});

gsap.from(".cidade p", {
    scrollTrigger: {
        trigger: ".cidade",
        start: "top 75%",
        toggleActions: "play none none reverse"
    },
    x: 100,
    opacity: 0,
    duration: 1.2,
    ease: "power3.out"
});

// ANIMAÇÃO DO CARROSSEL
gsap.from("#carouselExampleFade", {
    scrollTrigger: {
        trigger: "#carouselExampleFade",
        start: "top 85%",
        toggleActions: "play none none reverse"
    },
    y: 100,
    opacity: 0,
    duration: 1.2,
    ease: "power3.out"
});

// ANIMAÇÃO DO RODAPÉ
gsap.from("footer", {
    scrollTrigger: {
        trigger: "footer",
        start: "top 90%",
        toggleActions: "play none none reverse"
    },
    y: 60,
    opacity: 0,
    duration: 1,
    ease: "power3.out"
});


// ==================================
// ANIMAÇÕES DA LOJA
// ==================================

// BANNER
gsap.from(".loja-banner div", {
    y: 100,
    opacity: 0,
    duration: 1.3,
    ease: "power3.out"
});

// TÍTULO DA LOJA
gsap.from(".section-title", {
    scrollTrigger: {
        trigger: ".section-title",
        start: "top 85%",
        toggleActions: "play none none reverse"
    },
    y: 70,
    opacity: 0,
    duration: 1,
    ease: "power3.out"
});

// CARDS DOS PRODUTOS
gsap.from(".cards .card", {
    scrollTrigger: {
        trigger: ".cards",
        start: "top 80%",
        toggleActions: "play none none reverse"
    },
    y: 100,
    opacity: 0,
    duration: 1,
    ease: "power3.out"
});

// RODAPÉ DA LOJA
gsap.from("footer", {
    scrollTrigger: {
        trigger: "footer",
        start: "top 90%",
        toggleActions: "play none none reverse"
    },
    y: 60,
    opacity: 0,
    duration: 1,
    ease: "power3.out"
});
