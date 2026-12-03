// ==========================================================================
// Utility Pages Controller: Support, Visit, Contact, Newsletter & Settings
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {
    initUtilityStickyNavigation();
    initContactDirectorySearch();
    initNewsletterForm();
    initSettingsAutoSave();
});

// ==========================================================================
// Sticky Jump Navigation, Scroll-Spy & Category Filters (Visit & Contact)
// ==========================================================================

function initUtilityStickyNavigation() {
    const navBar = document.querySelector('.utility-nav-bar');
    const jumpLinks = Array.from(document.querySelectorAll('.utility-jump-link'));
    const filterButtons = Array.from(document.querySelectorAll('.utility-filter-btn'));
    const sections = Array.from(document.querySelectorAll('.utility-section'));

    if (!navBar && !jumpLinks.length && !filterButtons.length) return;

    const filterValue = (btn) =>
        (btn.dataset.utilityFilter || btn.dataset.filter || btn.dataset.category || btn.textContent || 'all').trim().toLowerCase();
    const isAllValue = (value) => value === 'all' || value.startsWith('all ');

    const topbar = document.querySelector('.topbar');
    function updateTopbarOffset() {
        if (!topbar || !navBar) return;
        const offset = Math.ceil(topbar.getBoundingClientRect().height) + 12;
        navBar.style.setProperty('--topbar-offset', `${offset}px`);
    }
    updateTopbarOffset();
    window.addEventListener('resize', updateTopbarOffset, { passive: true });

    function scrollToSection(section) {
        const topOffset = (topbar ? topbar.offsetHeight : 140) + (navBar ? navBar.offsetHeight : 64) + 24;
        const targetY = section.getBoundingClientRect().top + window.scrollY - topOffset;
        window.scrollTo({ top: Math.max(0, targetY), behavior: 'smooth' });
    }

    jumpLinks.forEach((link) => {
        link.addEventListener('click', (event) => {
            const targetId = link.getAttribute('href');
            if (!targetId || !targetId.startsWith('#')) return;
            const targetSection = document.querySelector(targetId);
            if (!targetSection) return;

            event.preventDefault();
            if (targetSection.hidden) {
                const allBtn = filterButtons.find((b) => isAllValue(filterValue(b)));
                if (allBtn) allBtn.click();
            }

            setActiveJumpLink(targetId.slice(1));
            scrollToSection(targetSection);
            history.replaceState(null, '', targetId);
        });
    });

    function setActiveJumpLink(sectionId) {
        jumpLinks.forEach((link) => {
            const matches = link.getAttribute('href') === `#${sectionId}`;
            link.classList.toggle('active', matches);
            if (matches) {
                link.setAttribute('aria-current', 'true');
            } else {
                link.removeAttribute('aria-current');
            }
        });
    }

    // Category Filter Pills
    filterButtons.forEach((btn) => {
        btn.addEventListener('click', () => {
            const rawFilter = filterValue(btn);
            const isAll = isAllValue(rawFilter);

            filterButtons.forEach((b) => {
                const isSelected = b === btn;
                b.classList.toggle('active', isSelected);
                b.setAttribute('aria-pressed', String(isSelected));
            });

            sections.forEach((section) => {
                if (isAll) {
                    section.hidden = false;
                    return;
                }

                const categories = `${section.dataset.categories || ''} ${section.dataset.category || ''}`
                    .toLowerCase()
                    .split(/[\s,]+/)
                    .filter(Boolean);
                section.hidden = !(section.id.toLowerCase() === rawFilter || categories.includes(rawFilter));
            });

            jumpLinks.forEach((link) => {
                const href = link.getAttribute('href');
                if (!href || !href.startsWith('#')) return;
                const target = document.querySelector(href);
                if (target) {
                    link.hidden = target.hidden;
                }
            });

            const contactSearch = document.querySelector('#contact-directory-search, .contact-search-wrap input');
            if (contactSearch && contactSearch.value.trim() !== '') {
                contactSearch.value = '';
                contactSearch.dispatchEvent(new Event('input', { bubbles: true }));
            }

            const firstVisible = sections.find((s) => !s.hidden);
            if (firstVisible && firstVisible.id) {
                setActiveJumpLink(firstVisible.id);
                scrollToSection(firstVisible);
            }
        });
    });

    if (sections.length && jumpLinks.length) {
        let ticking = false;
        function updateScrollSpy() {
            ticking = false;
            const threshold = (topbar ? topbar.offsetHeight : 140) + (navBar ? navBar.offsetHeight : 64) + 48;
            let currentId = '';

            for (const section of sections) {
                if (section.hidden) continue;
                const rect = section.getBoundingClientRect();
                if (rect.top <= threshold) {
                    currentId = section.id;
                }
            }

            if (!currentId) {
                const firstVisible = sections.find((s) => !s.hidden);
                if (firstVisible) currentId = firstVisible.id;
            }
            if (currentId) setActiveJumpLink(currentId);
        }

        window.addEventListener(
            'scroll',
            () => {
                if (!ticking) {
                    window.requestAnimationFrame(updateScrollSpy);
                    ticking = true;
                }
            },
            { passive: true }
        );
        updateScrollSpy();
    }
}

