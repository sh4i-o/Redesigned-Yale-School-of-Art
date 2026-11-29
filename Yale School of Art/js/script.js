// ==========================================================================
// Global Site Preferences, Whole-Site Translation & Real-Time Notice Bars
// ==========================================================================

const COUNTRY_TO_LANG = {
    // Spanish-speaking regions
    ES: 'es', MX: 'es', AR: 'es', CO: 'es', CL: 'es', PE: 'es', VE: 'es',
    EC: 'es', GT: 'es', CU: 'es', BO: 'es', DO: 'es', HN: 'es', PY: 'es',
    SV: 'es', NI: 'es', CR: 'es', PA: 'es', UY: 'es', PR: 'es',
    // French-speaking regions
    FR: 'fr', BE: 'fr', CH: 'fr', LU: 'fr', MC: 'fr', SN: 'fr', CI: 'fr',
    CM: 'fr', MG: 'fr', ML: 'fr', BF: 'fr', NE: 'fr', HT: 'fr',
    // Chinese-speaking regions
    CN: 'zh', TW: 'zh', HK: 'zh', MO: 'zh', SG: 'zh'
};

const SUPPORTED_LANGS = new Set(['en', 'es', 'fr', 'zh']);
const GOOGLE_LANG_MAP = { en: 'en', es: 'es', fr: 'fr', zh: 'zh-CN' };

// Default Snapshot of School Events & News (Automatically refreshed when calendar.html / news.html loads)
const DEFAULT_SOA_EVENTS = [
    { id: 'evt-2026-11-30', date: '2026-11-30', time: 'Morning', location: 'All Departments', category: 'Academic Calendar', title: 'Classes resume' },
    { id: 'evt-2026-12-01', date: '2026-12-01', time: 'Afternoon', location: '1156 Chapel St.', category: 'Events', title: 'All-School Town Hall' },
    { id: 'evt-2026-12-02', date: '2026-12-02', time: 'Workshop', location: '1156 Chapel St.', category: 'Events', title: 'Open Drawing' },
    { id: 'evt-2026-12-03', date: '2026-12-03', time: 'Evening Lecture', location: 'Yale School of Art', category: 'Events', title: 'Regina José Galindo' },
    { id: 'evt-2026-12-11', date: '2026-12-11', time: '5:00 PM', location: 'All Departments', category: 'Deadlines', title: 'Last day to withdraw from a course; Fall-term classes end; Reading period begins' },
    { id: 'evt-2026-12-15', date: '2026-12-15', time: 'All Day (Dec 15–22)', location: 'All Departments', category: 'Events', title: 'Critiques and examinations begin' },
    { id: 'evt-2026-12-22', date: '2026-12-22', time: 'End of Day', location: 'All School', category: 'Academic Calendar', title: 'Critiques and examinations end; Winter recess begins' },
    { id: 'evt-2027-01-10', date: '2027-01-10', time: '11:59 PM EST', location: 'Online Admissions Portal', category: 'Deadlines', title: 'Closing date for submission of applications for admission' },
    { id: 'evt-2027-01-18', date: '2027-01-18', time: 'All Day', location: 'All School', category: 'Academic Calendar', title: 'Martin Luther King, Jr. Day; classes do not meet; offices closed' },
    { id: 'evt-2027-01-19', date: '2027-01-19', time: 'Morning', location: 'All Departments', category: 'Academic Calendar', title: 'Spring-term classes begin' },
    { id: 'evt-2027-01-23', date: '2027-01-23', time: 'Gallery Hours (Jan 23 – Feb 2)', location: 'Green Hall Gallery, 1156 Chapel St.', category: 'Exhibitions', title: 'Spring 2027 Thesis Exhibition: Painting & Printmaking Group 1' },
    { id: 'evt-2027-01-29-b', date: '2027-01-29', time: 'Evening Reception', location: 'Green Hall Gallery, 1156 Chapel St.', category: 'Events', title: 'Public Reception: Painting & Printmaking Group 1 Thesis Exhibition' },
    { id: 'evt-2027-02-10', date: '2027-02-10', time: 'Gallery Hours (Feb 10–21)', location: 'Green Hall Gallery, 1156 Chapel St.', category: 'Exhibitions', title: 'Spring 2027 Thesis Exhibition: Painting & Printmaking Group 2' },
    { id: 'evt-2027-02-28', date: '2027-02-28', time: 'Gallery Hours (Feb 28 – Mar 11)', location: 'Green Hall Gallery, 1156 Chapel St.', category: 'Exhibitions', title: 'Spring 2027 Thesis Exhibition: Sculpture Group 1' },
    { id: 'evt-2027-03-04', date: '2027-03-04', time: 'Evening Lecture', location: 'Yale School of Art', category: 'Events', title: 'Jessica Dickinson' },
    { id: 'evt-2027-04-05', date: '2027-04-05', time: 'Gallery Hours (Apr 5–16)', location: 'Green Hall Gallery, 1156 Chapel St.', category: 'Exhibitions', title: 'Spring 2027 Thesis Exhibition: Graphic Design' },
    { id: 'evt-2027-04-10', date: '2027-04-10', time: 'All Day (Apr 10–11)', location: '1156 Chapel St., 353 Crown St. & 36 Edgewood Ave', category: 'Events', title: 'Spring 2027 Open Studios (Day 1)' },
    { id: 'evt-2027-05-10', date: '2027-05-10', time: 'Gallery Hours (May 10–25)', location: 'Green Hall Gallery, 1156 Chapel St.', category: 'Exhibitions', title: 'Spring 2027 Thesis Exhibition: Photography' },
    { id: 'evt-2027-05-24', date: '2027-05-24', time: 'Morning', location: 'Yale University Old Campus & Chapel St.', category: 'Academic Calendar', title: 'University Commencement' }
];

