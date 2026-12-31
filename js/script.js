// Minimal JS for Urja E-Retail website
document.addEventListener('DOMContentLoaded', function() {
  // Mobile nav toggle (simple)
  const navLinks = document.querySelector('.nav-links');
  const menuBtn = document.createElement('button');
  menuBtn.className = 'menu-btn';
  menuBtn.innerHTML = '<span></span><span></span><span></span>';
  menuBtn.style.display = 'none';
  menuBtn.style.position = 'absolute';
  menuBtn.style.right = '2rem';
  menuBtn.style.top = '1.5rem';
  menuBtn.style.background = 'none';
  menuBtn.style.border = 'none';
  menuBtn.style.color = '#fff';
  menuBtn.style.font-size: '1.5rem';
  menuBtn.style.cursor = 'pointer';
  menuBtn.querySelectorAll('span').forEach(span => {
    span.style.display = 'block';
    span.style.width = '25px';
    span.style.height = '3px';
    span.style.background = '#fff';
    span.style.marginBottom = '5px';
    span.style.transition = '0.3s';
  });
  document.querySelector('.navbar').appendChild(menuBtn);

  menuBtn.addEventListener('click', function() {
    const spans = this.querySelectorAll('span');
    if (navLinks.style.display === 'flex' || navLinks.style.display === '') {
      navLinks.style.display = 'none';
      spans[0].style.transform = 'rotate(0deg) translate(0,0)';
      spans[1].style.opacity = '1';
      spans[2].style.transform = 'rotate(0deg) translate(0,0)';
    } else {
      navLinks.style.display = 'flex';
      spans[0].style.transform = 'rotate(45deg) translate(5px,7px)';
      spans[1].style.opacity = '0';
      spans[2].style.transform = 'rotate(-45deg) translate(7px,-7px)';
    }
  });

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // Scroll header background change
  const navbar = document.querySelector('.navbar');
  let lastScroll = 0;
  window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    if (currentScroll > 100) {
      navbar.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
    } else {
      navbar.style.boxShadow = 'none';
    }
    lastScroll = currentScroll;
  });
});