// ==========================================================================
// Contact Directory Live Search & Minimalist Clear Button (contact.html)
// ==========================================================================

function initContactDirectorySearch() {
    const searchInput = document.querySelector('#contact-directory-search, .contact-search-wrap input');
    if (!searchInput) return;

    const wrap = searchInput.closest('.contact-search-wrap') || searchInput.parentElement;
    const sections = Array.from(document.querySelectorAll('.utility-section'));
    const cards = Array.from(document.querySelectorAll('.utility-section .utility-info-card'));
    const emptyState = document.querySelector('.contact-empty-state');
    const filterButtons = Array.from(document.querySelectorAll('.utility-filter-btn'));

    let clearBtn = wrap ? wrap.querySelector('#contact-search-clear, .contact-search-clear') : null;
    if (wrap && !clearBtn) {
        clearBtn = document.createElement('button');
        clearBtn.type = 'button';
        clearBtn.id = 'contact-search-clear';
        clearBtn.className = 'contact-search-clear';
        clearBtn.setAttribute('aria-label', 'Clear directory search');
        clearBtn.innerHTML =
            '<svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">' +
            '<path d="M2.5 2.5L11.5 11.5M11.5 2.5L2.5 11.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>' +
            '</svg>';
        clearBtn.hidden = true;
        wrap.appendChild(clearBtn);
    }

    function runSearch() {
        const query = searchInput.value.trim().toLowerCase();
        if (clearBtn) {
            clearBtn.hidden = query.length === 0;
        }

        if (query.length > 0) {
            filterButtons.forEach((btn) => {
                const isAll = (btn.dataset.filter || '').toLowerCase() === 'all' || btn.textContent.trim().toLowerCase().startsWith('all');
                btn.classList.toggle('active', isAll);
                btn.setAttribute('aria-pressed', String(isAll));
            });
        }

        let visibleCards = 0;

        sections.forEach((section) => {
            const sectionCards = Array.from(section.querySelectorAll('.utility-info-card'));
            if (!sectionCards.length) {
                const sectionMatch = !query || section.textContent.toLowerCase().includes(query);
                section.hidden = !sectionMatch;
                return;
            }

            let sectionVisibleCount = 0;
            sectionCards.forEach((card) => {
                const haystack = `${card.textContent} ${section.textContent.slice(0, 120)}`.toLowerCase();
                const isMatch = !query || haystack.includes(query);
                card.hidden = !isMatch;
                if (isMatch) {
                    sectionVisibleCount += 1;
                    visibleCards += 1;
                }
            });

            section.hidden = sectionVisibleCount === 0;
        });

        if (emptyState) {
            emptyState.hidden = !(query.length > 0 && visibleCards === 0 && cards.length > 0);
        }
    }

    searchInput.addEventListener('input', runSearch);

    if (clearBtn) {
        clearBtn.addEventListener('click', () => {
            searchInput.value = '';
            runSearch();
            searchInput.focus();
        });
    }
}

// ==========================================================================
// Newsletter Subscription Form Validation & Feedback (newsletter.html)
// ==========================================================================