const DEFAULT_SOA_NEWS = [
    {
        id: 'news-sculpture-adjunct-job',
        date: '2026-11-11',
        displayDate: 'Nov. 11, 2026',
        title: 'Yale School of Art Seeks Associate Adjunct Professor in Sculpture'
    },
    {
        id: 'news-devotional-alchemy',
        date: '2026-11-04',
        displayDate: 'Nov. 04, 2026',
        title: '"Devotional Alchemy" open at 63 Audubon through November 19'
    },
    {
        id: 'news-alumni-tours-oct-2026',
        date: '2026-10-31',
        displayDate: 'Oct. 31, 2026',
        title: 'Alums gather in New York and Philadelphia for exhibition tours'
    }
];

function getTodayIsoLocal() {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, '0');
    const d = String(now.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
}

function formatShortNoticeDate(isoStr) {
    const [y, m, d] = isoStr.split('-').map(Number);
    const months = ['Jan.', 'Feb.', 'Mar.', 'Apr.', 'May', 'Jun.', 'Jul.', 'Aug.', 'Sep.', 'Oct.', 'Nov.', 'Dec.'];
    return `${months[m - 1]} ${String(d).padStart(2, '0')}, ${y}`;
}

function getLiveCalendarEvents() {
    if (typeof SCHOOL_EVENTS !== 'undefined' && Array.isArray(SCHOOL_EVENTS)) {
        return SCHOOL_EVENTS;
    }
    try {
        const cached = JSON.parse(localStorage.getItem('yale_soa_calendar_events') || 'null');
        if (Array.isArray(cached) && cached.length) return cached;
    } catch (_) {
        // Fallback to default snapshot
    }
    return DEFAULT_SOA_EVENTS;
}

function getLiveNewsItems() {
    if (typeof SCHOOL_NEWS !== 'undefined' && Array.isArray(SCHOOL_NEWS)) {
        return SCHOOL_NEWS;
    }
    try {
        const cached = JSON.parse(localStorage.getItem('yale_soa_news_items') || 'null');
        if (Array.isArray(cached) && cached.length) return cached;
    } catch (_) {
        // Fallback to default snapshot
    }
    return DEFAULT_SOA_NEWS;
}

