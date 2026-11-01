/* ==============================================================================
   RICSON RAMOS | CORE & NAVIGATION CONTROLLER (SUBPAGES & GLOBAL)
   Theme (Dark/Light) • Language (PT-BR/EN) • Mobile Nav • Performance Observability
   ============================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // =========================================================================
    // 1. THEME CONTROLLER (Dark Mode / Light Mode)
    // =========================================================================
    const themeToggleBtn = document.getElementById('theme-toggle');
    const themeMeta = document.querySelector('meta[name="theme-color"]');

    function getPreferredTheme() {
        const storedTheme = localStorage.getItem('theme');
        if (storedTheme === 'dark' || storedTheme === 'light') {
            return storedTheme;
        }
        return window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches 
            ? 'light' 
            : 'dark';
    }

    function applyTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem('theme', theme);

        if (themeMeta) {
            themeMeta.setAttribute('content', theme === 'dark' ? '#07090e' : '#f8fafc');
        }

        if (themeToggleBtn) {
            const isDark = theme === 'dark';
            themeToggleBtn.setAttribute('aria-pressed', (!isDark).toString());
            const currentLang = getCurrentLanguage();
            const label = isDark 
                ? (currentLang.startsWith('en') ? 'Light Mode' : 'Modo Claro') 
                : (currentLang.startsWith('en') ? 'Dark Mode' : 'Modo Escuro');
            themeToggleBtn.setAttribute('title', label);
            themeToggleBtn.setAttribute('aria-label', label);
        }

        document.dispatchEvent(new CustomEvent('portfolioThemeChange', { detail: { theme } }));
    }

    // Apply initial theme
    const initialTheme = getPreferredTheme();
    applyTheme(initialTheme);

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            const currentTheme = document.documentElement.getAttribute('data-theme') || 'dark';
            const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';
            applyTheme(nextTheme);
        });
    }

    if (window.matchMedia) {
        window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
            if (!localStorage.getItem('theme')) {
                applyTheme(e.matches ? 'dark' : 'light');
            }
        });
    }

    // =========================================================================
    // 2. LANGUAGE CONTROLLER (PT-BR / EN)
    // =========================================================================
    function getNestedValue(obj, path) {
        return path.split('.').reduce((prev, curr) => (prev ? prev[curr] : undefined), obj);
    }

    function getCurrentLanguage() {
        const storedLang = localStorage.getItem('lang');
        if (storedLang === 'en' || storedLang === 'pt-BR') {
            return storedLang;
        }
        const browserLang = navigator.language || navigator.userLanguage || 'pt';
        return browserLang.toLowerCase().startsWith('en') ? 'en' : 'pt-BR';
    }

    function applyLanguage(lang) {
        const currentLang = lang.startsWith('en') ? 'en' : 'pt-BR';
        document.documentElement.setAttribute('lang', currentLang);
        localStorage.setItem('lang', currentLang);

        if (typeof PortfolioData !== 'undefined' && PortfolioData.getData) {
            const localeData = PortfolioData.getData(currentLang);
            const { i18n } = localeData;

            // Update all [data-i18n]
            document.querySelectorAll('[data-i18n]').forEach(el => {
                const key = el.getAttribute('data-i18n');
                const translation = getNestedValue(i18n, key);
                if (translation !== undefined) {
                    el.innerHTML = translation;
                }
            });

            // Update theme toggle button label
            const currentTheme = document.documentElement.getAttribute('data-theme') || 'dark';
            if (themeToggleBtn && i18n && i18n.theme) {
                const label = currentTheme === 'dark' ? i18n.theme.light : i18n.theme.dark;
                themeToggleBtn.setAttribute('title', label);
                themeToggleBtn.setAttribute('aria-label', label);
            }
        }

        // Update active class on language buttons
        document.querySelectorAll('.lang-btn').forEach(btn => {
            const btnLang = btn.getAttribute('data-lang');
            const isActive = (btnLang === currentLang) || 
                             (btnLang === 'pt-BR' && currentLang.startsWith('pt')) ||
                             (btnLang === 'en' && currentLang.startsWith('en'));
            btn.classList.toggle('active', isActive);
            btn.setAttribute('aria-pressed', isActive.toString());
        });

        // Broadcast event so page scripts (like case-study.js) can react
        document.dispatchEvent(new CustomEvent('portfolioLanguageChange', { detail: { lang: currentLang } }));
    }

    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const targetLang = btn.getAttribute('data-lang');
            if (targetLang) {
                applyLanguage(targetLang);
            }
        });
    });

    // Apply initial language
    const initialLang = getCurrentLanguage();
    applyLanguage(initialLang);

    // =========================================================================
    // 3. MOBILE NAVBAR CONTROLS
    // =========================================================================
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');

    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            const isOpen = navMenu.classList.toggle('open');
            navToggle.setAttribute('aria-expanded', isOpen);
            navToggle.innerHTML = isOpen 
                ? '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6L6 18M6 6l12 12"/></svg>'
                : '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></svg>';
        });

        navMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('open');
                navToggle.setAttribute('aria-expanded', 'false');
                navToggle.innerHTML = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></svg>';
            });
        });

        document.addEventListener('click', (e) => {
            if (navMenu.classList.contains('open') && !navMenu.contains(e.target) && !navToggle.contains(e.target)) {
                navMenu.classList.remove('open');
                navToggle.setAttribute('aria-expanded', 'false');
                navToggle.innerHTML = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></svg>';
            }
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && navMenu.classList.contains('open')) {
                navMenu.classList.remove('open');
                navToggle.setAttribute('aria-expanded', 'false');
                navToggle.innerHTML = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></svg>';
            }
        });
    }

    // =========================================================================
    // 4. PERFORMANCE OBSERVABILITY (RUM Metrics)
    // =========================================================================
    if ('PerformanceObserver' in window) {
        try {
            const lcpObserver = new PerformanceObserver((entryList) => {
                const entries = entryList.getEntries();
                const lastEntry = entries[entries.length - 1];
                if (lastEntry) {
                    console.log(`[RUM] LCP: ${lastEntry.startTime.toFixed(2)}ms`);
                }
            });
            lcpObserver.observe({ type: 'largest-contentful-paint', buffered: true });
        } catch (e) {}
    }
});
