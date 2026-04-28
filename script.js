document.addEventListener('DOMContentLoaded', () => {
    const buttons = document.querySelectorAll('.btn');
    
    // Animación de entrada escalonada
    buttons.forEach((btn, index) => {
        btn.style.opacity = '0';
        btn.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            btn.style.transition = 'all 0.5s ease';
            btn.style.opacity = '1';
            btn.style.transform = 'translateY(0)';
        }, 100 * index);
    });

    // Pequeño log de seguridad para tu perfil de Ethical Hacking
    console.log("Yikaa Web - Optimized & Secure");
});
document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Efecto de Revelado (Scroll Reveal)
    // Hace que los elementos aparezcan suavemente mientras bajas por la página
    const observerOptions = {
        threshold: 0.1
    };

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";
            }
        });
    }, observerOptions);

    // Aplicamos el efecto a las secciones y tarjetas
    const elementsToReveal = document.querySelectorAll('.link-item, .form-card, .section-title');
    elementsToReveal.forEach(el => {
        el.style.opacity = "0";
        el.style.transform = "translateY(30px)";
        el.style.transition = "all 0.8s ease-out";
        revealObserver.observe(el);
    });

    // 2. Feedback en el Formulario
    // Mejora la experiencia al enviar el mensaje
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = contactForm.querySelector('.btn-submit');
            const originalText = btn.innerText;

            // Simulación de envío
            btn.innerText = "Enviando...";
            btn.style.opacity = "0.7";
            btn.disabled = true;

            setTimeout(() => {
                btn.innerText = "¡Mensaje Enviado!";
                btn.style.backgroundColor = "#28a745"; // Verde éxito
                btn.style.color = "white";
                btn.style.borderColor = "#28a745";
                
                contactForm.reset();

                setTimeout(() => {
                    btn.innerText = originalText;
                    btn.style = ""; // Vuelve al estilo original
                    btn.disabled = false;
                }, 3000);
            }, 1500);
        });
    }

    // 3. Efecto de Paralaje suave en el Hero (Solo para Desktop)
    if (window.innerWidth > 768) {
        window.addEventListener('scroll', () => {
            const scroll = window.pageYOffset;
            const hero = document.querySelector('.hero');
            hero.style.backgroundPositionY = -(scroll * 0.5) + 'px';
        });
    }
});