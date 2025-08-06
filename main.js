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
      const href = this.getAttribute('href');

      // Only smooth scroll if it's an anchor link (e.g., #about)
      if (href.startsWith('#')) {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth' });
        }
      }
    });
  });
});

// 🔹 Reveal Sidebar on Scroll
window.addEventListener('scroll', function () {
  const sidebar = document.querySelector('.social-sidebar');
  if (!sidebar) return;

  console.log('ScrollY:', window.scrollY); // ✅ Add your log here

  if (window.scrollY > 100) {
    sidebar.style.display = 'flex';
    sidebar.style.opacity = '1';
    sidebar.style.transform = 'translateX(0)';
  } else {
    sidebar.style.display = 'none';
    sidebar.style.opacity = '0';
    sidebar.style.transform = 'translateX(-100%)';
  }
});

