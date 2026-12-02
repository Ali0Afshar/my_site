// ==========================================================================
// Lightweight Interactive Personal Website Script
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {
    // 1. Footer Year
    const yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    // 2. Theme Toggle (Dark / Light)
    const themeToggle = document.getElementById('theme-toggle');
    const themeIcon = themeToggle.querySelector('i');
    const savedTheme = localStorage.getItem('site-theme');
    const prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;

    const applyTheme = (isLight) => {
        document.body.classList.toggle('light-theme', isLight);
        themeIcon.className = isLight ? 'fa-solid fa-moon' : 'fa-solid fa-sun';
    };

    applyTheme(savedTheme === 'light' || (!savedTheme && prefersLight));

    themeToggle.addEventListener('click', () => {
        const isLight = !document.body.classList.contains('light-theme');
        applyTheme(isLight);
        localStorage.setItem('site-theme', isLight ? 'light' : 'dark');
    });

    // 3. Typing Effect for Roles
    const typedEl = document.getElementById('typed-role');
    const roles = [
        'Curious Mind & Builder',
        'Tech & Design Enthusiast',
        'Lifelong Learner',
        'Problem Solver'
    ];
    let roleIdx = 0;
    let charIdx = 0;
    let isDeleting = false;

    const typeLoop = () => {
        if (!typedEl) return;
        const current = roles[roleIdx];

        if (isDeleting) {
            typedEl.textContent = current.substring(0, charIdx - 1);
            charIdx--;
        } else {
            typedEl.textContent = current.substring(0, charIdx + 1);
            charIdx++;
        }

        let delay = isDeleting ? 40 : 75;

        if (!isDeleting && charIdx === current.length) {
            delay = 2000;
            isDeleting = true;
        } else if (isDeleting && charIdx === 0) {
            isDeleting = false;
            roleIdx = (roleIdx + 1) % roles.length;
            delay = 400;
        }

        setTimeout(typeLoop, delay);
    };
    typeLoop();

    // 4. Copy Email to Clipboard + Toast Notification
    const toast = document.getElementById('toast');
    let toastTimer;

    const showToast = (msg) => {
        if (!toast) return;
        toast.querySelector('span').textContent = msg;
        toast.classList.add('show');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
    };

    const copyButtons = document.querySelectorAll('#copy-email-hero, #copy-email-btn');
    copyButtons.forEach((btn) => {
        btn.addEventListener('click', async () => {
            const email = btn.getAttribute('data-email');
            try {
                await navigator.clipboard.writeText(email);
                showToast(`Copied ${email} to clipboard!`);
            } catch {
                showToast(`Email: ${email}`);
            }
        });
    });

    // 5. Scroll Progress Bar & Active Nav Link
    const progressBar = document.getElementById('scroll-progress');
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
        if (progressBar) progressBar.style.width = `${progress}%`;

        let currentId = '';
        sections.forEach((sec) => {
            const top = sec.offsetTop - 160;
            if (scrollTop >= top) {
                currentId = sec.getAttribute('id');
            }
        });

        navLinks.forEach((link) => {
            link.classList.toggle('active', link.getAttribute('href') === `#${currentId}`);
        });
    }, { passive: true });

    // 6. Scroll Reveal Animation (IntersectionObserver)
    const revealEls = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    revealEls.forEach((el) => observer.observe(el));
});
