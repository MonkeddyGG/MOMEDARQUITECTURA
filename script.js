document.addEventListener('DOMContentLoaded', () => {
    // Inicializar iconos Lucide
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }

    // Año dinámico en footer
    const yearEl = document.getElementById('year');
    if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
    }

    /* ================= 1. HEADER SCROLL Y MENÚ MÓVIL ================= */
    const header = document.getElementById('header');
    const menuToggle = document.getElementById('menu-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    menuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('open');
    });

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('open');
        });
    });

    /* ================= 2. ANIMACIÓN REVEAL AL HACER SCROLL ================= */
    const revealElements = document.querySelectorAll('.reveal');
    const revealObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    revealObserver.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.12 }
    );

    revealElements.forEach((el) => revealObserver.observe(el));

    /* ================= 3. FILTROS DE GALERÍA Y LIGHTBOX ================= */
    const filterButtons = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');

    filterButtons.forEach((btn) => {
        btn.addEventListener('click', () => {
            filterButtons.forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            galleryItems.forEach((item) => {
                const category = item.getAttribute('data-category');
                if (filterValue === 'all' || filterValue === category) {
                    item.classList.remove('hide');
                } else {
                    item.classList.add('hide');
                }
            });
        });
    });

    // Lightbox Modal
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxCat = document.getElementById('lightbox-cat');
    const lightboxTitle = document.getElementById('lightbox-title');
    const lightboxClose = document.getElementById('lightbox-close');

    galleryItems.forEach((item) => {
        item.addEventListener('click', () => {
            const img = item.querySelector('img');
            const cat = item.querySelector('.gallery-cat').textContent;
            const title = item.querySelector('h4').textContent;

            lightboxImg.src = img.src;
            lightboxImg.alt = img.alt;
            lightboxCat.textContent = cat;
            lightboxTitle.textContent = title;

            lightbox.classList.add('open');
            lightbox.setAttribute('aria-hidden', 'false');
        });
    });

    const closeLightbox = () => {
        lightbox.classList.remove('open');
        lightbox.setAttribute('aria-hidden', 'true');
    };

    lightboxClose.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) closeLightbox();
    });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && lightbox.classList.contains('open')) {
            closeLightbox();
        }
    });

    /* ================= 4. COTIZADOR INTERACTIVO + WHATSAPP ================= */
    const serviceSelect = document.getElementById('q-service');
    const finishSelect = document.getElementById('q-finish');
    const areaSlider = document.getElementById('q-area');
    const areaValueText = document.getElementById('area-value');
    const estimateDisplay = document.getElementById('estimate-display');
    const quoteForm = document.getElementById('quote-form');

    const formatMXN = (amount) => {
        return new Intl.NumberFormat('es-MX', {
            style: 'currency',
            currency: 'MXN',
            maximumFractionDigits: 0
        }).format(amount);
    };

    const calculateEstimate = () => {
        const selectedOption = serviceSelect.options[serviceSelect.selectedIndex];
        const baseRate = parseFloat(selectedOption.getAttribute('data-rate'));
        const finishMultiplier = parseFloat(finishSelect.value);
        const area = parseInt(areaSlider.value, 10);

        areaValueText.textContent = area;

        const minTotal = Math.round((baseRate * area * finishMultiplier) / 1000) * 1000;
        const maxTotal = Math.round((minTotal * 1.25) / 1000) * 1000;

        estimateDisplay.textContent = `${formatMXN(minTotal)} – ${formatMXN(maxTotal)} MXN`;
    };

    serviceSelect.addEventListener('change', calculateEstimate);
    finishSelect.addEventListener('change', calculateEstimate);
    areaSlider.addEventListener('input', calculateEstimate);
    calculateEstimate();

    // Envío directo al WhatsApp oficial de MoMed Arquitectura (+52 1 442 344 0411)
    quoteForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = document.getElementById('q-name').value.trim();
        const phone = document.getElementById('q-phone').value.trim();
        const serviceText = serviceSelect.options[serviceSelect.selectedIndex].text;
        const finishText = finishSelect.options[finishSelect.selectedIndex].text;
        const area = areaSlider.value;
        const location = document.getElementById('q-location').value.trim() || 'Querétaro';
        const notes = document.getElementById('q-notes').value.trim() || 'Sin comentarios adicionales';
        const estimate = estimateDisplay.textContent;

        const message =
            `Hola *MoMed Arquitectura*, me gustaría solicitar una cotización formal:\n\n` +
            `• *Cliente:* ${name}\n` +
            `• *Teléfono:* ${phone}\n` +
            `• *Servicio:* ${serviceText}\n` +
            `• *Nivel de acabados:* ${finishText}\n` +
            `• *Superficie aprox.:* ${area} m²\n` +
            `• *Ubicación:* ${location}\n` +
            `• *Estimado web:* ${estimate}\n` +
            `• *Detalles:* ${notes}`;

        const whatsappURL = `https://wa.me/5214423440411?text=${encodeURIComponent(message)}`;
        window.open(whatsappURL, '_blank', 'noopener');
    });

    /* ================= 5. FORMULARIO DE CONTACTO ================= */
    const contactForm = document.getElementById('contact-form');
    const contactFeedback = document.getElementById('contact-feedback');

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const cName = document.getElementById('c-name').value.trim();
        const cSubject = document.getElementById('c-subject').value.trim() || 'Consulta Web';
        const cMessage = document.getElementById('c-message').value.trim();

        contactFeedback.textContent = `Gracias, ${cName}. Redirigiendo tu mensaje al equipo de MoMed Arquitectura...`;

        const waText = `Hola *MoMed Arquitectura*, soy *${cName}*.\n*Asunto:* ${cSubject}\n*Mensaje:* ${cMessage}`;
        setTimeout(() => {
            window.open(`https://wa.me/5214423440411?text=${encodeURIComponent(waText)}`, '_blank', 'noopener');
            contactForm.reset();
        }, 600);
    });
});