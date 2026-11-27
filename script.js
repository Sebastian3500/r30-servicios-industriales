document.addEventListener('DOMContentLoaded', () => {
  const WHATSAPP_NUMBER = '584244959449';

  // 1. Generar enlaces dinámicos de WhatsApp según el servicio seleccionado
  const whatsappButtons = document.querySelectorAll('.js-whatsapp-btn');
  whatsappButtons.forEach((btn) => {
    const servicio = btn.getAttribute('data-servicio');
    let mensaje = 'Hola R30 Servicios Industriales, me gustaría solicitar información y cotización sobre sus servicios.';

    if (servicio && servicio !== 'general') {
      mensaje = `Hola R30 Servicios Industriales, me interesa solicitar información y cotización sobre: ${servicio}.`;
    }

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(mensaje)}`;
    btn.setAttribute('href', url);
    btn.setAttribute('target', '_blank');
    btn.setAttribute('rel', 'noopener noreferrer');
  });

  // 2. Copiar teléfono o correo al portapapeles
  const copyButtons = document.querySelectorAll('.js-copy-btn');
  copyButtons.forEach((button) => {
    button.addEventListener('click', async () => {
      const valueToCopy = button.getAttribute('data-copy');
      const originalText = button.textContent;

      try {
        await navigator.clipboard.writeText(valueToCopy);
        button.textContent = '¡Copiado!';
        setTimeout(() => {
          button.textContent = originalText;
        }, 1800);
      } catch {
        const tempInput = document.createElement('input');
        tempInput.value = valueToCopy;
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand('copy');
        document.body.removeChild(tempInput);
        button.textContent = '¡Copiado!';
        setTimeout(() => {
          button.textContent = originalText;
        }, 1800);
      }
    });
  });

  // 3. Menú hamburguesa para teléfonos móviles
  const menuToggle = document.getElementById('menu-toggle');
  const navLinks = document.getElementById('nav-links');

  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', !isExpanded);
      navLinks.classList.toggle('active');
    });

    // Cerrar el menú móvil al hacer clic en cualquier enlace
    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // 4. Sombra dinámica en la barra de navegación al hacer scroll
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  // 5. Animación suave de aparición para tarjetas
  const revealElements = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealElements.forEach((el) => observer.observe(el));

  // 6. Año automático en el footer
  const yearSpan = document.getElementById('current-year');
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }
});