function initNewsletterForm() {
    const form = document.querySelector('.newsletter-form');
    if (!form) return;

    const feedback = form.querySelector('.newsletter-feedback') || document.getElementById('newsletter-feedback');
    const alumFields = initNewsletterAlumFields(form);

    form.addEventListener('submit', (event) => {
        event.preventDefault();

        const emailInput = form.querySelector('input[type="email"]');
        const emailValue = emailInput ? emailInput.value.trim() : '';
        const listChecks = Array.from(form.querySelectorAll('input[type="checkbox"][name="publications"], .newsletter-checkbox-card input[type="checkbox"]'));
        const consentCheck = form.querySelector('.newsletter-consent-check input[type="checkbox"]');

        if (!emailValue || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailValue)) {
            showFeedback('Please enter a valid email address to subscribe.', true);
            if (emailInput) emailInput.focus();
            return;
        }

        if (alumFields && alumFields.isAlum()) {
            const year = Number(alumFields.year.value);
            if (!/^\d{4}$/.test(alumFields.year.value) || year < 1869 || year > new Date().getFullYear()) {
                showFeedback('Please enter your four-digit graduation year.', true);
                alumFields.year.focus();
                return;
            }
            if (!alumFields.area.value) {
                showFeedback('Please select the area you graduated from.', true);
                alumFields.area.focus();
                return;
            }
        }

        if (listChecks.length > 0 && !listChecks.some((cb) => cb.checked)) {
            showFeedback('Please select at least one Yale School of Art publication.', true);
            listChecks[0].focus();
            return;
        }

        if (consentCheck && !consentCheck.checked) {
            showFeedback('Please confirm email marketing permission before subscribing.', true);
            consentCheck.focus();
            return;
        }

        showFeedback(`Thank you! ${emailValue} has been registered for Yale School of Art updates.`, false);
        form.reset();
    });

    function showFeedback(message, isError) {
        if (!feedback) return;
        feedback.textContent = message;
        feedback.classList.toggle('is-error', Boolean(isError));
        feedback.hidden = false;
    }
}

function initNewsletterAlumFields(form) {
    const radios = Array.from(form.querySelectorAll('input[name="isAlum"]'));
    const wrap = form.querySelector('#newsletter-alum-details');
    const year = form.querySelector('#newsletter-grad-year');
    const area = form.querySelector('#newsletter-grad-area');
    const hint = form.querySelector('#newsletter-alum-hint');
    if (!radios.length || !wrap || !year || !area) return null;

    const notAlumOption = Array.from(area.options).find((option) => option.value === 'Not an Alum');
    const isAlum = () => radios.some((radio) => radio.checked && radio.value === 'yes');

    function sync() {
        const alum = isAlum();
        wrap.classList.toggle('is-unavailable', !alum);
        year.disabled = !alum;
        area.disabled = !alum;
        if (hint) hint.hidden = alum;

        if (notAlumOption) notAlumOption.disabled = alum;
        if (alum) {
            if (area.value === 'Not an Alum') area.value = '';
        } else {
            year.value = '';
            area.value = 'Not an Alum';
        }
    }

    year.addEventListener('input', () => {
        year.value = year.value.replace(/\D/g, '').slice(0, 4);
    });
    radios.forEach((radio) => radio.addEventListener('change', sync));
    form.addEventListener('reset', () => setTimeout(sync, 0));
    sync();

    return { isAlum, year, area };
}

// ==========================================================================
// Settings Page Controller (settings.html)
// ==========================================================================

