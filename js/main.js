/* ============================================================
   Portfolio — main.js
   Zero-dependency interactivity.
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {
  initTypewriter();
  initScrollReveal();
  initNavScroll();
  initMobileMenu();
  initTiltCards();
  initSmoothScroll();
  initProjectFilters();
  initProjectModal();
});

/* ----- Typewriter Effect ----- */
function initTypewriter() {
  const el = document.getElementById('typewriter');
  if (!el) return;

  const roles = [
    'AI Enthusiast',
    'Problem Solver',
    'Lifelong Learner'
  ];

  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  const speed = 80;
  const deleteSpeed = 40;
  const pauseEnd = 2000;
  const pauseStart = 400;

  function tick() {
    const current = roles[roleIndex];

    if (!isDeleting) {
      charIndex++;
      if (charIndex > current.length) {
        isDeleting = true;
        setTimeout(tick, pauseEnd);
        return;
      }
    } else {
      charIndex--;
      if (charIndex < 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        setTimeout(tick, pauseStart);
        return;
      }
    }

    el.textContent = current.substring(0, charIndex);
    setTimeout(tick, isDeleting ? deleteSpeed : speed);
  }

  tick();
}

/* ----- Scroll Reveal (Intersection Observer) ----- */
function initScrollReveal() {
  const elements = document.querySelectorAll('.reveal');
  if (!elements.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  });

  elements.forEach(el => observer.observe(el));
}

/* ----- Nav Scroll Behavior ----- */
function initNavScroll() {
  const navbar = document.getElementById('navbar');
  const sections = document.querySelectorAll('section[id]');
  const navItems = document.querySelectorAll('.nav-item');
  if (!navbar) return;

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);

    let current = '';
    sections.forEach(section => {
      const top = section.offsetTop - 120;
      if (window.scrollY >= top) {
        current = section.getAttribute('id');
      }
    });

    navItems.forEach(item => {
      item.classList.toggle('active', item.getAttribute('href') === '#' + current);
    });
  });
}

/* ----- Mobile Menu ----- */
function initMobileMenu() {
  const hamburger = document.querySelector('.hamburger');
  const navLinks = document.querySelector('.nav-links');
  const navItems = document.querySelectorAll('.nav-item');
  if (!hamburger || !navLinks) return;

  hamburger.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');
    hamburger.setAttribute('aria-expanded', open);
  });

  navItems.forEach(item => {
    item.addEventListener('click', () => {
      navLinks.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
    });
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.nav-links') && !e.target.closest('.hamburger')) {
      navLinks.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
    }
  });
}

/* ----- 3D Tilt on Cards ----- */
function initTiltCards() {
  const cards = document.querySelectorAll('.tilt-card');
  if (!cards.length) return;

  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = ((y - centerY) / centerY) * -5;
      const rotateY = ((x - centerX) / centerX) * 5;

      card.style.transform = 'perspective(800px) rotateX(' + rotateX + 'deg) rotateY(' + rotateY + 'deg)';
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
}

/* ----- Smooth Scroll for Anchor Links ----- */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]:not(#modalLink)').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      e.preventDefault();
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        const offset = 80;
        const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
        window.scrollTo({ top: top, behavior: 'smooth' });
      }
    });
  });
}

/* ----- Project Filters ----- */
function initProjectFilters() {
  var btns = document.querySelectorAll('.filter-btn');
  var cards = document.querySelectorAll('.project-card[data-category]');
  if (!btns.length) return;
  var row = document.querySelector('.projects-grid');

  // Tell the CSS how many cards share the row, so it can work out the overlap
  function layoutRow() {
    var visible = Array.from(cards).filter(function (c) { return c.style.display !== 'none'; });
    row.style.setProperty('--n', visible.length);
    cards.forEach(function (c) {
      c.classList.toggle('is-first', c === visible[0]);
      c.classList.toggle('is-last', c === visible[visible.length - 1]);
    });
    row.scrollLeft = 0;
  }
  layoutRow();

  btns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      btns.forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');
      var filter = btn.getAttribute('data-filter');

      cards.forEach(function (card) {
        if (filter === 'all' || card.getAttribute('data-category').split(' ').includes(filter)) {
          card.style.display = '';
        } else {
          card.style.display = 'none';
        }
      });
      layoutRow();
    });
  });
}

