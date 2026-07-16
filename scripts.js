/* ========================================
   AGRIART PEÇAS AGRÍCOLAS
   JavaScript
   ======================================== */

(function () {
    'use strict';

    // --- Navigation ---
    const nav = document.getElementById('nav');
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = navMenu ? navMenu.querySelectorAll('.nav__link') : [];

    // Scroll state for nav background
    function handleNavScroll() {
        if (window.scrollY > 50) {
            nav.classList.add('nav--scrolled');
        } else {
            nav.classList.remove('nav--scrolled');
        }
    }

    // Mobile menu toggle
    function toggleMobileMenu() {
        const isOpen = navMenu.classList.toggle('nav__menu--open');
        navToggle.classList.toggle('nav__toggle--active');
        navToggle.setAttribute('aria-expanded', isOpen);
        document.body.style.overflow = isOpen ? 'hidden' : '';
    }

    // Close mobile menu on link click
    function closeMobileMenu() {
        navMenu.classList.remove('nav__menu--open');
        navToggle.classList.remove('nav__toggle--active');
        navToggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
    }

    if (navToggle) {
        navToggle.addEventListener('click', toggleMobileMenu);
    }

    navLinks.forEach(function (link) {
        link.addEventListener('click', closeMobileMenu);
    });

    // --- Scroll Animations (Intersection Observer) ---
    function initScrollAnimations() {
        if (!('IntersectionObserver' in window)) {
            // Fallback: show all elements immediately
            document.querySelectorAll('.fade-in').forEach(function (el) {
                el.classList.add('fade-in--visible');
            });
            return;
        }

        var observer = new IntersectionObserver(
            function (entries) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('fade-in--visible');
                        observer.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: 0.1,
                rootMargin: '0px 0px -60px 0px'
            }
        );

        document.querySelectorAll('.fade-in').forEach(function (el) {
            observer.observe(el);
        });
    }

    // Add fade-in class to elements that should animate
    function prepareAnimations() {
        var selectors = [
            '.sobre__content',
            '.sobre__image',
            '.diferenciais__card',
            '.produtos__card',
            '.processo__step',
            '.avaliacoes__hero',
            '.avaliacoes__card',
            '.localizacao__info',
            '.localizacao__map',
            '.contato__info',
            '.contato__form-wrapper'
        ];

        selectors.forEach(function (selector) {
            document.querySelectorAll(selector).forEach(function (el, index) {
                el.classList.add('fade-in');
                el.style.transitionDelay = (index * 80) + 'ms';
            });
        });
    }

    // --- Smooth Scroll for Anchor Links ---
    function initSmoothScroll() {
        document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
            anchor.addEventListener('click', function (e) {
                var targetId = this.getAttribute('href');
                if (targetId === '#') return;

                var target = document.querySelector(targetId);
                if (target) {
                    e.preventDefault();
                    var navHeight = nav ? nav.offsetHeight : 0;
                    var targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navHeight;

                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }

    // --- Active Nav Link on Scroll ---
    function updateActiveNavLink() {
        var sections = document.querySelectorAll('section[id]');
        var scrollPos = window.scrollY + 100;

        sections.forEach(function (section) {
            var top = section.offsetTop;
            var height = section.offsetHeight;
            var id = section.getAttribute('id');

            if (scrollPos >= top && scrollPos < top + height) {
                navLinks.forEach(function (link) {
                    link.classList.remove('nav__link--active');
                    if (link.getAttribute('href') === '#' + id) {
                        link.classList.add('nav__link--active');
                    }
                });
            }
        });
    }

    // --- Phone Input Mask ---
    function initPhoneMask() {
        var phoneInput = document.getElementById('telefone');
        if (!phoneInput) return;

        phoneInput.addEventListener('input', function (e) {
            var value = e.target.value.replace(/\D/g, '');
            var formatted = '';

            if (value.length > 0) {
                formatted = '(' + value.substring(0, 2);
            }
            if (value.length > 2) {
                formatted += ') ' + value.substring(2, 7);
            }
            if (value.length > 7) {
                formatted += '-' + value.substring(7, 11);
            }

            e.target.value = formatted;
        });
    }

    // --- Form Handling ---
    function initForm() {
        var form = document.getElementById('contatoForm');
        if (!form) return;

        form.addEventListener('submit', function (e) {
            e.preventDefault();

            // Basic validation
            var nome = form.querySelector('#nome');
            var telefone = form.querySelector('#telefone');
            var email = form.querySelector('#email');
            var mensagem = form.querySelector('#mensagem');

            var isValid = true;

            [nome, telefone, email, mensagem].forEach(function (field) {
                if (field && field.required && !field.value.trim()) {
                    isValid = false;
                    field.style.borderColor = '#DC2626';
                } else if (field) {
                    field.style.borderColor = '';
                }
            });

            // Email validation
            if (email && email.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
                isValid = false;
                email.style.borderColor = '#DC2626';
            }

            if (!isValid) return;

            // Simulate form submission
            var wrapper = form.closest('.contato__form-wrapper');
            wrapper.innerHTML = '<div class="form__success">' +
                '<div class="form__success-icon">' +
                '<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>' +
                '</div>' +
                '<h3>Mensagem enviada!</h3>' +
                '<p>Entraremos em contato em breve.</p>' +
                '</div>';
        });
    }

    // --- Initialize ---
    function init() {
        handleNavScroll();
        initSmoothScroll();
        prepareAnimations();
        initScrollAnimations();
        initPhoneMask();
        initForm();

        window.addEventListener('scroll', function () {
            handleNavScroll();
            updateActiveNavLink();
        }, { passive: true });
    }

    // Run on DOM ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
