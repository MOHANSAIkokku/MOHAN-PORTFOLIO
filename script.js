document.addEventListener('DOMContentLoaded', () => {
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');

  const setBars = (open) => {
    const bars = menuToggle.querySelectorAll('span');
    bars[0].style.transform = open ? 'rotate(45deg) translate(5px, 5px)' : 'none';
    bars[1].style.opacity = open ? '0' : '1';
    bars[2].style.transform = open ? 'rotate(-45deg) translate(6px, -6px)' : 'none';
  };

  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      const open = navLinks.classList.toggle('active');
      setBars(open);
    });

    document.querySelectorAll('.nav-item').forEach(item => {
      item.addEventListener('click', () => {
        navLinks.classList.remove('active');
        setBars(false);
      });
    });
  }

  // Scroll reveal
  const revealItems = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('show');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  revealItems.forEach(item => observer.observe(item));
});
