document.addEventListener('DOMContentLoaded', () => {
  // 1. Gestion du thème clair / sombre bleu foncé (avec sauvegarde)
  const themeToggle = document.getElementById('theme-toggle');
  const themeIcon = themeToggle?.querySelector('.theme-icon');
  const themeLabel = themeToggle?.querySelector('.theme-label');

  const applyTheme = (theme) => {
    document.documentElement.setAttribute('data-theme', theme);
    if (themeIcon && themeLabel) {
      if (theme === 'dark') {
        themeIcon.textContent = '☀';
        themeLabel.textContent = 'Mode clair';
      } else {
        themeIcon.textContent = '☾';
        themeLabel.textContent = 'Mode sombre';
      }
    }
    localStorage.setItem('portfolio-theme', theme);
  };

  const savedTheme = localStorage.getItem('portfolio-theme') || 'light';
  applyTheme(savedTheme);

  themeToggle?.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    applyTheme(current === 'dark' ? 'light' : 'dark');
  });

  // 2. Effet typing futuriste sur le sous-titre du Hero
  const roleEl = document.getElementById('typing-role');
  if (roleEl) {
    const roles = [
      "Développeur d'applications (SLAM)",
      "Conception Web & Bases de données"
    ];
    let roleIdx = 0;
    let charIdx = 0;
    let deleting = false;

    const typeLoop = () => {
      const currentText = roles[roleIdx];
      if (!deleting) {
        roleEl.textContent = currentText.slice(0, charIdx + 1);
        charIdx++;
        if (charIdx === currentText.length) {
          deleting = true;
          setTimeout(typeLoop, 1800);
          return;
        }
      } else {
        roleEl.textContent = currentText.slice(0, charIdx - 1);
        charIdx--;
        if (charIdx === 0) {
          deleting = false;
          roleIdx = (roleIdx + 1) % roles.length;
        }
      }
      setTimeout(typeLoop, deleting ? 35 : 65);
    };
    typeLoop();
  }

  // 3. Mise en évidence automatique des croix "X" dans le tableau de synthèse
  const tableCells = document.querySelectorAll('.synthese-table td');
  tableCells.forEach((cell) => {
    if (cell.textContent.trim().toUpperCase() === 'X') {
      cell.classList.add('cross-cell');
    }
  });

  // 4. Surlignage du lien actif dans la barre de navigation au défilement
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');

  const updateActiveLink = () => {
    const scrollPos = window.scrollY + 130;
    sections.forEach((section) => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');

      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach((link) => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  };

  window.addEventListener('scroll', updateActiveLink);
  updateActiveLink();

  // 5. Animation fluide d'apparition au défilement
  const animatedItems = document.querySelectorAll('.card, .timeline-item, .veille-box');
  animatedItems.forEach((el) => el.classList.add('fade-in'));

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

  animatedItems.forEach((el) => observer.observe(el));

  // 6. Effet d'inclinaison 3D (tilt) léger sur les cartes au survol
  document.querySelectorAll('.tilt-card').forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const rotateX = ((y / rect.height) - 0.5) * -6;
      const rotateY = ((x / rect.width) - 0.5) * 6;
      card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
});