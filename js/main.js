/* Travel OS - Main JavaScript */

document.addEventListener('DOMContentLoaded', () => {
  // Header scroll effect
  const header = document.getElementById('header');
  if (header) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 50) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    });
  }

  // Mobile menu toggle
  const mobileToggle = document.getElementById('mobileToggle');
  const nav = document.getElementById('nav');
  if (mobileToggle && nav) {
    mobileToggle.addEventListener('click', () => {
      nav.classList.toggle('open');
      mobileToggle.classList.toggle('active');
    });
    // Close menu when clicking a link
    nav.querySelectorAll('.nav-links a').forEach(link => {
      link.addEventListener('click', () => {
        nav.classList.remove('open');
        mobileToggle.classList.remove('active');
      });
    });
  }

  // Scroll fade-up animations
  const fadeEls = document.querySelectorAll('.fade-up');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  fadeEls.forEach(el => observer.observe(el));

  // Hero particles
  const particlesContainer = document.getElementById('particles');
  if (particlesContainer) {
    for (let i = 0; i < 25; i++) {
      const p = document.createElement('div');
      p.className = 'particle';
      p.style.left = Math.random() * 100 + '%';
      p.style.top = Math.random() * 100 + '%';
      p.style.animationDelay = Math.random() * 8 + 's';
      p.style.animationDuration = (8 + Math.random() * 8) + 's';
      p.style.width = (2 + Math.random() * 4) + 'px';
      p.style.height = p.style.width;
      particlesContainer.appendChild(p);
    }
  }
});

// Join form → redirect to WhatsApp with pre-filled message
function handleJoinForm(e) {
  e.preventDefault();
  const agency = document.getElementById('agencyName')?.value || '';
  const person = document.getElementById('contactPerson')?.value || '';
  const phone = document.getElementById('phone')?.value || '';
  const email = document.getElementById('email')?.value || '';
  const city = document.getElementById('city')?.value || '';
  const type = document.getElementById('agencyType')?.value || '';
  const exp = document.getElementById('experience')?.value || '';
  const message = document.getElementById('message')?.value || '';

  let text = `Hi Travel OS, I want to join as a travel agency.%0A%0A`;
  text += `*Agency:* ${agency}%0A`;
  text += `*Contact Person:* ${person}%0A`;
  text += `*Phone:* ${phone}%0A`;
  text += `*Email:* ${email}%0A`;
  text += `*City:* ${city}%0A`;
  if (type) text += `*Agency Type:* ${type}%0A`;
  if (exp) text += `*Experience:* ${exp}%0A`;
  if (message) text += `%0A*Message:*%0A${message}`;

  window.open(`https://wa.me/919005390700?text=${text}`, '_blank');
  return false;
}

// Contact form → redirect to WhatsApp
function handleContactForm(e) {
  e.preventDefault();
  const name = document.getElementById('name')?.value || '';
  const phone = document.getElementById('cphone')?.value || '';
  const email = document.getElementById('cemail')?.value || '';
  const subject = document.getElementById('subject')?.value || '';
  const message = document.getElementById('cmessage')?.value || '';

  let text = `Hi Travel OS,%0A%0A`;
  text += `*Name:* ${name}%0A`;
  text += `*Phone:* ${phone}%0A`;
  text += `*Email:* ${email}%0A`;
  text += `*Subject:* ${subject}%0A%0A`;
  text += `*Message:*%0A${message}`;

  window.open(`https://wa.me/919005390700?text=${text}`, '_blank');
  return false;
}