/* ----- Project Modal ----- */
function initProjectModal() {
  var modal = document.getElementById('projectModal');
  var modalImg = document.getElementById('modalImg');
  var modalTitle = document.getElementById('modalTitle');
  var modalDesc = document.getElementById('modalDesc');
  var modalTags = document.getElementById('modalTags');
  var modalLink = document.getElementById('modalLink');
  var modalReport = document.getElementById('modalReport');
  var modalClose = document.getElementById('modalClose');

  if (!modal) return;

  // Project data — add 'img' to replace gradient with an image
  var projects = {
    orion: {
      title: 'Finance Dashboards With Claude',
      img: 'images/projects/orion-dashboard.jpg',
      desc: 'A financial performance dashboard for Orion Industrial Group, a fictional company with sample data, created by briefing Claude as a senior FP&A specialist and connecting it to the group\'s financial Google Sheet. It covers KPI cards, revenue and profitability trends, actual versus budget, divisional performance, operating costs and data controls, with period and division filters. In Q1 FY27, revenue of $23.1M was 6.7% above budget, yet EBITDA margin reached only 10.0% against a 13.7% budget. A variance bridge traces the gap to gross margin rate, labour, overtime and other operating costs.',
      tags: ['Claude', 'FP&A', 'Budget vs Actual', 'Variance Analysis', 'Google Sheets'],
      link: 'https://github.com/lulu-2024/Finance-Dashboards-With-Claude',
      report: 'assets/orion-financial-dashboard.pdf',
      gradient: 'linear-gradient(135deg, #10243f, #1558c0)'
    },
    cs50: {
      title: 'CS50 Finance',
      img: 'images/projects/cs50-finance.svg',
      desc: 'As part of CS50\'s web track, I was tasked with building this mock trading platform. The user has to initially create an account, after which their account will be credited with 10,000 (imaginary) dollars. Using this amount, the user can purchase a particular stock listed on the New York Stock Exchange (NYSE), by entering the stock\'s symbol on the \'buy\' page. The trade is executed at real-time prices which are updated by querying IEX\'s API. The user can view their portfolio and even sell a particular stock from their holdings, at the current rate.',
      tags: ['Python', 'Flask', 'SQLite', 'HTML/CSS'],
      link: 'https://github.com/lulu-2024/CS50-Finance',
      gradient: 'linear-gradient(135deg, #1e3a5f, #2563eb)'
    },
    dsjourney: {
      title: 'My Data Science Journey',
      img: '',
      desc: 'A curated collection of Jupyter notebooks documenting my learning path through data science. Covers data wrangling with Pandas, exploratory data analysis, statistical testing, data visualization with Matplotlib and Seaborn, and introductory machine learning with Scikit-learn. Each notebook is self-contained with explanations, code, and visual outputs — serving as both a personal reference and a portfolio of techniques.',
      tags: ['Python', 'Jupyter', 'Pandas', 'NumPy', 'Matplotlib', 'Scikit-learn'],
      link: 'https://github.com/lulu-2024/My-Data-Science-Journey',
      gradient: 'linear-gradient(135deg, #4c1d95, #7c3aed)'
    },
    powerbi: {
      title: 'Power BI Dashboard',
      img: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/powerbi/powerbi-original.svg',
      desc: 'An interactive Power BI dashboard for real-time data exploration and KPI tracking. Features dynamic filtering, drill-down capabilities, and automated data refresh. Designed to transform raw data into actionable business insights through compelling visualizations. Replace with your own published Power BI embed link to make this dashboard live.',
      tags: ['Power BI', 'DAX', 'Data Visualization', 'SQL'],
      link: '#',
      gradient: 'linear-gradient(135deg, #065f46, #059669)'
    },
    invoice: {
      title: 'Invoice Checker',
      img: 'images/projects/invoice-checker.jpg',
      desc: 'An accounts payable control exercise combining AI and Excel. An AI tool extracts the data from 20 sample invoice PDFs, and Excel formulas then run six checks on each one: the purchase order exists, the supplier matches, the amount matches, it is not a duplicate, the bank account matches the supplier record, and the VAT and total add up. The checks flag all six invoices with planted errors, including a changed bank account that could signal payment fraud. All companies, amounts and bank details are invented.',
      tags: ['Excel', 'AI Data Extraction', 'Accounts Payable', 'Internal Controls', 'Fraud Detection'],
      link: 'https://github.com/lulu-2024/Invoice-Checker',
      gradient: 'linear-gradient(135deg, #14532d, #1f4e78)'
    },
    germancredit: {
      title: 'German Credit Analysis',
      img: 'images/projects/german-credit.jpg',
      desc: 'An end-to-end machine learning pipeline on the German Credit Dataset (1,000 loan applicants). The project covers exploratory data analysis, data cleaning, and preprocessing including one-hot encoding and log transformations. KMeans clustering with the elbow method groups customers into segments, PCA visualizes these clusters in 2D, and an XGBoost classifier with Stratified K-Fold CV and GridSearchCV predicts credit risk. The workflow demonstrates both unsupervised and supervised learning applied to a real-world credit scoring problem.',
      tags: ['Python', 'XGBoost', 'KMeans', 'PCA', 'Credit Risk', 'Scikit-learn'],
      link: 'https://github.com/lulu-2024/German-Credit-Analysis',
      gradient: 'linear-gradient(135deg, #1e40af, #0891b2)'
    },
    toys: {
      title: 'Maven Toys Sales Analysis',
      img: 'https://github.com/user-attachments/assets/0b241ab4-7eec-41e3-9ede-340187bc36d8',
      desc: 'A Power BI dashboard analyzing sales performance for Maven Toys, a fictional chain of toy stores. The dashboard visualizes revenue trends, profit margins, product category breakdowns, and store-level performance across multiple locations. Interactive filters allow users to drill into seasonal patterns, compare regional profitability, and identify top-selling products. Built to demonstrate data storytelling and dashboard design skills using Power BI.',
      tags: ['Power BI', 'Data Visualization', 'Dashboard', 'Sales Analytics'],
      link: 'https://github.com/lulu-2024/Maven-Toys-Sales-Analysis',
      gradient: 'linear-gradient(135deg, #059669, #06b6d4)'
    },
    covid: {
      title: 'Global COVID-19 Analytics Dashboard',
      img: 'images/projects/covid.jpg',
      desc: 'A comprehensive SQL-based analysis of global COVID-19 data, exploring infection rates, mortality trends, and vaccination progress across countries and continents. The project uses advanced SQL queries including joins, CTEs, window functions, and aggregate operations to extract meaningful insights from large-scale pandemic datasets. Key findings include country-level case fatality rates, vaccination rollout analysis, and time-series trend visualization.',
      tags: ['SQL', 'Data Analysis', 'Tableau', 'COVID-19'],
      link: 'https://github.com/lulu-2024/COVID-Project',
      gradient: 'linear-gradient(135deg, #dc2626, #ea580c)'
    },
    coming: {
      title: 'Coming Soon',
      img: '',
      desc: 'This space is reserved for your next data science project. Whether it\'s a machine learning model, an interactive dashboard, a deep learning experiment, or a data analysis deep-dive — this card is ready to showcase it. Add your project details and GitHub link here.',
      tags: ['Coming Soon'],
      link: '#',
      gradient: 'linear-gradient(135deg, #64748b, #94a3b8)'
    }
  };

  // Open modal on card click
  document.querySelectorAll('.project-card[data-project]').forEach(function (card) {
    card.addEventListener('click', function () {
      var key = card.getAttribute('data-project');
      var p = projects[key];
      if (!p) return;

      // If project has PDF, open it directly
      if (p.pdf) {
        window.open(p.pdf, '_blank');
        return;
      }

      // Image on top, gradient underneath as fallback
      modalImg.style.backgroundImage = (p.img ? 'url("' + p.img + '"), ' : '') + p.gradient;
      modalImg.textContent = p.img ? '' : p.title;
      modalTitle.textContent = p.title;
      modalDesc.textContent = p.desc;
      modalTags.innerHTML = p.tags.map(function (t) { return '<span>' + t + '</span>'; }).join('');

      modalLink.href = p.link;
      modalReport.hidden = !p.report;
      if (p.report) modalReport.href = p.report;

      modal.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  });

  // Close
  function closeModal() {
    modal.classList.remove('open');
    document.body.style.overflow = '';
  }

  modalClose.addEventListener('click', function (e) {
    e.stopPropagation();
    closeModal();
  });

  modal.addEventListener('click', function (e) {
    if (e.target === modal) closeModal();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && modal.classList.contains('open')) closeModal();
  });
}

