/* ===== CASE STUDY ENGINE (PAGE SPECIFIC & MULTILINGUAL) ===== */
document.addEventListener('DOMContentLoaded', initCaseStudy);

async function initCaseStudy() {
    window.scrollTo(0, 0);

    let rawProject;
    if (typeof ProjectContent !== 'undefined') {
        rawProject = ProjectContent;
        if (typeof PortfolioData !== 'undefined') {
            const globalData = PortfolioData.projects?.find(p => p.id === rawProject.id);
            if (globalData && !rawProject.github) rawProject.github = globalData.github;
        }
    } else if (typeof PortfolioData !== 'undefined') {
        const path = window.location.pathname;
        const fileName = path.split('/').pop().replace('.html', '');
        rawProject = PortfolioData.projects?.find(p => p.id === fileName) || PortfolioData.about;
    }

    if (!rawProject) return;

    let current = 0;
    let detailsEven = true;

    function getCurrentLanguage() {
        const docLang = document.documentElement.getAttribute('lang');
        if (docLang && (docLang.startsWith('en') || docLang.startsWith('pt'))) {
            return docLang.startsWith('en') ? 'en' : 'pt-BR';
        }
        const stored = localStorage.getItem('lang');
        return stored && stored.startsWith('en') ? 'en' : 'pt-BR';
    }

    function getI18n() {
        const lang = getCurrentLanguage();
        if (typeof PortfolioData !== 'undefined' && PortfolioData.getData) {
            return PortfolioData.getData(lang).i18n;
        }
        return {
            case: {
                back: lang === 'en' ? "Back to Projects" : "Voltar aos Projetos",
                scroll_hint: lang === 'en' ? "SCROLL TO DISCOVER // DEEP DIVE" : "ROLE PARA EXPLORAR // ANÁLISE PROFUNDA",
                phase_prefix: lang === 'en' ? "PHASE" : "FASE",
                next_phase: lang === 'en' ? "Next Phase" : "Próxima Fase",
                intro: lang === 'en' ? "CASE STUDY" : "ESTUDO DE CASO",
                view_github: lang === 'en' ? "VIEW ON GITHUB" : "VER NO GITHUB",
                view_repo: lang === 'en' ? "VIEW FULL REPOSITORY" : "VER REPOSITÓRIO COMPLETO"
            }
        };
    }

    function getActiveProjectData() {
        const lang = getCurrentLanguage();
        if (rawProject.locales && rawProject.locales[lang]) {
            return {
                ...rawProject,
                ...rawProject.locales[lang],
                github: rawProject.github || rawProject.locales[lang].github
            };
        }
        return rawProject;
    }

    function renderTechGrid(techList) {
        return `
            <div class="tech-grid">
                ${techList.map(t => `
                    <div class="tech-item">
                        <img src="../../assets/images/icons/${t.icon}.svg" alt="${t.name}" width="42" height="42" loading="lazy" onerror="this.src='https://cdn.simpleicons.org/${t.icon}/38bdf8'">
                        <span>${t.name}</span>
                    </div>
                `).join('')}
            </div>
        `;
    }

    function renderUI() {
        const project = getActiveProjectData();
        const data = project.storyline || [];
        if (!data.length) return;

        const i18n = getI18n();
        const canvas = document.getElementById('story-canvas');
        const demo = document.getElementById('demo');
        const footerContainer = document.querySelector('.dashboard-footer');
        const backBtnSpan = document.querySelector('#case-back-btn span');
        const scrollHint = document.getElementById('case-scroll-hint');

        // Update static hints & buttons
        if (backBtnSpan && i18n.case?.back) {
            backBtnSpan.textContent = i18n.case.back;
        }
        if (scrollHint && i18n.case?.scroll_hint) {
            scrollHint.textContent = i18n.case.scroll_hint;
        }

        // 1. RENDER DASHBOARD CARDS
        if (demo) {
            demo.innerHTML = data.map((item, index) => `
                <div class="card ${index === current ? 'active' : ''}" id="card${index}" onclick="switchPhase(${index})">
                    <div class="card-img-bg" style="background-image:url(${item.image})"></div>
                    <div class="card-content-overlay">
                        <div class="content-place">${item.phase}</div>
                        <div class="content-title-1">${item.title}</div>
                    </div>
                </div>
            `).reverse().join('');
        }

        // 2. INJECT FOOTER UI
        if (footerContainer) {
            footerContainer.innerHTML = `
                <div class="pagination-text">${i18n.case?.phase_prefix || 'PHASE'} <span id="current-phase">${(current + 1).toString().padStart(2, '0')}</span> / 0${data.length}</div>
                <div class="progress-container">
                    <div class="progress-bar" id="phase-progress" style="width: ${((current + 1) / data.length) * 100}%"></div>
                </div>
                <button class="discover-btn" onclick="nextPhase()">
                    <span>${i18n.case?.next_phase || 'Next Phase'}</span> 
                    <svg viewBox="0 0 50 20" fill="none" stroke="currentColor">
                        <path d="M1 10H48M48 10L40 2M48 10L40 18" />
                    </svg>
                </button>
            `;
        }

        // 3. RENDER STORY CANVAS
        if (canvas) {
            const introLabel = i18n.case?.intro || 'CASE STUDY';
            const viewGithubLabel = i18n.case?.view_github || 'VIEW ON GITHUB';
            const viewRepoLabel = i18n.case?.view_repo || 'VIEW FULL REPOSITORY';

            if (project.sections) {
                canvas.innerHTML = `
                    <div class="story-container">
                        <div class="story-header-row">
                            <div class="story-intro">// ${introLabel} // 00${project.id || '1'}</div>
                            ${project.github ? `
                                <a href="${project.github}" target="_blank" rel="noopener noreferrer" class="github-btn">
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg>
                                    <span>${viewGithubLabel}</span>
                                </a>
                            ` : ''}
                        </div>
                        ${project.sections.map((section) => `
                            <div class="story-chapter">
                                <h2 class="story-title">${section.title}</h2>
                                <div class="story-chapter-body">
                                    ${section.paragraphs.map(para => `<p class="story-paragraph">${para}</p>`).join('')}
                                </div>
                                ${section.tech ? `
                                    ${renderTechGrid(section.tech)}
                                    ${project.github ? `
                                        <div class="story-actions">
                                            <a href="${project.github}" target="_blank" rel="noopener noreferrer" class="github-btn github-btn--large">
                                                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg>
                                                <span>${viewRepoLabel}</span>
                                            </a>
                                        </div>
                                    ` : ''}
                                ` : ''}
                            </div>
                        `).join('')}
                    </div>
                `;
            } else if (project.fullContent) {
                canvas.innerHTML = `
                    <div class="story-container">
                        <div class="story-header-row">
                            <div class="story-intro">// ${introLabel} // 00${project.id || '1'}</div>
                            ${project.github ? `
                                <a href="${project.github}" target="_blank" rel="noopener noreferrer" class="github-btn">
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg>
                                    <span>${viewGithubLabel}</span>
                                </a>
                            ` : ''}
                        </div>
                        <h2 class="story-title">${project.title || 'Project Depth'}</h2>
                        <div class="story-chapter-body">
                            ${project.fullContent.map(para => `<p class="story-paragraph">${para}</p>`).join('')}
                        </div>
                    </div>
                `;
            }
        }

        // Update active phase details
        updatePhaseContent(current);
    }

    function updatePhaseContent(index) {
        const project = getActiveProjectData();
        const data = project.storyline || [];
        if (!data.length || index < 0 || index >= data.length) return;

        const phaseData = data[index];
        const containerSelector = detailsEven ? "#details-even" : "#details-odd";
        const targetContainer = document.querySelector(containerSelector);

        if (targetContainer) {
            const phaseEl = targetContainer.querySelector('.text');
            const title1El = targetContainer.querySelector('.title-1');
            const title2El = targetContainer.querySelector('.title-2');
            const descEl = targetContainer.querySelector('.desc');

            if (phaseEl) phaseEl.textContent = phaseData.phase;
            if (title1El) title1El.textContent = phaseData.title;
            if (title2El) title2El.textContent = phaseData.title2 || '';
            if (descEl) descEl.textContent = phaseData.description;

            // Mini tech badges on narrative
            const techSummary = project.sections?.flatMap(s => s.tech || []).filter((v, i, a) => a.findIndex(t => t.name === v.name) === i) || [];
            if (techSummary.length > 0) {
                const existingTech = targetContainer.querySelector('.details-tech-mini');
                if (existingTech) existingTech.remove();

                let techHTML = `<div class="details-tech-mini">`;
                techSummary.slice(0, 5).forEach(t => {
                    techHTML += `<img src="../../assets/images/icons/${t.icon}.svg" alt="${t.name}" onerror="this.src='https://cdn.simpleicons.org/${t.icon}/38bdf8'">`;
                });
                techHTML += `</div>`;
                if (descEl) descEl.insertAdjacentHTML('afterend', techHTML);
            }
        }
    }

    window.switchPhase = function(index) {
        const project = getActiveProjectData();
        const data = project.storyline || [];
        if (!data.length || index === current) return;

        data.forEach((_, i) => document.getElementById(`card${i}`)?.classList.remove('active'));
        document.getElementById(`card${index}`)?.classList.add('active');

        const currentP = document.getElementById('current-phase');
        if (currentP) currentP.textContent = (index + 1).toString().padStart(2, '0');

        const progBar = document.getElementById('phase-progress');
        if (progBar) progBar.style.width = `${((index + 1) / data.length) * 100}%`;

        detailsEven = !detailsEven;
        const activeContainer = detailsEven ? "#details-even" : "#details-odd";
        const inactiveContainer = detailsEven ? "#details-odd" : "#details-even";

        updatePhaseContent(index);

        if (window.gsap) {
            gsap.timeline()
                .to(inactiveContainer, { opacity: 0, x: -25, duration: 0.35 })
                .fromTo(activeContainer, { opacity: 0, x: 25 }, { opacity: 1, x: 0, duration: 0.5 }, "-=0.15");
        } else {
            const activeEl = document.querySelector(activeContainer);
            const inactiveEl = document.querySelector(inactiveContainer);
            if (activeEl) activeEl.style.opacity = '1';
            if (inactiveEl) inactiveEl.style.opacity = '0';
        }

        current = index;
    };

    window.nextPhase = function() {
        const project = getActiveProjectData();
        const data = project.storyline || [];
        if (!data.length) return;
        switchPhase((current + 1) % data.length);
    };

    // Initial Render
    renderUI();
    const initialContainer = document.querySelector("#details-even");
    if (initialContainer) {
        if (window.gsap) {
            gsap.set("#details-even", { opacity: 1, x: 0 });
            gsap.set("#details-odd", { opacity: 0, x: 25 });
        } else {
            initialContainer.style.opacity = '1';
        }
    }

    // React to Language Changes in real time
    document.addEventListener('portfolioLanguageChange', () => {
        renderUI();
    });

    // Scroll Observer for narrative layer fade-out
    window.addEventListener('scroll', () => {
        const scrolled = window.scrollY > 200;
        document.body.classList.toggle('scrolled-past', scrolled);
    }, { passive: true });
}