function applyGlobalNotificationBars(prefs) {
    const header = document.querySelector('.topbar');
    if (!header) return;

    document.getElementById('global-announcement-bar')?.remove();
    document.getElementById('global-events-bar')?.remove();

    const todayIso = getTodayIsoLocal();

    // 1. Real-Time Latest Announcement from News
    if (prefs.announcements) {
        const newsList = getLiveNewsItems()
            .filter((item) => item.date <= todayIso)
            .sort((a, b) => b.date.localeCompare(a.date));
        const latestStory = newsList[0] || getLiveNewsItems()[0];

        if (latestStory) {
            const bar = document.createElement('div');
            bar.id = 'global-announcement-bar';
            bar.className = 'global-notice-bar';
            bar.setAttribute('role', 'region');
            bar.setAttribute('aria-label', 'Latest school announcement');
            bar.innerHTML = `
                <span><strong>Announcement (${escapeHtml(latestStory.displayDate || formatShortNoticeDate(latestStory.date))}):</strong> ${escapeHtml(latestStory.title)}</span>
                <a href="../html/news.html?story=${encodeURIComponent(latestStory.id)}">Read story →</a>
            `;
            header.prepend(bar);
        }
    }

    // 2. Real-Time Next Upcoming Event from Calendar
    if (prefs.events) {
        const upcomingEvents = getLiveCalendarEvents()
            .filter((evt) => evt.date >= todayIso)
            .sort((a, b) => a.date.localeCompare(b.date));

        const nextEvent = upcomingEvents[0];
        const eventBar = document.createElement('div');
        eventBar.id = 'global-events-bar';
        eventBar.className = 'global-notice-bar is-event';
        eventBar.setAttribute('role', 'region');
        eventBar.setAttribute('aria-label', 'Next upcoming calendar event');

        if (nextEvent) {
            const isToday = nextEvent.date === todayIso;
            const dateBadge = isToday ? 'Today' : formatShortNoticeDate(nextEvent.date);
            const metaText = [nextEvent.time, nextEvent.location].filter(Boolean).join(' · ');

            eventBar.innerHTML = `
                <span><strong>Upcoming Event (${escapeHtml(dateBadge)}):</strong> ${escapeHtml(nextEvent.title)}${metaText ? ` — ${escapeHtml(metaText)}` : ''}</span>
                <a href="../html/calendar.html?date=${encodeURIComponent(nextEvent.date)}">View on calendar →</a>
            `;
        } else {
            eventBar.innerHTML = `
                <span><strong>Calendar:</strong> No remaining scheduled events for this term.</span>
                <a href="../html/calendar.html">Open full calendar →</a>
            `;
        }

        header.append(eventBar);
    }
}

// ==========================================================================
// Whole-Site Automatic Translation Engine (Google Translate + VPN Geolocation)
// ==========================================================================

let targetSiteLang = 'en';
let translateScriptRequested = false;

function setGoogTransCookie(googleCode) {
    const val = googleCode === 'en' ? '' : `/en/${googleCode}`;
    const host = window.location.hostname;

    if (!val) {
        document.cookie = 'googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
        if (host) {
            document.cookie = `googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; domain=${host};`;
            document.cookie = `googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; domain=.${host};`;
        }
    } else {
        document.cookie = `googtrans=${val}; path=/;`;
        if (host) {
            document.cookie = `googtrans=${val}; path=/; domain=${host};`;
        }
    }
}

function triggerGoogleTranslateCombo(googleCode, attempts = 0) {
    const combo = document.querySelector('.goog-te-combo');
    if (combo) {
        if (combo.value !== googleCode) {
            combo.value = googleCode;
            combo.dispatchEvent(new Event('change'));
        }
        return;
    }
    if (attempts < 25) {
        setTimeout(() => triggerGoogleTranslateCombo(googleCode, attempts + 1), 200);
    }
}

