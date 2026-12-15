document.addEventListener('DOMContentLoaded', function () {

    // ===== HAMBURGER MENU =====
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');

    if (hamburger && navMenu) {
        const navLinks = navMenu.querySelectorAll('.nav-link');

        hamburger.addEventListener('click', function () {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        navLinks.forEach(function (link) {
            link.addEventListener('click', function () {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }

    // ===== FAVORITE APP FORM =====
    // Solo existe en index.html; en las páginas de detalle no debe romper el script.
    const favoriteForm = document.getElementById('favorite-form');
    const favoriteInput = document.getElementById('favorite-input');
    const favoriteError = document.getElementById('favorite-error');
    const favoriteResult = document.getElementById('favorite-result');
    const resultTitle = document.getElementById('result-title');
    const resultDesc = document.getElementById('result-desc');

    if (favoriteForm && favoriteInput && favoriteError && favoriteResult && resultTitle && resultDesc) {
        favoriteForm.addEventListener('submit', function (event) {
            event.preventDefault();

            var appName = favoriteInput.value.trim();

            if (appName === '') {
                favoriteError.textContent = 'Por favor, escribe el nombre de una app.';
                favoriteResult.classList.remove('visible');
                return;
            }

            favoriteError.textContent = '';

            resultTitle.textContent = 'Estás viendo la landing de ' + appName;
            resultDesc.textContent = appName + ' es una de las apps más populares de ROCANSTUDIO. Diseñada para creadores que buscan herramientas potentes y directas, esta app combina funcionalidad brutal con una experiencia visual que no olvidarás. Pronto habrá novedades.';
            favoriteResult.classList.add('visible');

            favoriteInput.value = '';
        });
    }

    // ===== CONTACT FORM =====
    // Solo existe en index.html; en las páginas de detalle no debe romper el script.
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
            contactSuccess.classList.remove('visible');

            var valid = true;

            if (nameInput.value.trim() === '') {
                nameError.textContent = 'El nombre es obligatorio.';
                valid = false;
            }

            var emailValue = emailInput.value.trim();
            if (emailValue === '') {
                emailError.textContent = 'El email es obligatorio.';
                valid = false;
            } else if (emailValue.indexOf('@') === -1 || emailValue.indexOf('.') === -1) {
                emailError.textContent = 'Introduce un email válido.';
                valid = false;
            }

            if (messageInput.value.trim() === '') {
                messageError.textContent = 'El mensaje es obligatorio.';
                valid = false;
            }

            if (!valid) return;

            contactSuccess.textContent = '¡Mensaje enviado! Gracias, ' + nameInput.value.trim() + '. Te responderé pronto.';
            contactSuccess.classList.add('visible');

            contactForm.reset();
        });
    }
});
