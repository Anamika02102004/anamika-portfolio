// ================= SMOOTH SCROLL (Internal Links Only) =================
const navLinks = document.querySelectorAll('nav a[href^="#"]');

navLinks.forEach(link => {
  link.addEventListener('click', e => {
    const targetID = link.getAttribute('href').substring(1);
    const targetSection = document.getElementById(targetID);

    if (!targetSection) return;

    e.preventDefault();

    window.scrollTo({
      top: targetSection.offsetTop - 60,
      behavior: 'smooth'
    });
  });
});

// ================= ACTIVE NAV LINK ON SCROLL =================
const sections = document.querySelectorAll('section');

window.addEventListener('scroll', () => {
  const scrollPos = window.scrollY + 80;

  sections.forEach(section => {
    const top = section.offsetTop;
    const bottom = top + section.offsetHeight;
    const id = section.getAttribute('id');

    const navLink = document.querySelector(`nav a[href="#${id}"]`);
    if (!navLink) return;

    if (scrollPos >= top && scrollPos < bottom) {
      navLinks.forEach(link => link.classList.remove('active'));
      navLink.classList.add('active');
    }
  });
});

// ================= FADE-IN ANIMATION =================
const faders = document.querySelectorAll('.project-card, .cert-card');

const appearOnScroll = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('show');
      observer.unobserve(entry.target);
    });
  },
  {
    threshold: 0.2
  }
);

faders.forEach(card => {
  appearOnScroll.observe(card);
});