window.googleTranslateElementInit = function googleTranslateElementInit() {
    if (!window.google || !window.google.translate) return;
    new window.google.translate.TranslateElement(
        {
            pageLanguage: 'en',
            includedLanguages: 'en,es,fr,zh-CN',
            autoDisplay: false
        },
        'google_translate_element'
    );
    const googleCode = GOOGLE_LANG_MAP[targetSiteLang] || 'en';
    triggerGoogleTranslateCombo(googleCode);
};

function ensureGoogleTranslateLoaded() {
    if (translateScriptRequested) return;
    translateScriptRequested = true;

    const mount = () => {
        if (!document.body) return;
        if (!document.getElementById('google_translate_element')) {
            const container = document.createElement('div');
            container.id = 'google_translate_element';
            container.style.display = 'none';
            container.setAttribute('aria-hidden', 'true');
            document.body.appendChild(container);
        }
        const script = document.createElement('script');
        script.src = 'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
        script.async = true;
        document.head.appendChild(script);
    };

    if (document.body) {
        mount();
    } else {
        document.addEventListener('DOMContentLoaded', mount, { once: true });
    }
}

function applyWholeSiteLanguage(lang) {
    const normalized = SUPPORTED_LANGS.has(lang) ? lang : 'en';
    const googleCode = GOOGLE_LANG_MAP[normalized] || 'en';
    const previousLang = targetSiteLang;
    targetSiteLang = normalized;

    document.documentElement.lang = normalized;
    setGoogTransCookie(googleCode);

    if (normalized === 'en') {
        // Restore original English cleanly if user switched back from another language
        if (previousLang !== 'en' || document.documentElement.classList.contains('translated-ltr')) {
            const combo = document.querySelector('.goog-te-combo');
            if (combo) {
                combo.value = 'en';
                combo.dispatchEvent(new Event('change'));
            }
            setTimeout(() => {
                if (document.documentElement.classList.contains('translated-ltr')) {
                    window.location.reload();
                }
            }, 250);
        }
        return;
    }

    ensureGoogleTranslateLoaded();
    triggerGoogleTranslateCombo(googleCode);
}

async function detectLocationLanguageForVPN() {
    try {
        const raw = localStorage.getItem('yale_soa_preferences');
        const saved = raw ? JSON.parse(raw) : {};
        // Respect explicit manual language selection if already saved
        if (saved.manualLanguage) return;

        let countryCode = '';
        try {
            const res = await fetch('https://ipapi.co/json/', { cache: 'no-store' });
            if (res.ok) {
                const data = await res.json();
                countryCode = (data.country_code || '').toUpperCase();
            }
        } catch (_) {
            // Fallback geolocation endpoint
        }

        if (!countryCode) {
            const res2 = await fetch('https://ipwho.is/', { cache: 'no-store' });
            if (res2.ok) {
                const data2 = await res2.json();
                countryCode = (data2.country_code || '').toUpperCase();
            }
        }

        const detectedLang = COUNTRY_TO_LANG[countryCode] || 'en';
        const lastDetectedCountry = sessionStorage.getItem('yale_soa_vpn_country');

        // Apply automatically when visiting or when switching VPN country
        if (countryCode && countryCode !== lastDetectedCountry) {
            sessionStorage.setItem('yale_soa_vpn_country', countryCode);
            const updatedPrefs = {
                fontScale: 'normal',
                highContrast: false,
                reduceMotion: false,
                underlineLinks: false,
                theme: 'light',
                accent: 'blue',
                announcements: true,
                events: false,
                ...saved,
                language: detectedLang
            };
            localStorage.setItem('yale_soa_preferences', JSON.stringify(updatedPrefs));
            window.syncYaleSoAPreferences();

            const langSelect = document.getElementById('setting-language');
            if (langSelect) {
                langSelect.value = detectedLang;
            }
        }
    } catch (_) {
        // Offline or blocked geolocation: keep current language
    }
}

