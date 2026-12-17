document.addEventListener('DOMContentLoaded', function () {

    // ===== HAMBURGER MENU =====
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');

    if (hamburger && navMenu) {
        const navLinks = navMenu.querySelectorAll('.nav-link');

        function setMenu(open) {
            hamburger.classList.toggle('active', open);
            navMenu.classList.toggle('active', open);
            hamburger.setAttribute('aria-expanded', open ? 'true' : 'false');
            hamburger.setAttribute('aria-label', open ? 'Cerrar menú de navegación' : 'Abrir menú de navegación');
        }

        hamburger.addEventListener('click', function () {
            setMenu(!navMenu.classList.contains('active'));
        });

        navLinks.forEach(function (link) {
            link.addEventListener('click', function () {
                setMenu(false);
            });
        });

        document.addEventListener('keydown', function (event) {
            if (event.key === 'Escape' && navMenu.classList.contains('active')) {
                setMenu(false);
                hamburger.focus();
            }
        });
    }

    // ===== SCROLL REVEAL (IntersectionObserver) =====
    // Solo se ejecuta si el navegador lo soporta y NO hay prefers-reduced-motion.
    if ('IntersectionObserver' in window) {
        var prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (!prefersReduced) {
            var revealObserver = new IntersectionObserver(function (entries) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-visible');
                        revealObserver.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

            document.querySelectorAll('[data-reveal]').forEach(function (el) {
                revealObserver.observe(el);
            });
        } else {
            // Reduced motion: mostrar todo inmediatamente
            document.querySelectorAll('[data-reveal]').forEach(function (el) {
                el.classList.add('is-visible');
            });
        }
    } else {
        // Fallback sin IntersectionObserver: mostrar todo
        document.querySelectorAll('[data-reveal]').forEach(function (el) {
            el.classList.add('is-visible');
        });
    }

    // ===== CONTACT FORM (demo: no envía datos a ningún servidor) =====
    const contactForm = document.getElementById('contact-form');
    const contactSuccess = document.getElementById('contact-success');

    if (contactForm && contactSuccess) {
        contactForm.addEventListener('submit', function (event) {
            event.preventDefault();

            var nameInput = document.getElementById('contact-name');
            var emailInput = document.getElementById('contact-email');
            var messageInput = document.getElementById('contact-message');
            var nameError = document.getElementById('name-error');
            var emailError = document.getElementById('email-error');
            var messageError = document.getElementById('message-error');

            nameError.textContent = '';
            emailError.textContent = '';
            messageError.textContent = '';
            nameInput.removeAttribute('aria-invalid');
            emailInput.removeAttribute('aria-invalid');
            messageInput.removeAttribute('aria-invalid');
            contactSuccess.textContent = '';
            contactSuccess.classList.remove('visible');

            var firstInvalid = null;

            if (nameInput.value.trim() === '') {
                nameError.textContent = 'El nombre es obligatorio.';
                nameInput.setAttribute('aria-invalid', 'true');
                firstInvalid = firstInvalid || nameInput;
            }

            var emailValue = emailInput.value.trim();
            if (emailValue === '') {
                emailError.textContent = 'El email es obligatorio.';
                emailInput.setAttribute('aria-invalid', 'true');
                firstInvalid = firstInvalid || emailInput;
            } else if (emailValue.indexOf('@') === -1 || emailValue.indexOf('.') === -1) {
                emailError.textContent = 'Introduce un email válido.';
                emailInput.setAttribute('aria-invalid', 'true');
                firstInvalid = firstInvalid || emailInput;
            }

            if (messageInput.value.trim() === '') {
                messageError.textContent = 'El mensaje es obligatorio.';
                messageInput.setAttribute('aria-invalid', 'true');
                firstInvalid = firstInvalid || messageInput;
            }

            if (firstInvalid) {
                firstInvalid.focus();
                return;
            }

            // Demo honesta: NO se envía nada y NO se borra el formulario.
            contactSuccess.textContent = 'Esto es una demo: tu mensaje no se ha enviado. Para escribirme de verdad, usa mis canales del pie de página.';
            contactSuccess.classList.add('visible');
        });
    }
});
