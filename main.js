// main.js

document.addEventListener('DOMContentLoaded', function () {
  const hero = document.getElementById('hero');
  if (hero) {
    hero.style.backgroundImage = "url('images/hero.jpg')";
    hero.style.backgroundSize = 'cover';
    hero.style.backgroundPosition = 'center';
    hero.style.height = '90vh';
  }

  // Smooth scroll to sections
  const links = document.querySelectorAll('a.nav-link');
  links.forEach(link => {
    link.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
});

// 🔹 Reveal Sidebar on Scroll
window.addEventListener('scroll', function () {
  const sidebar = document.querySelector('.social-sidebar');
  if (window.scrollY > 100) {
    sidebar.classList.remove('hidden');
    sidebar.classList.add('show');
  } else {
    sidebar.classList.remove('show');
    sidebar.classList.add('hidden');
  }
});