window.syncYaleSoAPreferences = function syncYaleSoAPreferences() {
    try {
        const raw = localStorage.getItem('yale_soa_preferences');
        const prefs = raw ? JSON.parse(raw) : { announcements: true };
        const root = document.documentElement;

        // Font Scale
        if (prefs.fontScale && prefs.fontScale !== 'normal') {
            root.dataset.fontScale = prefs.fontScale;
        } else {
            delete root.dataset.fontScale;
        }

        // Theme & Accent
        if (prefs.theme === 'dark') {
            root.dataset.theme = 'dark';
        } else {
            delete root.dataset.theme;
        }

        if (prefs.accent === 'orange') {
            root.dataset.accent = 'orange';
        } else {
            delete root.dataset.accent;
        }

        // Accessibility Toggles
        root.dataset.highContrast = String(Boolean(prefs.highContrast));
        root.dataset.underlineLinks = String(Boolean(prefs.underlineLinks));
        root.dataset.reduceMotion = String(Boolean(prefs.reduceMotion));

        // Whole-Site Language & Real-Time Notification Bars
        applyWholeSiteLanguage(prefs.language || 'en');
        applyGlobalNotificationBars(prefs);
    } catch (_) {
        // Ignore storage restrictions
    }
};

function escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str == null ? '' : String(str);
    return div.innerHTML;
}

window.syncYaleSoAPreferences();
detectLocationLanguageForVPN();

// ==========================================================================
// 1. DOM References & Site Index
// ==========================================================================

// Search Drawer Elements
const searchToggle = document.getElementById('search-toggle');
const searchDrawer = document.getElementById('search-drawer');
const searchClose = document.getElementById('search-close');
const searchInput = document.getElementById('site-search-input');
const searchResults = document.getElementById('search-results');
const searchClear = document.getElementById('search-clear');
const searchDivider = document.getElementById('search-divider');

// Mobile Navigation Elements
const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
const mobileSearchToggle = document.getElementById('mobile-search-toggle');
const mobileDrawer = document.getElementById('mobile-drawer');
const mobileAccordions = document.querySelectorAll('.mobile-accordion');

// Desktop & Footer Interactive Menus
const dropdownItems = document.querySelectorAll('.has-dropdown');
const footerAccordions = document.querySelectorAll('.footer-accordion');

// Gallery Elements
const slides = document.querySelectorAll('.gallery-slide');
const captions = document.querySelectorAll('.gallery-caption');
const galleryMeta = document.querySelector('.gallery-meta');
const galleryCounter = document.querySelector('.gallery-meta .meta-counter');
const prevBtn = document.querySelector('.gallery-button[aria-label="Previous photo"]');
const nextBtn = document.querySelector('.gallery-button[aria-label="Next photo"]');

// Footer Copyright Year
const copyrightYear = document.getElementById('copyright-year');