function initSettingsAutoSave() {
    const panel = document.querySelector('.settings-panel');
    if (!panel) return;

    const api = {
        get: window.getYaleSoAPreferences,
        save: window.saveYaleSoAPreferences,
        defaults: window.getYaleSoADefaultPreferences
    };
    if (typeof api.get !== 'function' || typeof api.save !== 'function') return;

    const statusEl = document.getElementById('settings-status');
    const resetBtn = document.getElementById('settings-reset-btn');
    const langSelect = document.getElementById('setting-language');
    const STATUS_MESSAGES = {
        en: {
            idle: 'All preferences save automatically to this browser.',
            saved: 'Preference saved automatically.',
            languageSaved: 'Display language saved automatically.',
            reset: 'Preferences reset to defaults.'
        },
        es: {
            idle: 'Todas las preferencias se guardan automáticamente en este navegador.',
            saved: 'Preferencia guardada automáticamente.',
            languageSaved: 'Idioma de visualización guardado automáticamente.',
            reset: 'Preferencias restablecidas a los valores predeterminados.'
        },
        fr: {
            idle: 'Toutes les préférences sont enregistrées automatiquement dans ce navigateur.',
            saved: 'Préférence enregistrée automatiquement.',
            languageSaved: "Langue d'affichage enregistrée automatiquement.",
            reset: 'Préférences réinitialisées aux valeurs par défaut.'
        },
        zh: {
            idle: '所有偏好设置都会自动保存到此浏览器。',
            saved: '偏好设置已自动保存。',
            languageSaved: '显示语言已自动保存。',
            reset: '偏好设置已重置为默认值。'
        }
    };
    const LANGUAGE_NAMES = {
        en: { en: 'English', es: 'Spanish', fr: 'French', zh: 'Chinese (Simplified)' },
        es: { en: 'Inglés', es: 'Español', fr: 'Francés', zh: 'Chino (simplificado)' },
        fr: { en: 'Anglais', es: 'Espagnol', fr: 'Français', zh: 'Chinois (simplifié)' },
        zh: { en: '英语', es: '西班牙语', fr: '法语', zh: '简体中文' }
    };

    function getStatusMessages() {
        return STATUS_MESSAGES[api.get().language] || STATUS_MESSAGES.en;
    }

    const SEGMENTS = [
        { attr: 'data-setting-font', key: 'fontScale' },
        { attr: 'data-setting-theme', key: 'theme' },
        { attr: 'data-setting-accent', key: 'accent' }
    ];

    const TOGGLES = {
        'setting-high-contrast': 'highContrast',
        'setting-reduce-motion': 'reduceMotion',
        'setting-underline-links': 'underlineLinks',
        'setting-announcements': 'announcements',
        'setting-events': 'events'
    };

    function syncControls(prefs) {
        SEGMENTS.forEach(({ attr, key }) => {
            panel.querySelectorAll(`[${attr}]`).forEach((btn) => {
                const active = btn.getAttribute(attr) === String(prefs[key]);
                btn.classList.toggle('active', active);
                btn.setAttribute('aria-pressed', String(active));
            });
        });

        Object.entries(TOGGLES).forEach(([id, key]) => {
            const input = document.getElementById(id);
            if (!input) return;
            input.checked = Boolean(prefs[key]);
            input.setAttribute('aria-checked', String(Boolean(prefs[key])));
        });

        if (langSelect) {
            const languageNames = LANGUAGE_NAMES[prefs.language] || LANGUAGE_NAMES.en;
            langSelect.querySelectorAll('option').forEach((option) => {
                if (languageNames[option.value]) {
                    option.textContent = languageNames[option.value];
                }
            });
            langSelect.value = prefs.language;
        }
    }

    function flashStatus(messageKey) {
        if (!statusEl) return;
        const messages = getStatusMessages();
        statusEl.textContent = messages[messageKey] || messages.saved;
        statusEl.classList.add('is-saved');
        clearTimeout(statusEl._saveTimer);
        statusEl._saveTimer = setTimeout(() => {
            statusEl.classList.remove('is-saved');
            statusEl.textContent = getStatusMessages().idle;
        }, 1800);
    }

    function commit(patch, messageKey) {
        syncControls(api.save(patch));
        flashStatus(messageKey || 'saved');
    }

    SEGMENTS.forEach(({ attr, key }) => {
        panel.querySelectorAll(`[${attr}]`).forEach((btn) => {
            btn.addEventListener('click', () => commit({ [key]: btn.getAttribute(attr) }));
        });
    });

    Object.entries(TOGGLES).forEach(([id, key]) => {
        const input = document.getElementById(id);
        if (!input) return;
        input.addEventListener('change', () => commit({ [key]: input.checked }));
    });

    if (langSelect) {
        langSelect.addEventListener('change', () => {
            commit({ language: langSelect.value, manualLanguage: true }, 'languageSaved');
        });
    }

    if (resetBtn) {
        resetBtn.addEventListener('click', () => {
            const fresh = typeof api.defaults === 'function' ? api.defaults() : {};
            commit(fresh, 'reset');
        });
    }

    window.addEventListener('yaleSoAPreferencesChanged', (event) => {
        const prefs = event.detail || api.get();
        syncControls(prefs);
        if (statusEl && !statusEl.classList.contains('is-saved')) {
            statusEl.textContent = (STATUS_MESSAGES[prefs.language] || STATUS_MESSAGES.en).idle;
        }
    });

    syncControls(api.get());
    if (statusEl) statusEl.textContent = getStatusMessages().idle;
}