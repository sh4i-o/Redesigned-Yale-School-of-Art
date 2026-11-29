/* ==========================================================================
   Utility Pages Controller: Visit, Contact, Newsletter & Settings (utility.js)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    initUtilityStickyNavigation();
    initContactDirectorySearch();
    initNewsletterForm();
    initSettingsAutoSave();
});

/* --------------------------------------------------------------------------
   1. Sticky Jump Navigation, Scroll-Spy & Category Filters (Visit & Contact)
   -------------------------------------------------------------------------- */
function initUtilityStickyNavigation() {
    const navBar = document.querySelector('.utility-nav-bar');
    const jumpLinks = Array.from(document.querySelectorAll('.utility-jump-link'));
    const filterButtons = Array.from(document.querySelectorAll('.utility-filter-btn'));
    const sections = Array.from(document.querySelectorAll('.utility-section'));

    if (!navBar && !jumpLinks.length && !filterButtons.length) return;

    const topbar = document.querySelector('.topbar');
    function updateTopbarOffset() {
        if (!topbar || !navBar) return;
        const offset = Math.ceil(topbar.getBoundingClientRect().height) + 12;
        navBar.style.setProperty('--topbar-offset', `${offset}px`);
    }
    updateTopbarOffset();
    window.addEventListener('resize', updateTopbarOffset, { passive: true });

    jumpLinks.forEach((link) => {
        link.addEventListener('click', (event) => {
            const targetId = link.getAttribute('href');
            if (!targetId || !targetId.startsWith('#')) return;
            const targetSection = document.querySelector(targetId);
            if (!targetSection) return;

            event.preventDefault();
            if (targetSection.hidden) {
                const allBtn = filterButtons.find((b) => (b.dataset.filter || '').toLowerCase() === 'all' || b.textContent.trim().toLowerCase().startsWith('all'));
                if (allBtn) allBtn.click();
            }

            setActiveJumpLink(targetId.slice(1));
            const topOffset = (topbar ? topbar.offsetHeight : 140) + (navBar ? navBar.offsetHeight : 64) + 20;
            const targetY = targetSection.getBoundingClientRect().top + window.scrollY - topOffset;
            window.scrollTo({ top: Math.max(0, targetY), behavior: 'smooth' });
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

    /* Category Filter Pills (Visit & Contact - matches data-filter, data-category, section id, or label) */
    filterButtons.forEach((btn) => {
        btn.addEventListener('click', () => {
            const rawFilter = (btn.dataset.filter || btn.dataset.category || btn.textContent || 'all').trim().toLowerCase();
            const isAll = rawFilter === 'all' || rawFilter.startsWith('all ');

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

                const tokens = `${section.dataset.category || ''} ${section.dataset.categories || ''} ${section.dataset.filter || ''} ${section.id || ''}`
                    .toLowerCase()
                    .split(/[\s,_-]+/)
                    .filter(Boolean);

                const labelText = (section.querySelector('.section-label')?.textContent || '').toLowerCase();
                const matches = tokens.includes(rawFilter) || labelText.includes(rawFilter);
                section.hidden = !matches;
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

/* --------------------------------------------------------------------------
   2. Contact Directory Live Search & Minimalist Clear Button (contact.html)
   -------------------------------------------------------------------------- */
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

/* --------------------------------------------------------------------------
   3. Newsletter Subscription Form Validation & Feedback (newsletter.html)
   -------------------------------------------------------------------------- */
function initNewsletterForm() {
    const form = document.querySelector('.newsletter-form');
    if (!form) return;

    const feedback = form.querySelector('.newsletter-feedback') || document.getElementById('newsletter-feedback');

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

/* --------------------------------------------------------------------------
   4. Settings Auto-Save & Reset Defaults Controller (settings.html)
   -------------------------------------------------------------------------- */
function initSettingsAutoSave() {
    const panel = document.querySelector('.settings-panel');
    if (!panel) return;

    const PRIMARY_KEY = 'yale_art_settings';
    const SECONDARY_KEY = 'yaleArtPreferences';
    const statusEl = document.getElementById('settings-status');
    const resetBtn = document.getElementById('settings-reset-btn') || document.getElementById('reset-settings-btn');

    const defaults = {
        fontScale: 'default',
        theme: 'light',
        accent: 'blue',
        highContrast: false,
        underlineLinks: false,
        reduceMotion: false,
        language: 'en',
        showAnnouncement: true,
        showEventNotice: true
    };

    function getPrefs() {
        try {
            const rawA = JSON.parse(localStorage.getItem(PRIMARY_KEY) || '{}');
            const rawB = JSON.parse(localStorage.getItem(SECONDARY_KEY) || '{}');
            return Object.assign({}, defaults, rawB, rawA);
        } catch (err) {
            return Object.assign({}, defaults);
        }
    }

    function applyToDocument(prefs) {
        const root = document.documentElement;
        root.dataset.fontScale = prefs.fontScale || 'default';
        root.dataset.theme = prefs.theme || 'light';
        root.dataset.accent = prefs.accent || 'blue';
        root.dataset.highContrast = String(Boolean(prefs.highContrast));
        root.dataset.underlineLinks = String(Boolean(prefs.underlineLinks));
        root.dataset.reduceMotion = String(Boolean(prefs.reduceMotion));

        if (typeof window.applySitePreferences === 'function') {
            window.applySitePreferences(prefs);
        }
        if (typeof window.applySiteLanguage === 'function' && prefs.language) {
            window.applySiteLanguage(prefs.language);
        }
        window.dispatchEvent(new CustomEvent('yaleArtPreferencesChanged', { detail: prefs }));
    }

    function resolveGroupKey(group) {
        const raw = (group.dataset.setting || group.dataset.pref || group.dataset.key || group.id || '').toLowerCase();
        if (raw.includes('font') || raw.includes('size') || raw.includes('scale')) return 'fontScale';
        if (raw.includes('theme') || raw.includes('mode')) return 'theme';
        if (raw.includes('accent') || raw.includes('color')) return 'accent';

        /* Fallback: infer from button values */
        const vals = Array.from(group.querySelectorAll('.settings-seg-btn')).map((b) => (b.dataset.value || b.textContent).trim().toLowerCase());
        if (vals.includes('small') || vals.includes('large')) return 'fontScale';
        if (vals.includes('dark')) return 'theme';
        if (vals.includes('orange')) return 'accent';
        return null;
    }

    function resolveToggleKey(input) {
        const raw = (input.dataset.setting || input.dataset.pref || input.name || input.id || '').toLowerCase();
        if (raw.includes('contrast')) return 'highContrast';
        if (raw.includes('underline')) return 'underlineLinks';
        if (raw.includes('motion')) return 'reduceMotion';
        if (raw.includes('announcement')) return 'showAnnouncement';
        if (raw.includes('event')) return 'showEventNotice';
        return null;
    }

    function syncUIControls(prefs) {
        panel.querySelectorAll('.settings-segmented').forEach((group) => {
            const key = resolveGroupKey(group);
            if (!key) return;
            const currentVal = String(prefs[key]).toLowerCase();

            group.querySelectorAll('.settings-seg-btn').forEach((btn) => {
                const btnVal = (btn.dataset.value || btn.textContent).trim().toLowerCase();
                const isActive = btnVal === currentVal;
                btn.classList.toggle('active', isActive);
                btn.setAttribute('aria-pressed', String(isActive));
            });
        });

        panel.querySelectorAll('.settings-switch input[type="checkbox"]').forEach((input) => {
            const key = resolveToggleKey(input);
            if (key && key in prefs) {
                input.checked = Boolean(prefs[key]);
            }
        });

        const langSelect = panel.querySelector('select');
        if (langSelect && prefs.language) {
            langSelect.value = prefs.language;
        }
    }

    function commitPrefs(prefs, message) {
        try {
            const serialized = JSON.stringify(prefs);
            localStorage.setItem(PRIMARY_KEY, serialized);
            localStorage.setItem(SECONDARY_KEY, serialized);
        } catch (err) {
            /* Ignore restricted storage errors */
        }

        applyToDocument(prefs);

        if (statusEl) {
            statusEl.textContent = message || 'Saved automatically.';
            statusEl.classList.remove('is-dirty');
            statusEl.classList.add('is-saved');
            clearTimeout(statusEl._saveTimer);
            statusEl._saveTimer = setTimeout(() => {
                statusEl.classList.remove('is-saved');
                statusEl.textContent = 'All preferences save automatically to this browser.';
            }, 1800);
        }
    }

    const initialPrefs = getPrefs();
    syncUIControls(initialPrefs);
    applyToDocument(initialPrefs);

    panel.querySelectorAll('.settings-seg-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
            const group = btn.closest('.settings-segmented');
            if (!group) return;

            group.querySelectorAll('.settings-seg-btn').forEach((b) => {
                const active = b === btn;
                b.classList.toggle('active', active);
                b.setAttribute('aria-pressed', String(active));
            });

            const key = resolveGroupKey(group);
            const value = (btn.dataset.value || btn.textContent).trim().toLowerCase();
            if (key && value) {
                const prefs = getPrefs();
                prefs[key] = value;
                commitPrefs(prefs, 'Preference saved automatically.');
            }
        });
    });

    panel.querySelectorAll('.settings-switch input[type="checkbox"]').forEach((input) => {
        input.addEventListener('change', () => {
            const key = resolveToggleKey(input);
            if (!key) return;
            const prefs = getPrefs();
            prefs[key] = input.checked;
            commitPrefs(prefs, 'Preference saved automatically.');
        });
    });

    const langSelect = panel.querySelector('select');
    if (langSelect) {
        langSelect.addEventListener('change', () => {
            const prefs = getPrefs();
            prefs.language = langSelect.value;
            commitPrefs(prefs, 'Display language saved automatically.');
        });
    }

    if (resetBtn) {
        resetBtn.addEventListener('click', () => {
            const fresh = Object.assign({}, defaults);
            syncUIControls(fresh);
            commitPrefs(fresh, 'Preferences reset to defaults.');
        });
    }
}