// Searchable Site Directory
const siteIndex = [
    { title: 'School Overview', category: 'About', url: '../html/index.html', keywords: 'about chapel street new haven 1869' },
    { title: 'Mission Statement', category: 'About', url: '../html/about-mission.html', keywords: 'mission purpose values' },
    { title: 'History', category: 'About', url: '../html/about-history.html', keywords: 'history 1869 founding' },
    { title: 'MFA Admissions & Apply', category: 'Apply', url: '../html/apply.html', keywords: 'tuition financial aid portfolio deadline' },
    { title: 'Academic Calendar & Exhibitions', category: 'Calendar', url: '../html/calendar.html', keywords: 'events lectures gallery shows' },
    { title: 'Programs Overview', category: 'Programs', url: '../html/programs.html', keywords: 'mfa degrees overview' },
    { title: 'Graphic Design MFA', category: 'Programs', url: '../html/programs-gd.html', keywords: 'mfa degrees graphic design' },
    { title: 'Painting & Printmaking MFA', category: 'Programs', url: '../html/programs-pp.html', keywords: 'mfa degrees painting printing printmaking' },
    { title: 'Photography MFA', category: 'Programs', url: '../html/programs-photography.html', keywords: 'mfa degrees photography' },
    { title: 'Sculpture MFA', category: 'Programs', url: '../html/programs-sculpture.html', keywords: 'mfa degrees sculpture' },
    { title: 'Undergraduate & Summer Programs', category: 'Programs', url: '../html/programs-usp.html', keywords: 'undergraduate summer courses norfolk' },
    { title: 'News', category: 'News', url: '../html/news.html', keywords: 'announcements press updates' },
    { title: 'Resources', category: 'Resources', url: '../html/resources.html', keywords: 'student handbook policies library' },
    { title: 'Facilities', category: 'Facilities', url: '../html/facilities.html', keywords: 'studios workshops labs green hall' },
    { title: 'Faculty Directory', category: 'Faculty', url: '../html/faculty.html', keywords: 'professors lecturers critics' },
    { title: 'Support the School', category: 'Support', url: '../html/support.html', keywords: 'donate alumni fellowships' },
    { title: 'Visit & Campus Tours', category: 'Visit', url: '../html/visit.html', keywords: 'map directions hours' },
    { title: 'Contact', category: 'Contact', url: '../html/contact.html', keywords: 'phone email address office' },
    { title: 'Newsletter', category: 'Newsletter', url: '../html/newsletter.html', keywords: 'subscribe updates email' },
    { title: 'Settings', category: 'Settings', url: '../html/settings.html', keywords: 'theme preferences accessibility' }
];

// ==========================================================================
// 2. Search Drawer
// ==========================================================================

function resetSearchState() {
    searchInput.value = '';
    searchResults.innerHTML = '';
    searchClear.hidden = true;
    searchDivider.hidden = true;
}

function toggleSearch(forceClose = false) {
    if (!searchDrawer || !searchToggle) return;

    const isOpen = searchDrawer.classList.contains('open');
    const shouldOpen = forceClose ? false : !isOpen;

    if (shouldOpen && mobileDrawer?.classList.contains('open')) {
        toggleMobileMenu(true);
    }

    searchDrawer.classList.toggle('open', shouldOpen);
    searchDrawer.setAttribute('aria-hidden', String(!shouldOpen));
    searchDrawer.inert = !shouldOpen;

    searchToggle.classList.toggle('active', shouldOpen);
    searchToggle.setAttribute('aria-expanded', String(shouldOpen));

    mobileSearchToggle?.classList.toggle('active', shouldOpen);
    mobileSearchToggle?.setAttribute('aria-expanded', String(shouldOpen));

    if (shouldOpen) {
        requestAnimationFrame(() => searchInput.focus());
    } else {
        resetSearchState();
    }
}

if (searchDrawer && searchToggle && searchClose && searchInput) {
    searchDrawer.inert = true;

    searchToggle.addEventListener('click', () => toggleSearch());
    searchClose.addEventListener('click', () => toggleSearch(true));

    searchInput.addEventListener('input', (e) => {
        const rawValue = e.target.value;
        const hasText = rawValue.length > 0;
        searchClear.hidden = !hasText;
        searchDivider.hidden = !hasText;

        const query = rawValue.trim().toLowerCase();
        if (!query) {
            searchResults.innerHTML = '';
            return;
        }

        const matches = siteIndex.filter(item =>
            item.title.toLowerCase().includes(query) ||
            item.category.toLowerCase().includes(query) ||
            item.keywords.toLowerCase().includes(query)
        );

        searchResults.innerHTML = matches.length
            ? matches.map(m => `<li><a href="${m.url}"><strong>${m.title}</strong><span>${m.category} →</span></a></li>`).join('')
            : `<li class="search-empty">No results found for "${escapeHtml(rawValue)}"</li>`;
    });

    searchClear.addEventListener('click', () => {
        resetSearchState();
        searchInput.focus();
    });
}

// ==========================================================================
// 3. Mobile Navigation Drawer
// ==========================================================================

function toggleMobileMenu(forceClose = false) {
    if (!mobileDrawer || !mobileMenuToggle) return;

    const isOpen = mobileDrawer.classList.contains('open');
    const shouldOpen = forceClose ? false : !isOpen;

    if (shouldOpen && searchDrawer?.classList.contains('open')) {
        toggleSearch(true);
    }

    mobileDrawer.classList.toggle('open', shouldOpen);
    mobileDrawer.setAttribute('aria-hidden', String(!shouldOpen));
    mobileDrawer.inert = !shouldOpen;

    mobileMenuToggle.classList.toggle('active', shouldOpen);
    mobileMenuToggle.setAttribute('aria-expanded', String(shouldOpen));
    document.body.style.overflow = shouldOpen ? 'hidden' : '';
}

if (mobileDrawer && mobileMenuToggle) {
    mobileDrawer.inert = true;

    mobileMenuToggle.addEventListener('click', () => toggleMobileMenu());

    mobileSearchToggle?.addEventListener('click', () => {
        if (mobileDrawer.classList.contains('open')) {
            toggleMobileMenu(true);
        }
        toggleSearch();
    });

    mobileAccordions.forEach(acc => {
        const btn = acc.querySelector('.mobile-accordion-btn');
        btn?.addEventListener('click', () => {
            const willOpen = !acc.classList.contains('open');
            mobileAccordions.forEach(other => {
                other.classList.remove('open');
                other.querySelector('.mobile-accordion-btn')?.setAttribute('aria-expanded', 'false');
            });
            acc.classList.toggle('open', willOpen);
            btn.setAttribute('aria-expanded', String(willOpen));
        });
    });

    window.addEventListener('resize', () => {
        if (window.innerWidth > 1120 && mobileDrawer.classList.contains('open')) {
            toggleMobileMenu(true);
        }
    });
}

// ==========================================================================
// 4. Desktop Dropdowns & Footer Accordions
// ==========================================================================

dropdownItems.forEach(item => {
    const trigger = item.querySelector('.primary-link');

    item.addEventListener('mouseenter', () => {
        if (searchDrawer?.classList.contains('open')) {
            toggleSearch(true);
        }
    });

    trigger?.addEventListener('click', (e) => {
        if (window.matchMedia('(hover: none)').matches && !item.classList.contains('open')) {
            e.preventDefault();
            dropdownItems.forEach(d => d.classList.remove('open'));
            item.classList.add('open');
            trigger.setAttribute('aria-expanded', 'true');
        }
    });
});

footerAccordions.forEach(accordion => {
    const trigger = accordion.querySelector('.footer-accordion-trigger');

    trigger?.addEventListener('click', (e) => {
        if (window.matchMedia('(hover: none)').matches && !accordion.classList.contains('open')) {
            e.preventDefault();
            footerAccordions.forEach(a => a.classList.remove('open'));
            accordion.classList.add('open');
            trigger.setAttribute('aria-expanded', 'true');
        }
    });
});

// ==========================================================================
// 5. Global Event Listeners & Utilities
// ==========================================================================

document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;

    if (searchDrawer?.classList.contains('open')) {
        toggleSearch(true);
    }
    if (mobileDrawer?.classList.contains('open')) {
        toggleMobileMenu(true);
    }
});

document.addEventListener('click', (e) => {
    if (!e.target.closest('.has-dropdown')) {
        dropdownItems.forEach(item => {
            item.classList.remove('open');
            item.querySelector('.primary-link')?.setAttribute('aria-expanded', 'false');
        });
    }

    if (!e.target.closest('.footer-accordion')) {
        footerAccordions.forEach(acc => {
            acc.classList.remove('open');
            acc.querySelector('.footer-accordion-trigger')?.setAttribute('aria-expanded', 'false');
        });
    }
});

if (copyrightYear) {
    copyrightYear.textContent = new Date().getFullYear();
}