// ==========================================================================
// Global Site Preferences, Whole-Site Translation & Real-Time Notice Bars
// ==========================================================================

const COUNTRY_TO_LANG = {
    // Spanish-Speaking Regions
    ES: 'es', MX: 'es', AR: 'es', CO: 'es', CL: 'es', PE: 'es', VE: 'es',
    EC: 'es', GT: 'es', CU: 'es', BO: 'es', DO: 'es', HN: 'es', PY: 'es',
    SV: 'es', NI: 'es', CR: 'es', PA: 'es', UY: 'es', PR: 'es',
    // French-Speaking Regions
    FR: 'fr', BE: 'fr', CH: 'fr', LU: 'fr', MC: 'fr', SN: 'fr', CI: 'fr',
    CM: 'fr', MG: 'fr', ML: 'fr', BF: 'fr', NE: 'fr', HT: 'fr',
    // Chinese-Speaking Regions
    CN: 'zh', TW: 'zh', HK: 'zh', MO: 'zh', SG: 'zh'
};

function scrollToFilteredResults(target, stickySelectors = []) {
    if (!target) return;

    const stickyElements = [
        document.querySelector('.topbar'),
        ...stickySelectors.map((selector) => document.querySelector(selector))
    ].filter(Boolean);

    window.requestAnimationFrame(() => {
        let topOffset = 16;

        stickyElements.forEach((element) => {
            const styles = getComputedStyle(element);
            if (!['sticky', 'fixed'].includes(styles.position)) return;

            const rect = element.getBoundingClientRect();
            const stickyTop = Number.parseFloat(styles.top);
            const elementTop = Number.isFinite(stickyTop) ? stickyTop : topOffset;
            topOffset = Math.max(topOffset, elementTop + rect.height);
        });

        topOffset += 24;
        const targetTop = target.getBoundingClientRect().top + window.scrollY - topOffset;
        window.scrollTo({ top: Math.max(0, targetTop), behavior: 'smooth' });
    });
}

const SUPPORTED_LANGS = new Set(['en', 'es', 'fr', 'zh']);
const GOOGLE_LANG_MAP = { en: 'en', es: 'es', fr: 'fr', zh: 'zh-CN' };

// ==========================================================================
// Unified Preference Store
// ==========================================================================

const PREFS_KEY = 'yale_soa_preferences';
const LEGACY_PREFS_KEYS = ['yale_art_settings', 'yaleArtPreferences'];

const DEFAULT_PREFS = {
    fontScale: 'normal',
    theme: 'light',
    accent: 'blue',
    highContrast: false,
    underlineLinks: false,
    reduceMotion: false,
    announcements: true,
    events: false,
    language: 'en',
    manualLanguage: false
};

function safeParse(raw) {
    try {
        const value = JSON.parse(raw || 'null');
        return value && typeof value === 'object' ? value : null;
    } catch (_) {
        return null;
    }
}

function normalizePrefs(raw) {
    const p = Object.assign({}, DEFAULT_PREFS, raw || {});

    if (raw && 'showAnnouncement' in raw && !('announcements' in raw)) p.announcements = Boolean(raw.showAnnouncement);
    if (raw && 'showEventNotice' in raw && !('events' in raw)) p.events = Boolean(raw.showEventNotice);
    delete p.showAnnouncement;
    delete p.showEventNotice;

    if (p.fontScale === 'default') p.fontScale = 'normal';
    if (!['small', 'normal', 'large'].includes(p.fontScale)) p.fontScale = 'normal';
    p.theme = p.theme === 'dark' ? 'dark' : 'light';
    p.accent = p.accent === 'orange' ? 'orange' : 'blue';
    if (!SUPPORTED_LANGS.has(p.language)) p.language = 'en';
    ['highContrast', 'underlineLinks', 'reduceMotion', 'announcements', 'events', 'manualLanguage']
        .forEach((k) => { p[k] = Boolean(p[k]); });
    return p;
}

function readPrefs() {
    try {
        let stored = safeParse(localStorage.getItem(PREFS_KEY));
        if (!stored) {
            for (const key of LEGACY_PREFS_KEYS) {
                const legacy = safeParse(localStorage.getItem(key));
                if (legacy) { stored = legacy; break; }
            }
        }
        return normalizePrefs(stored);
    } catch (_) {
        return normalizePrefs(null);
    }
}

function writePrefs(prefs) {
    try {
        localStorage.setItem(PREFS_KEY, JSON.stringify(prefs));
    } catch (_) {
    }
}

window.getYaleSoAPreferences = readPrefs;
window.getYaleSoADefaultPreferences = () => Object.assign({}, DEFAULT_PREFS);
window.saveYaleSoAPreferences = function saveYaleSoAPreferences(patch) {
    const next = normalizePrefs(Object.assign({}, readPrefs(), patch || {}));
    writePrefs(next);
    window.syncYaleSoAPreferences();
    return next;
};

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

// ==========================================================================
// New Haven (Eastern Time) Clock
// ==========================================================================

const NEW_HAVEN_TIME_ZONE = 'America/New_York';

function getNewHavenNow(date = new Date()) {
    const parts = new Intl.DateTimeFormat('en-US', {
        timeZone: NEW_HAVEN_TIME_ZONE,
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        weekday: 'short',
        hour: '2-digit',
        minute: '2-digit',
        hourCycle: 'h23'
    }).formatToParts(date);

    const map = Object.fromEntries(parts.map((p) => [p.type, p.value]));
    const weekdayIndex = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
    const hour = Number(map.hour) % 24;
    const minute = Number(map.minute);

    const formattedClock = new Intl.DateTimeFormat('en-US', {
        timeZone: NEW_HAVEN_TIME_ZONE,
        weekday: 'short',
        hour: 'numeric',
        minute: '2-digit',
        hour12: true
    }).format(date);

    return {
        year: Number(map.year),
        monthIndex: Number(map.month) - 1,
        date: Number(map.day),
        day: weekdayIndex[map.weekday] ?? 0,
        minutesSinceMidnight: hour * 60 + minute,
        iso: `${map.year}-${map.month}-${map.day}`,
        formattedClock
    };
}

function formatEventTimeET(time) {
    const text = String(time ?? '').trim();
    if (!/^\d{1,2}(:\d{2})?\s*(am|pm)\b/i.test(text)) return text;
    return `${text.replace(/\s*\b(EST|EDT|ET)\b\.?/i, '')} ET`;
}

const NOTICE_MONTH_NAMES = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

function formatFullNoticeDate(isoStr) {
    const [y, m, d] = String(isoStr).split('-').map(Number);
    return `${NOTICE_MONTH_NAMES[m - 1]} ${String(d).padStart(2, '0')}, ${y}`;
}

function getTodayIsoLocal() {
    return getNewHavenNow().iso;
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
    }
    return DEFAULT_SOA_NEWS;
}

function applyGlobalNotificationBars(prefs) {
    const header = document.querySelector('.topbar');
    if (!header) return;

    document.getElementById('global-announcement-bar')?.remove();
    document.getElementById('global-events-bar')?.remove();

    const todayIso = getTodayIsoLocal();

    // Real-Time Latest Announcement from News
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
                <span><strong>Announcement (${escapeHtml(formatFullNoticeDate(latestStory.date))}):</strong> ${escapeHtml(latestStory.title)}</span>
                <a href="../html/news.html?story=${encodeURIComponent(latestStory.id)}">Read story →</a>
            `;
            header.prepend(bar);
        }
    }

    // Real-Time Next Upcoming Event from Calendar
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
            const metaText = [formatEventTimeET(nextEvent.time), nextEvent.location].filter(Boolean).join(' · ');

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
let translateComboRetryTimer = null;
let englishResetTimer = null;
const LANGUAGE_SCROLL_STORAGE_KEY = 'yale_soa_language_scroll';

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

function triggerGoogleTranslateCombo(googleCode) {
    if (translateComboRetryTimer) {
        clearTimeout(translateComboRetryTimer);
        translateComboRetryTimer = null;
    }

    let attempts = 0;
    const attempt = () => {
        if (GOOGLE_LANG_MAP[targetSiteLang] !== googleCode) return;

        const combo = document.querySelector('.goog-te-combo');
        if (combo) {
            if (combo.value !== googleCode) {
                combo.value = googleCode;
                combo.dispatchEvent(new Event('change'));
            }
            return;
        }

        if (attempts < 25) {
            attempts += 1;
            translateComboRetryTimer = setTimeout(attempt, 200);
        }
    };

    attempt();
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

    if (englishResetTimer) {
        clearTimeout(englishResetTimer);
        englishResetTimer = null;
    }
    if (translateComboRetryTimer) {
        clearTimeout(translateComboRetryTimer);
        translateComboRetryTimer = null;
    }

    targetSiteLang = normalized;

    document.documentElement.lang = normalized;
    setGoogTransCookie(googleCode);

    if (normalized === 'en') {
        if (previousLang !== 'en' || document.documentElement.classList.contains('translated-ltr')) {
            triggerGoogleTranslateCombo('en');
            englishResetTimer = setTimeout(() => {
                englishResetTimer = null;
                if (targetSiteLang === 'en' && document.documentElement.classList.contains('translated-ltr')) {
                    try {
                        sessionStorage.setItem(LANGUAGE_SCROLL_STORAGE_KEY, JSON.stringify({
                            x: window.scrollX,
                            y: window.scrollY,
                            pathname: window.location.pathname,
                            search: window.location.search,
                            hash: window.location.hash
                        }));
                    } catch (_) {
                    }
                    window.location.reload();
                }
            }, 250);
        }
        return;
    }

    ensureGoogleTranslateLoaded();
    triggerGoogleTranslateCombo(googleCode);
}

function restoreLanguageSwitchScrollPosition() {
    let savedPosition;
    try {
        const saved = sessionStorage.getItem(LANGUAGE_SCROLL_STORAGE_KEY);
        if (!saved) return;
        sessionStorage.removeItem(LANGUAGE_SCROLL_STORAGE_KEY);
        savedPosition = JSON.parse(saved);
    } catch (_) {
        return;
    }

    if (
        !savedPosition ||
        savedPosition.pathname !== window.location.pathname ||
        savedPosition.search !== window.location.search ||
        savedPosition.hash !== window.location.hash ||
        !Number.isFinite(savedPosition.x) ||
        !Number.isFinite(savedPosition.y)
    ) {
        return;
    }

    const restore = () => window.requestAnimationFrame(() => window.scrollTo(savedPosition.x, savedPosition.y));
    if (document.readyState === 'complete') {
        restore();
    } else {
        window.addEventListener('load', restore, { once: true });
    }
}

async function detectLocationLanguageForVPN() {
    try {
        if (readPrefs().manualLanguage) return;

        let countryCode = '';
        try {
            const res = await fetch('https://ipapi.co/json/', { cache: 'no-store' });
            if (res.ok) {
                const data = await res.json();
                countryCode = (data.country_code || '').toUpperCase();
            }
        } catch (_) {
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

        if (countryCode && countryCode !== lastDetectedCountry) {
            sessionStorage.setItem('yale_soa_vpn_country', countryCode);
            if (readPrefs().manualLanguage) return;
            window.saveYaleSoAPreferences({ language: detectedLang, manualLanguage: false });
        }
    } catch (_) {
    }
}

// ==========================================================================
// Accent-Matched Crest
// ==========================================================================

const CREST_FILE_PATTERN = /(blue|orange)-school-crest\.webp/;

function applyAccentCrest(accent) {
    const wanted = accent === 'orange' ? 'orange' : 'blue';
    const swap = (url) => url.replace(CREST_FILE_PATTERN, `${wanted}-school-crest.webp`);

    document.querySelectorAll('img[src*="-school-crest.webp"]').forEach((img) => {
        const current = img.getAttribute('src') || '';
        const next = swap(current);
        if (next === current) return;

        if (wanted === 'orange') {
            img.addEventListener('error', () => img.setAttribute('src', current), { once: true });
        }
        img.setAttribute('src', next);
    });

    document.querySelectorAll('link[rel~="icon"], link[rel="apple-touch-icon"]').forEach((link) => {
        const current = link.getAttribute('href') || '';
        const next = swap(current);
        if (next === current) return;

        const fresh = link.cloneNode();
        fresh.setAttribute('href', next);
        link.replaceWith(fresh);
    });
}

window.syncYaleSoAPreferences = function syncYaleSoAPreferences() {
    const prefs = readPrefs();
    const root = document.documentElement;

    if (prefs.fontScale !== 'normal') {
        root.dataset.fontScale = prefs.fontScale;
    } else {
        delete root.dataset.fontScale;
    }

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

    applyAccentCrest(prefs.accent);

    root.dataset.highContrast = String(prefs.highContrast);
    root.dataset.underlineLinks = String(prefs.underlineLinks);
    root.dataset.reduceMotion = String(prefs.reduceMotion);

    try {
        applyWholeSiteLanguage(prefs.language);
    } catch (_) {
    }
    applyGlobalNotificationBars(prefs);

    window.dispatchEvent(new CustomEvent('yaleSoAPreferencesChanged', { detail: prefs }));
};

function escapeHtml(str) {
    return String(str ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

window.syncYaleSoAPreferences();
restoreLanguageSwitchScrollPosition();
detectLocationLanguageForVPN();

// ==========================================================================
// DOM References & Site Index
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
    { title: 'MFA Admissions & Apply', category: 'Apply', url: '../html/apply.html', keywords: 'tuition financial aid portfolio deadline how to apply admissions requirements application fee' },
    { title: 'Academic Calendar & Exhibitions', category: 'Calendar', url: '../html/calendar.html', keywords: 'events lectures gallery shows exhibitions deadlines schedule dates' },
    { title: 'Programs Overview', category: 'Programs', url: '../html/programs.html', keywords: 'mfa degrees overview' },
    { title: 'Graphic Design MFA', category: 'Programs', url: '../html/programs-gd.html', keywords: 'mfa degrees graphic design' },
    { title: 'Painting & Printmaking MFA', category: 'Programs', url: '../html/programs-pp.html', keywords: 'mfa degrees painting printing printmaking' },
    { title: 'Photography MFA', category: 'Programs', url: '../html/programs-photography.html', keywords: 'mfa degrees photography' },
    { title: 'Sculpture MFA', category: 'Programs', url: '../html/programs-sculpture.html', keywords: 'mfa degrees sculpture' },
    { title: 'Undergraduate & Summer Programs', category: 'Programs', url: '../html/programs-usp.html', keywords: 'undergraduate summer courses norfolk' },
    { title: 'News', category: 'News', url: '../html/news.html', keywords: 'announcements press updates stories jobs' },
    { title: 'Resources', category: 'Resources', url: '../html/resources.html', keywords: 'student handbook policies library' },
    { title: 'Facilities', category: 'Facilities', url: '../html/facilities.html', keywords: 'studios workshops labs green hall' },
    { title: 'Faculty Directory', category: 'Faculty', url: '../html/faculty.html', keywords: 'professors lecturers critics staff administration governing board directory' },
    { title: 'Support the School', category: 'Support', url: '../html/support.html', keywords: 'donate donation giving gifts alumni fellowships' },
    { title: 'Visit & Campus Tours', category: 'Visit', url: '../html/visit.html', keywords: 'map directions hours tours virtual open studios lodging hotels accommodations stay travel parking' },
    { title: 'Contact', category: 'Contact', url: '../html/contact.html', keywords: 'phone email address office registrar admissions financial aid it help desk dean directory' },
    { title: 'Newsletter', category: 'Newsletter', url: '../html/newsletter.html', keywords: 'subscribe updates email mailing list alum alumni' },
    { title: 'Settings', category: 'Settings', url: '../html/settings.html', keywords: 'theme preferences accessibility dark mode text size language notifications' }
];

// Content Index
// Format: [title, category, url, keywords]
const siteContentIndex = [
    ["History", "About", "../html/about-history.html", "History"],
    ["I: The Origins of Yale School of Art", "About", "../html/about-history.html#era-origins-heading", "History"],
    ["II: The Curriculum Expands", "About", "../html/about-history.html#era-curriculum-heading", "History"],
    ["III: The Campus Grows", "About", "../html/about-history.html#era-campus-heading", "History"],
    ["Mission Statement", "About", "../html/about-mission.html", "Mission Statement"],
    ["Land Acknowledgement", "About", "../html/about-mission.html#land-acknowledgement-heading", "Mission Statement"],
    ["Community Values", "About", "../html/about-mission.html#community-values-heading", "Mission Statement"],
    ["Meaningful Connections", "About", "../html/about-mission.html", "Mission Statement Community Values"],
    ["Thoughtful Engagement", "About", "../html/about-mission.html", "Mission Statement Community Values"],
    ["Open Communication", "About", "../html/about-mission.html", "Mission Statement Community Values"],
    ["Mutual Respect", "About", "../html/about-mission.html", "Mission Statement Community Values"],
    ["Commitment to Learning", "About", "../html/about-mission.html", "Mission Statement Community Values"],
    ["Practical Accessibility", "About", "../html/about-mission.html", "Mission Statement Community Values"],
    ["Active Participation", "About", "../html/about-mission.html", "Mission Statement Community Values"],
    ["Application", "Apply", "../html/apply.html", "Apply"],
    ["Admissions Welcome", "Apply", "../html/apply.html", "Apply"],
    ["Steps for Applying", "Apply", "../html/apply.html#how-to-apply", "Apply"],
    ["For Your Information", "Apply", "../html/apply.html#how-to-apply", "Apply Steps for Applying"],
    ["Submitting Materials", "Apply", "../html/apply.html#how-to-apply", "Apply Steps for Applying"],
    ["About Our Application Platform", "Apply", "../html/apply.html#how-to-apply", "Apply Steps for Applying"],
    ["Portfolio Requirements", "Apply", "../html/apply.html#how-to-apply", "Apply Steps for Applying"],
    ["Next Steps", "Apply", "../html/apply.html#how-to-apply", "Apply Steps for Applying"],
    ["Scholarships", "Apply", "../html/apply.html#financial-aid", "Apply"],
    ["Loans", "Apply", "../html/apply.html#financial-aid", "Apply Scholarships"],
    ["Work-Study & Part-Time Employment", "Apply", "../html/apply.html#financial-aid", "Apply Scholarships"],
    ["Teaching Assistant Positions", "Apply", "../html/apply.html#financial-aid", "Apply Scholarships"],
    ["Veterans' Benefits", "Apply", "../html/apply.html#financial-aid", "Apply Scholarships"],
    ["Other Resources", "Apply", "../html/apply.html#financial-aid", "Apply Scholarships"],
    ["Questions", "Apply", "../html/apply.html#financial-aid", "Apply Scholarships"],
    ["Prospective Students", "Apply", "../html/apply.html#applying-for-financial-aid", "Apply"],
    ["Incoming Students", "Apply", "../html/apply.html#applying-for-financial-aid", "Apply Prospective Students"],
    ["Returning Students", "Apply", "../html/apply.html#applying-for-financial-aid", "Apply Prospective Students"],
    ["Financial Aid Policies", "Apply", "../html/apply.html#applying-for-financial-aid", "Apply Prospective Students"],
    ["How to Apply", "Apply", "../html/apply.html#how-to-apply", "Apply Steps for Applying"],
    ["Cost of Attendance", "Apply", "../html/apply.html#cost-of-attendance", "Apply"],
    ["Financial Aid", "Apply", "../html/apply.html#financial-aid", "Apply Scholarships"],
    ["Applying for Financial Aid", "Apply", "../html/apply.html#applying-for-financial-aid", "Apply Prospective Students"],
    ["General Guidelines", "Apply", "../html/apply.html#how-to-apply", "Apply Steps for Applying"],
    ["Deadlines", "Apply", "../html/apply.html#how-to-apply", "Apply Steps for Applying"],
    ["Educational Requirements", "Apply", "../html/apply.html#how-to-apply", "Apply Steps for Applying"],
    ["Requirements for International Students", "Apply", "../html/apply.html#how-to-apply", "Apply Steps for Applying"],
    ["English Proficiency Requirements", "Apply", "../html/apply.html#how-to-apply", "Apply Steps for Applying"],
    ["Application Form", "Apply", "../html/apply.html#how-to-apply", "Apply Steps for Applying"],
    ["Fee", "Apply", "../html/apply.html#how-to-apply", "Apply Steps for Applying"],
    ["Statement and Curriculum Vitae", "Apply", "../html/apply.html#how-to-apply", "Apply Steps for Applying"],
    ["Letters of Recommendation", "Apply", "../html/apply.html#how-to-apply", "Apply Steps for Applying"],
    ["Formatting", "Apply", "../html/apply.html#how-to-apply", "Apply Steps for Applying"],
    ["File Management", "Apply", "../html/apply.html#how-to-apply", "Apply Steps for Applying"],
    ["Resume and Statement", "Apply", "../html/apply.html#how-to-apply", "Apply Steps for Applying"],
    ["Graphic Design", "Apply", "../html/apply.html#how-to-apply", "Apply Steps for Applying"],
    ["Painting & Printmaking", "Apply", "../html/apply.html#how-to-apply", "Apply Steps for Applying"],
    ["Photography", "Apply", "../html/apply.html#how-to-apply", "Apply Steps for Applying"],
    ["Sculpture", "Apply", "../html/apply.html#how-to-apply", "Apply Steps for Applying"],
    ["Track Your Application", "Apply", "../html/apply.html#how-to-apply", "Apply Steps for Applying"],
    ["Finalist Interviews", "Apply", "../html/apply.html#how-to-apply", "Apply Steps for Applying"],
    ["Billing & Refunds Resources", "Apply", "../html/apply.html#financial-aid", "Apply Scholarships"],
    ["Student Accounts Policies", "Apply", "../html/apply.html#financial-aid", "Apply Scholarships"],
    ["Housing & Dining", "Apply", "../html/apply.html#financial-aid", "Apply Scholarships"],
    ["Policies & Deadlines", "Apply", "../html/apply.html#applying-for-financial-aid", "Apply Prospective Students"],
    ["Domestic Applicants", "Apply", "../html/apply.html#applying-for-financial-aid", "Apply Prospective Students"],
    ["International Applicants", "Apply", "../html/apply.html#applying-for-financial-aid", "Apply Prospective Students"],
    ["Financial Aid Timeline", "Apply", "../html/apply.html#applying-for-financial-aid", "Apply Prospective Students"],
    ["Financial Aid Verification", "Apply", "../html/apply.html#applying-for-financial-aid", "Apply Prospective Students"],
    ["Domestic Students", "Apply", "../html/apply.html#applying-for-financial-aid", "Apply Prospective Students"],
    ["International Students", "Apply", "../html/apply.html#applying-for-financial-aid", "Apply Prospective Students"],
    ["General Information", "Apply", "../html/apply.html#applying-for-financial-aid", "Apply Prospective Students"],
    ["Outside Aid", "Apply", "../html/apply.html#applying-for-financial-aid", "Apply Prospective Students"],
    ["Satisfactory Academic Progress (SAP)", "Apply", "../html/apply.html#applying-for-financial-aid", "Apply Prospective Students"],
    ["Qualitative Measures", "Apply", "../html/apply.html#applying-for-financial-aid", "Apply Prospective Students"],
    ["Quantitative Measures (Pace of Completion)", "Apply", "../html/apply.html#applying-for-financial-aid", "Apply Prospective Students"],
    ["Maximum Time Frame", "Apply", "../html/apply.html#applying-for-financial-aid", "Apply Prospective Students"],
    ["Incomplete Grades", "Apply", "../html/apply.html#applying-for-financial-aid", "Apply Prospective Students"],
    ["Course Withdrawals", "Apply", "../html/apply.html#applying-for-financial-aid", "Apply Prospective Students"],
    ["Grade Changes", "Apply", "../html/apply.html#applying-for-financial-aid", "Apply Prospective Students"],
    ["Course Repetitions", "Apply", "../html/apply.html#applying-for-financial-aid", "Apply Prospective Students"],
    ["Transfer Credits and Program Changes", "Apply", "../html/apply.html#applying-for-financial-aid", "Apply Prospective Students"],
    ["Remedial Coursework", "Apply", "../html/apply.html#applying-for-financial-aid", "Apply Prospective Students"],
    ["SAP Reporting Frequency, Procedure, and Notices", "Apply", "../html/apply.html#applying-for-financial-aid", "Apply Prospective Students"],
    ["Counseling", "Apply", "../html/apply.html#applying-for-financial-aid", "Apply Prospective Students"],
    ["Appeal Process", "Apply", "../html/apply.html#applying-for-financial-aid", "Apply Prospective Students"],
    ["Regaining SAP Without an Appeal", "Apply", "../html/apply.html#applying-for-financial-aid", "Apply Prospective Students"],
    ["Tuition Rebate and Refund Policy", "Apply", "../html/apply.html#applying-for-financial-aid", "Apply Prospective Students"],
    ["Calendar", "Calendar", "../html/calendar.html", "Calendar"],
    ["November 2026", "Calendar", "../html/calendar.html#cal-month-label", "Calendar"],
    ["Events Today", "Calendar", "../html/calendar.html#cal-selected-heading", "Calendar November 2026"],
    ["Full Schedule — November 2026", "Calendar", "../html/calendar.html#cal-agenda-heading", "Calendar November 2026"],
    ["Contact the School", "Contact", "../html/contact.html", "Contact"],
    ["Yale School of Art", "Contact", "../html/contact.html", "Contact"],
    ["Find an Office or Contact", "Contact", "../html/contact.html", "Contact Yale School of Art"],
    ["MFA Admissions Office", "Contact", "../html/contact.html#mfa-registrar-admissions", "Contact"],
    ["Taryn Wolf", "Contact", "../html/contact.html#mfa-registrar-admissions", "Contact MFA Admissions Office"],
    ["Nick Rendon", "Contact", "../html/contact.html#financial-aid", "Contact"],
    ["Office of the Registrar", "Contact", "../html/contact.html#alumni-transcripts", "Contact"],
    ["Transcripts & Alumni Network", "Contact", "../html/contact.html#alumni-transcripts", "Contact Office of the Registrar"],
    ["Nicole Freeman", "Contact", "../html/contact.html#donations-gifts", "Contact"],
    ["Sarah Stevens-Morling", "Contact", "../html/contact.html#public-affairs", "Contact"],
    ["School of Art IT Help Desk", "Contact", "../html/contact.html#digital-technology", "Contact"],
    ["IT at Yale", "Contact", "../html/contact.html#digital-technology", "Contact School of Art IT Help Desk"],
    ["Office of the Dean", "Contact", "../html/contact.html#deans-office", "Contact"],
    ["General Information", "Contact", "../html/contact.html#undergraduate", "Contact"],
    ["Director of Undergraduate Studies", "Contact", "../html/contact.html#undergraduate", "Contact General Information"],
    ["Yale Norfolk Summer School of Art", "Contact", "../html/contact.html#undergraduate", "Contact General Information"],
    ["Yale College Undergraduate Admissions", "Contact", "../html/contact.html#undergraduate", "Contact General Information"],
    ["MFA Registrar & Admissions", "Contact", "../html/contact.html#mfa-registrar-admissions", "Contact MFA Admissions Office"],
    ["Financial Aid", "Contact", "../html/contact.html#financial-aid", "Contact Nick Rendon"],
    ["Alumni Transcripts & Education Verification", "Contact", "../html/contact.html#alumni-transcripts", "Contact Office of the Registrar"],
    ["Donations & Gifts", "Contact", "../html/contact.html#donations-gifts", "Contact Nicole Freeman"],
    ["Public Affairs & Media Inquiries", "Contact", "../html/contact.html#public-affairs", "Contact Sarah Stevens-Morling"],
    ["Digital Technology Office", "Contact", "../html/contact.html#digital-technology", "Contact School of Art IT Help Desk"],
    ["Dean’s Office", "Contact", "../html/contact.html#deans-office", "Contact Office of the Dean"],
    ["Undergraduate", "Contact", "../html/contact.html#undergraduate", "Contact General Information"],
    ["Facilities", "Facilities", "../html/facilities.html", "Facilities"],
    ["Facilities & Resources", "Facilities", "../html/facilities.html#facilities-gallery-showcase", "Facilities"],
    ["Directory", "Faculty", "../html/faculty.html", "Faculty Directory"],
    ["Faculty Directory", "Faculty", "../html/faculty.html", "Faculty Directory"],
    ["Faculty Governing Board", "Faculty", "../html/faculty.html", "Faculty Directory"],
    ["Academic Leadership", "Faculty", "../html/faculty.html", "Faculty Directory"],
    ["Overview", "About", "../html/index.html", "Overview"],
    ["MFA Programs & Academic Environment", "About", "../html/index.html", "Overview"],
    ["Student Experience & Community", "About", "../html/index.html", "Overview MFA Programs & Academic Environment"],
    ["Creative Development", "About", "../html/index.html", "Overview MFA Programs & Academic Environment"],
    ["MFA Degrees", "About", "../html/index.html", "Overview MFA Programs & Academic Environment"],
    ["Programs & Community", "About", "../html/index.html", "Overview MFA Programs & Academic Environment"],
    ["News", "News", "../html/news.html", "News"],
    ["All News", "News", "../html/news.html#news-active-heading", "News"],
    ["Latest News", "News", "../html/news.html#news-app", "News All News"],
    ["Newsletter Sign-Up", "Newsletter", "../html/newsletter.html", "Newsletter Sign-Up"],
    ["News from New Haven", "Newsletter", "../html/newsletter.html", "Newsletter Sign-Up"],
    ["Week at SoA", "Newsletter", "../html/newsletter.html", "Newsletter Sign-Up News from New Haven"],
    ["Subscribe to Mailing Lists", "Newsletter", "../html/newsletter.html", "Newsletter Sign-Up"],
    ["Contact Permissions", "Newsletter", "../html/newsletter.html#newsletter-signup-form", "Newsletter Sign-Up Subscribe to Mailing Lists"],
    ["Term-Time Publications", "Newsletter", "../html/newsletter.html", "Newsletter Sign-Up News from New Haven"],
    ["Sign Up for School of Art Newsletters", "Newsletter", "../html/newsletter.html", "Newsletter Sign-Up Subscribe to Mailing Lists"],
    ["Graphic Design MFA", "Programs", "../html/programs-gd.html", "Graphic Design MFA"],
    ["Leadership", "Programs", "../html/programs-gd.html", "Graphic Design MFA"],
    ["Full-Time Faculty", "Programs", "../html/programs-gd.html", "Graphic Design MFA Leadership"],
    ["Part-Time Faculty", "Programs", "../html/programs-gd.html", "Graphic Design MFA Leadership"],
    ["Visiting Critics", "Programs", "../html/programs-gd.html", "Graphic Design MFA Leadership"],
    ["Faculty Governing Board", "Programs", "../html/programs-gd.html", "Graphic Design MFA Leadership"],
    ["Documents & Admissions", "Programs", "../html/programs-gd.html", "Graphic Design MFA Leadership"],
    ["Department Faculty", "Programs", "../html/programs-gd.html", "Graphic Design MFA Leadership"],
    ["Credit Requirements", "Programs", "../html/programs-gd.html", "Graphic Design MFA Leadership"],
    ["Plan of Study", "Programs", "../html/programs-gd.html", "Graphic Design MFA Leadership"],
    ["Admission Requirements", "Programs", "../html/programs-gd.html", "Graphic Design MFA Leadership"],
    ["Photography MFA", "Programs", "../html/programs-photography.html", "Photography MFA"],
    ["Leadership", "Programs", "../html/programs-photography.html", "Photography MFA"],
    ["Full-Time Faculty", "Programs", "../html/programs-photography.html", "Photography MFA Leadership"],
    ["Part-Time Faculty", "Programs", "../html/programs-photography.html", "Photography MFA Leadership"],
    ["Visiting Critics", "Programs", "../html/programs-photography.html", "Photography MFA Leadership"],
    ["Faculty Governing Board", "Programs", "../html/programs-photography.html", "Photography MFA Leadership"],
    ["Documents & Admissions", "Programs", "../html/programs-photography.html", "Photography MFA Leadership"],
    ["Department Faculty", "Programs", "../html/programs-photography.html", "Photography MFA Leadership"],
    ["Credit Requirements", "Programs", "../html/programs-photography.html", "Photography MFA Leadership"],
    ["Plan of Study", "Programs", "../html/programs-photography.html", "Photography MFA Leadership"],
    ["Application Requirements", "Programs", "../html/programs-photography.html", "Photography MFA Leadership"],
    ["Painting & Printmaking MFA", "Programs", "../html/programs-pp.html", "Painting & Printmaking MFA"],
    ["Leadership", "Programs", "../html/programs-pp.html", "Painting & Printmaking MFA"],
    ["Full-Time Faculty", "Programs", "../html/programs-pp.html", "Painting & Printmaking MFA Leadership"],
    ["Part-Time Faculty", "Programs", "../html/programs-pp.html", "Painting & Printmaking MFA Leadership"],
    ["Faculty Governing Board", "Programs", "../html/programs-pp.html", "Painting & Printmaking MFA Leadership"],
    ["Documents & Admissions", "Programs", "../html/programs-pp.html", "Painting & Printmaking MFA Leadership"],
    ["Department Faculty", "Programs", "../html/programs-pp.html", "Painting & Printmaking MFA Leadership"],
    ["Credit Requirements", "Programs", "../html/programs-pp.html", "Painting & Printmaking MFA Leadership"],
    ["Plan of Study", "Programs", "../html/programs-pp.html", "Painting & Printmaking MFA Leadership"],
    ["Admission Requirements", "Programs", "../html/programs-pp.html", "Painting & Printmaking MFA Leadership"],
    ["Sculpture MFA", "Programs", "../html/programs-sculpture.html", "Sculpture MFA"],
    ["Leadership", "Programs", "../html/programs-sculpture.html", "Sculpture MFA"],
    ["Full-Time Faculty", "Programs", "../html/programs-sculpture.html", "Sculpture MFA Leadership"],
    ["Part-Time Faculty", "Programs", "../html/programs-sculpture.html", "Sculpture MFA Leadership"],
    ["Visiting Critics", "Programs", "../html/programs-sculpture.html", "Sculpture MFA Leadership"],
    ["Faculty Governing Board", "Programs", "../html/programs-sculpture.html", "Sculpture MFA Leadership"],
    ["Documents & Admissions", "Programs", "../html/programs-sculpture.html", "Sculpture MFA Leadership"],
    ["Department Faculty", "Programs", "../html/programs-sculpture.html", "Sculpture MFA Leadership"],
    ["Credit Requirements", "Programs", "../html/programs-sculpture.html", "Sculpture MFA Leadership"],
    ["Plan of Study", "Programs", "../html/programs-sculpture.html", "Sculpture MFA Leadership"],
    ["Admission Requirements", "Programs", "../html/programs-sculpture.html", "Sculpture MFA Leadership"],
    ["Undergraduate & Summer Programs", "Programs", "../html/programs-usp.html", "Undergraduate & Summer Programs"],
    ["Summer Programs", "Programs", "../html/programs-usp.html", "Undergraduate & Summer Programs"],
    ["Faculty", "Programs", "../html/programs-usp.html", "Undergraduate & Summer Programs Summer Programs"],
    ["Leadership", "Programs", "../html/programs-usp.html", "Undergraduate & Summer Programs Summer Programs"],
    ["Full-Time Faculty", "Programs", "../html/programs-usp.html", "Undergraduate & Summer Programs Summer Programs"],
    ["Part-Time Faculty", "Programs", "../html/programs-usp.html", "Undergraduate & Summer Programs Summer Programs"],
    ["Faculty Governing Board", "Programs", "../html/programs-usp.html", "Undergraduate & Summer Programs Summer Programs"],
    ["Summer Residencies & Sessions", "Programs", "../html/programs-usp.html", "Undergraduate & Summer Programs Summer Programs"],
    ["Department Faculty", "Programs", "../html/programs-usp.html", "Undergraduate & Summer Programs Summer Programs"],
    ["The Yale Norfolk School of Art", "Programs", "../html/programs-usp.html", "Undergraduate & Summer Programs Summer Programs"],
    ["The Artist Collective Summer School", "Programs", "../html/programs-usp.html", "Undergraduate & Summer Programs Summer Programs"],
    ["Yale Summer Session", "Programs", "../html/programs-usp.html", "Undergraduate & Summer Programs Summer Programs"],
    ["Programs Overview", "Programs", "../html/programs.html", "Programs Overview"],
    ["Graphic Design", "Programs", "../html/programs.html", "Programs Overview"],
    ["Painting & Printmaking", "Programs", "../html/programs.html", "Programs Overview Graphic Design"],
    ["Photography", "Programs", "../html/programs.html", "Programs Overview Graphic Design"],
    ["Sculpture", "Programs", "../html/programs.html", "Programs Overview Graphic Design"],
    ["Undergraduate & Summer Programs", "Programs", "../html/programs.html", "Programs Overview Graphic Design"],
    ["Exhibitions", "Programs", "../html/programs.html", "Programs Overview"],
    ["Artist Lectures", "Programs", "../html/programs.html", "Programs Overview Exhibitions"],
    ["Academic Programs", "Programs", "../html/programs.html", "Programs Overview Graphic Design"],
    ["Exhibitions & Artist Lectures", "Programs", "../html/programs.html", "Programs Overview Exhibitions"],
    ["Resources", "Resources", "../html/resources.html", "Resources"],
    ["Resources for Current Art Majors", "Resources", "../html/resources.html#undergraduate-resources", "Resources"],
    ["Student Grants and Fellowships", "Resources", "../html/resources.html#undergraduate-resources", "Resources Resources for Current Art Majors"],
    ["External Residencies and Awards", "Resources", "../html/resources.html#undergraduate-resources", "Resources Resources for Current Art Majors"],
    ["Post-Grad Fellowships", "Resources", "../html/resources.html#undergraduate-resources", "Resources Resources for Current Art Majors"],
    ["Resources", "Resources", "../html/resources.html#alumni-resources", "Resources"],
    ["Graduate Student Resources", "Resources", "../html/resources.html#graduate-resources", "Resources"],
    ["Undergraduate Resources", "Resources", "../html/resources.html#undergraduate-resources", "Resources Resources for Current Art Majors"],
    ["Alumni Resources", "Resources", "../html/resources.html#alumni-resources", "Resources Resources"],
    ["Academic Resources", "Resources", "../html/resources.html#graduate-resources", "Resources Graduate Student Resources"],
    ["Financial Aid", "Resources", "../html/resources.html#graduate-resources", "Resources Graduate Student Resources"],
    ["Student Culture", "Resources", "../html/resources.html#graduate-resources", "Resources Graduate Student Resources"],
    ["Student Health, Wellness, and Safety", "Resources", "../html/resources.html#graduate-resources", "Resources Graduate Student Resources"],
    ["Sexual Misconduct", "Resources", "../html/resources.html#graduate-resources", "Resources Graduate Student Resources"],
    ["Housing and Student Life", "Resources", "../html/resources.html#graduate-resources", "Resources Graduate Student Resources"],
    ["Family Educational Rights and Privacy Act (FERPA)", "Resources", "../html/resources.html#graduate-resources", "Resources Graduate Student Resources"],
    ["University Policy Statements", "Resources", "../html/resources.html#graduate-resources", "Resources Graduate Student Resources"],
    ["Funding and Managing Course Costs", "Resources", "../html/resources.html#undergraduate-resources", "Resources Resources for Current Art Majors"],
    ["Intro-Level Camera Loans", "Resources", "../html/resources.html#undergraduate-resources", "Resources Resources for Current Art Majors"],
    ["Residential College Art Studios", "Resources", "../html/resources.html#undergraduate-resources", "Resources Resources for Current Art Majors"],
    ["Selected Campus Fabrication Shops and Studios", "Resources", "../html/resources.html#undergraduate-resources", "Resources Resources for Current Art Majors"],
    ["Yale College Arts Exhibition Spaces", "Resources", "../html/resources.html#undergraduate-resources", "Resources Resources for Current Art Majors"],
    ["SoA Exhibition Spaces", "Resources", "../html/resources.html#undergraduate-resources", "Resources Resources for Current Art Majors"],
    ["Art Major Mentors", "Resources", "../html/resources.html#undergraduate-resources", "Resources Resources for Current Art Majors"],
    ["Residential College Funding", "Resources", "../html/resources.html#undergraduate-resources", "Resources Resources for Current Art Majors"],
    ["Safety Net for Emergency Academic and Art Supplies", "Resources", "../html/resources.html#undergraduate-resources", "Resources Resources for Current Art Majors"],
    ["Creative and Performing Arts Funding", "Resources", "../html/resources.html#undergraduate-resources", "Resources Resources for Current Art Majors"],
    ["Yale College Fellowships for Summer Art Projects and Research", "Resources", "../html/resources.html#undergraduate-resources", "Resources Resources for Current Art Majors"],
    ["Yale Arts Apprenticeship Program & Summer Experience Award (SEA)", "Resources", "../html/resources.html#undergraduate-resources", "Resources Resources for Current Art Majors"],
    ["Blair Dickinson Memorial Prize", "Resources", "../html/resources.html#undergraduate-resources", "Resources Resources for Current Art Majors"],
    ["Mary Hotchkiss Williams Travel Fellowship", "Resources", "../html/resources.html#undergraduate-resources", "Resources Resources for Current Art Majors"],
    ["Mortimer Hays-Brandeis Traveling Fellowship", "Resources", "../html/resources.html#undergraduate-resources", "Resources Resources for Current Art Majors"],
    ["John Boit Morse Memorial Fellowship", "Resources", "../html/resources.html#undergraduate-resources", "Resources Resources for Current Art Majors"],
    ["Swensen Scholars: Arts", "Resources", "../html/resources.html#undergraduate-resources", "Resources Resources for Current Art Majors"],
    ["The Lohmann and Van Sinderen Prizes for Undergraduate Printing and Design", "Resources", "../html/resources.html#undergraduate-resources", "Resources Resources for Current Art Majors"],
    ["Residencies that Accept Undergraduates", "Resources", "../html/resources.html#undergraduate-resources", "Resources Resources for Current Art Majors"],
    ["Online Lists", "Resources", "../html/resources.html#undergraduate-resources", "Resources Resources for Current Art Majors"],
    ["Fifth Year Fellowship in Studio Art at Trinity College", "Resources", "../html/resources.html#undergraduate-resources", "Resources Resources for Current Art Majors"],
    ["Email for Graduates", "Resources", "../html/resources.html#alumni-resources", "Resources Resources"],
    ["Ordering Transcripts & Replacement Diplomas", "Resources", "../html/resources.html#alumni-resources", "Resources Resources"],
    ["Education Verifications for Employers", "Resources", "../html/resources.html#alumni-resources", "Resources Resources"],
    ["Library & E-Resource Access", "Resources", "../html/resources.html#alumni-resources", "Resources Resources"],
    ["Alumni Mentorship Program (Cross Campus)", "Resources", "../html/resources.html#alumni-resources", "Resources Resources"],
    ["Settings & Preferences", "Settings", "../html/settings.html", "Settings & Preferences"],
    ["Text Size", "Settings", "../html/settings.html#label-text-size", "Settings & Preferences"],
    ["Theme", "Settings", "../html/settings.html#label-theme", "Settings & Preferences Text Size"],
    ["Color Preference", "Settings", "../html/settings.html#label-accent", "Settings & Preferences Text Size"],
    ["Yale Web Accessibility Policy", "Settings", "../html/settings.html", "Settings & Preferences"],
    ["Accessibility", "Settings", "../html/settings.html", "Settings & Preferences Text Size"],
    ["Appearance", "Settings", "../html/settings.html", "Settings & Preferences Text Size"],
    ["Notifications", "Settings", "../html/settings.html", "Settings & Preferences Text Size"],
    ["Language", "Settings", "../html/settings.html", "Settings & Preferences Text Size"],
    ["Support the School", "Support", "../html/support.html", "Support the School"],
    ["Endowment Funds", "Support", "../html/support.html", "Support the School"],
    ["Planned Giving", "Support", "../html/support.html", "Support the School Endowment Funds"],
    ["Annual Fund", "Support", "../html/support.html", "Support the School"],
    ["Ways to Give", "Support", "../html/support.html", "Support the School Endowment Funds"],
    ["Visit the School", "Visit", "../html/visit.html", "Visit"],
    ["Admissions Virtual Visit", "Visit", "../html/visit.html", "Visit"],
    ["MFA Admissions Virtual Visit", "Visit", "../html/visit.html#virtual-visits", "Visit"],
    ["Holcombe T. Green, Jr. Hall", "Visit", "../html/visit.html#travel-directions", "Visit"],
    ["Mailing Address", "Visit", "../html/visit.html#travel-directions", "Visit Holcombe T. Green, Jr. Hall"],
    ["The Study at Yale", "Visit", "../html/visit.html#accommodations", "Visit"],
    ["Omni New Haven Hotel", "Visit", "../html/visit.html#accommodations", "Visit The Study at Yale"],
    ["New Haven Hotel", "Visit", "../html/visit.html#accommodations", "Visit The Study at Yale"],
    ["Courtyard by Marriott at Yale", "Visit", "../html/visit.html#accommodations", "Visit The Study at Yale"],
    ["Tours", "Visit", "../html/visit.html#tours", "Visit"],
    ["Virtual Visits", "Visit", "../html/visit.html#virtual-visits", "Visit MFA Admissions Virtual Visit"],
    ["Public Events & Open Studios", "Visit", "../html/visit.html#public-events", "Visit"],
    ["Travel Directions", "Visit", "../html/visit.html#travel-directions", "Visit Holcombe T. Green, Jr. Hall"],
    ["Accommodations", "Visit", "../html/visit.html#accommodations", "Visit The Study at Yale"],
    ["Gregory Crewdson", "Faculty", "../html/faculty.html?q=Gregory%20Crewdson", "Professor, Photography"],
    ["Anoka Faruqee", "Faculty", "../html/faculty.html?q=Anoka%20Faruqee", "Professor, Painting/Printmaking"],
    ["Martin Kersels", "Faculty", "../html/faculty.html?q=Martin%20Kersels", "Professor, Sculpture"],
    ["Marta Kuzma", "Faculty", "../html/faculty.html?q=Marta%20Kuzma", "Professor, Interdisciplinary"],
    ["Meleko Mokgosi", "Faculty", "../html/faculty.html?q=Meleko%20Mokgosi", "Professor, Painting/Printmaking"],
    ["Nontsikelelo Mutiti", "Faculty", "../html/faculty.html?q=Nontsikelelo%20Mutiti", "Assistant Professor, Graphic Design"],
    ["Elle Pérez", "Faculty", "../html/faculty.html?q=Elle%20Pérez", "Assistant Professor, Photography"],
    ["Kymberly Pinder", "Faculty", "../html/faculty.html?q=Kymberly%20Pinder", "Stavros Niarchos Foundation Dean; Professor of Art and History of Art"],
    ["Aki Sasamoto", "Faculty", "../html/faculty.html?q=Aki%20Sasamoto", "Professor, Sculpture"],
    ["Alexandria Smith", "Faculty", "../html/faculty.html?q=Alexandria%20Smith", "Assistant Professor, Painting/Printmaking"],
    ["Sandra Burns", "Faculty", "../html/faculty.html?q=Sandra%20Burns", "Senior Critic, Co-Director of Graduate Studies in Sculpture"],
    ["Sarah Stevens-Morling", "Faculty", "../html/faculty.html?q=Sarah%20Stevens-Morling", "Assistant Dean of Communications and Digital Media, Senior Critic"],
    ["Taryn Wolf", "Faculty", "../html/faculty.html?q=Taryn%20Wolf", "Assistant Dean for Academic Affairs"],
    ["Nicole Killian", "Faculty", "../html/faculty.html?q=Nicole%20Killian", "Assistant Director in Graphic Design, Assistant Professor"],
    ["Alvin Ashiatey", "Faculty", "../html/faculty.html?q=Alvin%20Ashiatey", "Lecturer, Graphic Design Lab Coordinator"],
    ["Julian Bittiner", "Faculty", "../html/faculty.html?q=Julian%20Bittiner", "Senior Critic"],
    ["Jake Hobart", "Faculty", "../html/faculty.html?q=Jake%20Hobart", "Lecturer, All-School Graphic Designer and Commission Coordinator"],
    ["Tiriree Kananuruk", "Faculty", "../html/faculty.html?q=Tiriree%20Kananuruk", "Lecturer"],
    ["Henk Van Assen", "Faculty", "../html/faculty.html?q=Henk%20Van%20Assen", "Senior Critic, Interim Director of Undergraduate Studies"],
    ["Andrew Walsh-Lister", "Faculty", "../html/faculty.html?q=Andrew%20Walsh-Lister", "Senior Critic"],
    ["Anna Craycroft", "Faculty", "../html/faculty.html?q=Anna%20Craycroft", "Critic"],
    ["Will Denton", "Faculty", "../html/faculty.html?q=Will%20Denton", "Lecturer"],
    ["Nate Gibbons", "Faculty", "../html/faculty.html?q=Nate%20Gibbons", "Lecturer"],
    ["Neil Goldberg", "Faculty", "../html/faculty.html?q=Neil%20Goldberg", "Senior Critic"],
    ["Riley Hooker", "Faculty", "../html/faculty.html?q=Riley%20Hooker", "Lecturer"],
    ["Jazsalyn", "Faculty", "../html/faculty.html?q=Jazsalyn", "Lecturer"],
    ["Geoff Kaplan", "Faculty", "../html/faculty.html?q=Geoff%20Kaplan", "Critic"],
    ["Nina Stössinger", "Faculty", "../html/faculty.html?q=Nina%20Stössinger", "Critic"],
    ["Juan Villanueva", "Faculty", "../html/faculty.html?q=Juan%20Villanueva", "Lecturer"],
    ["Bryant Wells", "Faculty", "../html/faculty.html?q=Bryant%20Wells", "Lecturer"],
    ["Stanley Wolukau-Wanambwa", "Faculty", "../html/faculty.html?q=Stanley%20Wolukau-Wanambwa", "Critic"],
    ["Julian Alexander", "Faculty", "../html/faculty.html?q=Julian%20Alexander", "Thesis Advisor"],
    ["Paul Bailey", "Faculty", "../html/faculty.html?q=Paul%20Bailey", "Visiting Artist"],
    ["Laurenz Brunner", "Faculty", "../html/faculty.html?q=Laurenz%20Brunner", "Visiting Artist"],
    ["Sulki Choi", "Faculty", "../html/faculty.html?q=Sulki%20Choi", "Visiting Artist"],
    ["Sung Min Choi", "Faculty", "../html/faculty.html?q=Sung%20Min%20Choi", "Visiting Artist"],
    ["Alice Chung", "Faculty", "../html/faculty.html?q=Alice%20Chung", "Thesis Advisor"],
    ["Talia Cotton", "Faculty", "../html/faculty.html?q=Talia%20Cotton", "Thesis Advisor"],
    ["Ed Cutting", "Faculty", "../html/faculty.html?q=Ed%20Cutting", "Visiting Artist"],
    ["Tin Nguyen", "Faculty", "../html/faculty.html?q=Tin%20Nguyen", "Visiting Artist"],
    ["John Provencher", "Faculty", "../html/faculty.html?q=John%20Provencher", "Thesis Advisor"],
    ["Yale School of Art Seeks Associate Adjunct Professor in Sculpture", "News", "../html/news.html?story=news-sculpture-adjunct-job", "Sculpture Jobs Nov. 11, 2026 The Department of Sculpture invites applications for an Associate Adjunct Professor positi"],
    ["\"Devotional Alchemy\" open at 63 Audubon through November 19", "News", "../html/news.html?story=news-devotional-alchemy", "Interdisciplinary In The World Recap Nov. 04, 2026 Featuring artists for whom creative practice is an act of devotion."],
    ["Alums gather in New York and Philadelphia for exhibition tours", "News", "../html/news.html?story=news-alumni-tours-oct-2026", "Interdisciplinary In The World Oct. 31, 2026 October highlights from alumni events!"],
    ["October 2026 Community News", "News", "../html/news.html?story=news-october-2026-community", "Interdisciplinary In The World Oct. 30, 2026 Monthly roundup of exhibitions, awards, publications, and residencies across the School of"],
    ["Graphic Design hosts \"Publishing as Praxis\"", "News", "../html/news.html?story=news-publishing-as-praxis", "Graphic Design Recap Oct. 21, 2026 The day-long convening unpacked the pedagogical and the performative."],
    ["Spring-term registration due", "Event · Deadlines", "../html/calendar.html?date=2026-01-14", "January 14 2026 Office of the Registrar / Online Interdisciplinary SoA Community Official registration deadline for Spring 2026 courses."],
    ["2026 Photography MFA Thesis Exhibition", "Event · Exhibitions", "../html/calendar.html?date=2026-05-13", "May 13 2026 Green Hall Gallery, 1156 Chapel St. Photography Public Annual graduating MFA thesis exhibition presented by the Department of Photography."],
    ["euphonia: ACES Educational Center for the Arts Multimedia Exhibition", "Event · Exhibitions", "../html/calendar.html?date=2026-06-03", "June 3 2026 63 Audubon Interdisciplinary Public Summer multimedia exhibition hosted at 63 Audubon (on view June 3 – August 19, 2026)."],
    ["Orientation for new students", "Event · Academic Calendar", "../html/calendar.html?date=2026-08-24", "August 24 2026 1156 Chapel St. & Campus Interdisciplinary SoA Community Fall 2026 orientation week for incoming Yale School of Art students (August 24–28, 2026)."],
    ["Advisement for all students; Fall-term registration due", "Event · Deadlines", "../html/calendar.html?date=2026-08-31", "August 31 2026 All Departments Interdisciplinary SoA Community Mandatory faculty advisement and Fall 2026 course registration deadline."],
    ["Fall-term classes begin", "Event · Academic Calendar", "../html/calendar.html?date=2026-09-02", "September 2 2026 All Departments Interdisciplinary SoA Community First day of Fall 2026 studio and seminar instruction."],
    ["Friday classes do not meet; Monday classes meet instead", "Event · Academic Calendar", "../html/calendar.html?date=2026-09-04", "September 4 2026 All Departments Interdisciplinary SoA Community Schedule adjustment prior to the Labor Day holiday."],
    ["Labor Day; classes do not meet; offices closed", "Event · Academic Calendar", "../html/calendar.html?date=2026-09-07", "September 7 2026 All School Interdisciplinary SoA Community University holiday; studios and administrative offices closed."],
    ["Devotional Alchemy: Connecticut Group Show", "Event · Exhibitions", "../html/calendar.html?date=2026-10-09", "October 9 2026 63 Audubon Interdisciplinary Public Group exhibition featuring artists for whom creative practice is an act of devotion (on vi"],
    ["Midterm; Last day to withdraw from a fall full-term course without transcript notation", "Event · Deadlines", "../html/calendar.html?date=2026-10-20", "October 20 2026 Office of the Registrar Interdisciplinary SoA Community Fall 2026 midterm deadline with permission of the registrar."],
    ["October Break", "Event · Academic Calendar", "../html/calendar.html?date=2026-10-21", "October 21 2026 All School Interdisciplinary SoA Community Fall term October Break (October 21–23, 2026)."],
    ["Classes resume", "Event · Academic Calendar", "../html/calendar.html?date=2026-10-26", "October 26 2026 All Departments Interdisciplinary SoA Community Classes resume following October Break."],
    ["Josh Safdie: Film, Art, Life", "Event · Events", "../html/calendar.html?date=2026-11-01", "November 1 2026 Yale School of Art Interdisciplinary Public Artist Lectures Visiting artist lecture examining cinema, visual art, and creative practice."],
    ["MFA Crits in Photography", "Event · Events", "../html/calendar.html?date=2026-11-02", "November 2 2026 1156 Chapel St. Photography Department Only MFA Crits Scheduled graduate critique sessions in the Department of Photography."],
    ["Breaking the Bargain: Art and Accountability", "Event · Events", "../html/calendar.html?date=2026-11-03", "November 3 2026 Yale School of Art Interdisciplinary Public Artist Lectures Public lecture and discussion on artistic practice and institutional accountability."],
    ["\"The Matriarch's Line\" Art Exhibition Opening & Book Talk", "Event · Events", "../html/calendar.html?date=2026-11-04", "November 4 2026 Yale School of Art Interdisciplinary Public Receptions Exhibition opening reception and accompanying book talk."],
    ["Devotional Alchemy", "Event · Exhibitions", "../html/calendar.html?date=2026-11-05", "November 5 2026 63 Audubon Interdisciplinary Public Continuing exhibition at 63 Audubon featuring Connecticut and Yale School of Art artists."],
    ["MFA Crits in Photography", "Event · Events", "../html/calendar.html?date=2026-11-09", "November 9 2026 1156 Chapel St. Photography Department Only MFA Crits Scheduled graduate critique sessions in the Department of Photography."],
    ["Community Lunch & New Haven Arts Spotlight", "Event · Events", "../html/calendar.html?date=2026-11-10", "November 10 2026 1156 Chapel St. Interdisciplinary SoA Community Community Events School-wide community lunch spotlighting New Haven arts initiatives."],
    ["Nicole Eisenman and Craig Zammiello", "Event · Events", "../html/calendar.html?date=2026-11-11", "November 11 2026 Yale School of Art Painting & Printmaking Public Artist Lectures Visiting artist conversation on painting, collaboration, and printmaking."],
    ["Edra Soto", "Event · Events", "../html/calendar.html?date=2026-11-12", "November 12 2026 Yale School of Art Sculpture Public Artist Lectures Visiting artist lecture by Puerto Rican-born, Chicago-based artist Edra Soto."],
    ["undercurrent — 1st-Year MFA Show", "Event · Exhibitions", "../html/calendar.html?date=2026-11-13", "November 13 2026 Green Hall Gallery, 1156 Chapel St. Interdisciplinary Public First-year MFA group exhibition on view at Green Hall Gallery through December 5, 2026."],
    ["Artists' Studio Archives: An Introduction for Yale School of Art students", "Event · Events", "../html/calendar.html?date=2026-11-15", "November 15 2026 Yale School of Art Interdisciplinary SoA Community Workshops Workshop introducing archival cataloging and preservation for studio artists."],
    ["MFA Crits in Photography", "Event · Events", "../html/calendar.html?date=2026-11-16", "November 16 2026 1156 Chapel St. Photography Department Only MFA Crits Scheduled graduate critique sessions in the Department of Photography."],
    ["2nd Annual Community Friendsgiving Lunch", "Event · Events", "../html/calendar.html?date=2026-11-17", "November 17 2026 1156 Chapel St. Interdisciplinary SoA Community Community Events Annual community lunch bringing together students, faculty, and staff."],
    ["Jeff Sharlet", "Event · Events", "../html/calendar.html?date=2026-11-17", "November 17 2026 Yale School of Art Interdisciplinary Public Artist Lectures Visiting lecture by writer and documentary journalist Jeff Sharlet."],
    ["Spring-term advisement for all students", "Event · Academic Calendar", "../html/calendar.html?date=2026-11-18", "November 18 2026 All Departments Interdisciplinary SoA Community Mandatory academic advisement day for Spring 2027 course selection."],
    ["November recess begins after last academic obligation", "Event · Academic Calendar", "../html/calendar.html?date=2026-11-20", "November 20 2026 All School Interdisciplinary SoA Community Thanksgiving / November recess begins following Friday academic obligations."],
    ["undercurrent — 1st-Year MFA Show", "Event · Exhibitions", "../html/calendar.html?date=2026-11-22", "November 22 2026 Green Hall Gallery, 1156 Chapel St. Interdisciplinary Public First-year MFA group exhibition on view at Green Hall Gallery."],
    ["Undergrad Fall Thesis", "Event · Exhibitions", "../html/calendar.html?date=2026-11-22", "November 22 2026 32 Edgewood Gallery Undergraduate Public Undergraduate Art majors fall thesis exhibition on view at 32 Edgewood Gallery through Dec"],
    ["undercurrent — 1st-Year MFA Show", "Event · Exhibitions", "../html/calendar.html?date=2026-11-23", "November 23 2026 Green Hall Gallery, 1156 Chapel St. Interdisciplinary Public First-year MFA group exhibition on view at Green Hall Gallery."],
    ["Classes resume", "Event · Academic Calendar", "../html/calendar.html?date=2026-11-30", "November 30 2026 All Departments Interdisciplinary SoA Community Fall term classes resume following November recess."],
    ["All-School Town Hall", "Event · Events", "../html/calendar.html?date=2026-12-01", "December 1 2026 1156 Chapel St. Interdisciplinary SoA Community Town Halls All-school town hall gathering for students, faculty, and administration."],
    ["Open Drawing", "Event · Events", "../html/calendar.html?date=2026-12-02", "December 2 2026 1156 Chapel St. Painting & Printmaking SoA Community Workshops Open studio figure and observational drawing session."],
    ["Regina José Galindo", "Event · Events", "../html/calendar.html?date=2026-12-03", "December 3 2026 Yale School of Art Sculpture Public Artist Lectures Visiting artist lecture by Guatemalan performance and visual artist Regina José Galindo."],
    ["Last day to withdraw from a course; Fall-term classes end; Reading period begins", "Event · Deadlines", "../html/calendar.html?date=2026-12-11", "December 11 2026 All Departments Interdisciplinary SoA Community Conclusion of Fall 2026 classes and start of reading period."],
    ["Critiques and examinations begin", "Event · Events", "../html/calendar.html?date=2026-12-15", "December 15 2026 All Departments Interdisciplinary Department Only MFA Crits End-of-term final studio critiques and examinations begin across all programs."],
    ["Critiques and examinations end; Winter recess begins", "Event · Academic Calendar", "../html/calendar.html?date=2026-12-22", "December 22 2026 All School Interdisciplinary SoA Community Conclusion of Fall 2026 term; Winter recess begins."],
    ["Closing date for submission of applications for admission", "Event · Deadlines", "../html/calendar.html?date=2027-01-10", "January 10 2027 Online Admissions Portal Interdisciplinary Public Final deadline to submit MFA applications for admission."],
    ["Martin Luther King, Jr. Day; classes do not meet; offices closed", "Event · Academic Calendar", "../html/calendar.html?date=2027-01-18", "January 18 2027 All School Interdisciplinary SoA Community University holiday observing Martin Luther King, Jr. Day."],
    ["Spring-term classes begin", "Event · Academic Calendar", "../html/calendar.html?date=2027-01-19", "January 19 2027 All Departments Interdisciplinary SoA Community First day of Spring 2027 classes across all School of Art programs."],
    ["Spring 2027 Thesis Exhibition: Painting & Printmaking Group 1", "Event · Exhibitions", "../html/calendar.html?date=2027-01-23", "January 23 2027 Green Hall Gallery, 1156 Chapel St. Painting & Printmaking Public First graduating MFA thesis exhibition in Painting & Printmaking (on view Jan 23 – Feb 2,"],
    ["Friday classes do not meet; Monday classes meet instead; Last day to add a course", "Event · Deadlines", "../html/calendar.html?date=2027-01-29", "January 29 2027 All Departments Interdisciplinary SoA Community Monday schedule runs on Friday; final day to add a Spring 2027 course with permission of r"],
    ["Public Reception: Painting & Printmaking Group 1 Thesis Exhibition", "Event · Events", "../html/calendar.html?date=2027-01-29", "January 29 2027 Green Hall Gallery, 1156 Chapel St. Painting & Printmaking Public Receptions Public opening reception for Painting & Printmaking Group 1 MFA thesis candidates."],
    ["Spring 2027 Thesis Exhibition: Painting & Printmaking Group 2", "Event · Exhibitions", "../html/calendar.html?date=2027-02-10", "February 10 2027 Green Hall Gallery, 1156 Chapel St. Painting & Printmaking Public Second graduating MFA thesis exhibition in Painting & Printmaking (on view Feb 10 – Feb 21"],
    ["Public Reception: Painting & Printmaking Group 2 Thesis Exhibition", "Event · Events", "../html/calendar.html?date=2027-02-19", "February 19 2027 Green Hall Gallery, 1156 Chapel St. Painting & Printmaking Public Receptions Public reception celebrating Painting & Printmaking Group 2 MFA thesis candidates."],
    ["Spring 2027 Thesis Exhibition: Sculpture Group 1", "Event · Exhibitions", "../html/calendar.html?date=2027-02-28", "February 28 2027 Green Hall Gallery, 1156 Chapel St. Sculpture Public First graduating MFA thesis exhibition in Sculpture (on view Feb 28 – Mar 11, 2027)."],
    ["Jessica Dickinson", "Event · Events", "../html/calendar.html?date=2027-03-04", "March 4 2027 Yale School of Art Painting & Printmaking Public Artist Lectures Spring 2027 Visiting Artist Lecture by painter Jessica Dickinson."],
    ["Midterm; Last day to withdraw without transcript notation; Spring recess begins", "Event · Deadlines", "../html/calendar.html?date=2027-03-05", "March 5 2027 All Departments Interdisciplinary SoA Community Spring 2027 midterm deadline; Spring recess begins after last academic obligation."],
    ["Public Reception: Sculpture Group 1 Thesis Exhibition", "Event · Events", "../html/calendar.html?date=2027-03-05", "March 5 2027 Green Hall Gallery, 1156 Chapel St. Sculpture Public Receptions Public reception for Sculpture Group 1 MFA thesis exhibition."],
    ["Spring 2027 Thesis Exhibition: Sculpture Group 2", "Event · Exhibitions", "../html/calendar.html?date=2027-03-18", "March 18 2027 Green Hall Gallery, 1156 Chapel St. Sculpture Public Second graduating MFA thesis exhibition in Sculpture (on view Mar 18 – Mar 29, 2027)."],
    ["Classes resume", "Event · Academic Calendar", "../html/calendar.html?date=2027-03-22", "March 22 2027 All Departments Interdisciplinary SoA Community Spring 2027 classes resume following Spring recess."],
    ["Public Reception: Sculpture Group 2 Thesis Exhibition", "Event · Events", "../html/calendar.html?date=2027-03-25", "March 25 2027 Green Hall Gallery, 1156 Chapel St. Sculpture Public Receptions Public reception for Sculpture Group 2 MFA thesis exhibition."],
    ["Spring 2027 Thesis Exhibition: Graphic Design", "Event · Exhibitions", "../html/calendar.html?date=2027-04-05", "April 5 2027 Green Hall Gallery, 1156 Chapel St. Graphic Design Public Graduating MFA thesis exhibition in Graphic Design (on view Apr 5 – Apr 16, 2027)."],
    ["Spring 2027 Open Studios (Day 1)", "Event · Events", "../html/calendar.html?date=2027-04-10", "April 10 2027 1156 Chapel St., 353 Crown St. & 36 Edgewood Ave Interdisciplinary Public Community Events Annual School of Art Open Studios across all MFA buildings (April 10–11, 2027)."],
    ["Spring 2027 Open Studios (Day 2)", "Event · Events", "../html/calendar.html?date=2027-04-11", "April 11 2027 1156 Chapel St., 353 Crown St. & 36 Edgewood Ave Interdisciplinary Public Community Events Second day of School of Art Open Studios across all MFA departments."],
    ["Public Reception: Graphic Design Thesis Exhibition", "Event · Events", "../html/calendar.html?date=2027-04-16", "April 16 2027 Green Hall Gallery, 1156 Chapel St. Graphic Design Public Receptions Closing public reception celebrating Graphic Design MFA thesis candidates."],
    ["Spring 2027 Undergraduate Thesis Exhibition", "Event · Exhibitions", "../html/calendar.html?date=2027-04-23", "April 23 2027 Green Hall Gallery, 1156 Chapel St. Undergraduate Public Senior Yale College Art majors thesis exhibition (on view Apr 23 – May 3, 2027)."],
    ["Last day to withdraw from a course; Spring-term classes end; Reading period begins", "Event · Deadlines", "../html/calendar.html?date=2027-04-30", "April 30 2027 All Departments Interdisciplinary SoA Community Final day of Spring 2027 classes and start of reading period."],
    ["Public Reception: Undergraduate Thesis Exhibition", "Event · Events", "../html/calendar.html?date=2027-04-30", "April 30 2027 Green Hall Gallery, 1156 Chapel St. Undergraduate Public Receptions Public reception celebrating graduating undergraduate Art majors."],
    ["Spring Critiques and examinations begin", "Event · Events", "../html/calendar.html?date=2027-05-05", "May 5 2027 All Departments Interdisciplinary Department Only MFA Crits End-of-year final studio critiques and examinations begin across all departments."],
    ["Spring 2027 Thesis Exhibition: Photography", "Event · Exhibitions", "../html/calendar.html?date=2027-05-10", "May 10 2027 Green Hall Gallery, 1156 Chapel St. Photography Public Graduating MFA thesis exhibition in Photography (on view May 10 – May 25, 2027)."],
    ["Critiques and examinations end; Summer recess begins", "Event · Academic Calendar", "../html/calendar.html?date=2027-05-12", "May 12 2027 All School Interdisciplinary SoA Community Conclusion of Spring 2027 critiques and exams; Summer recess begins."],
    ["Public Reception: Photography Thesis Exhibition", "Event · Events", "../html/calendar.html?date=2027-05-14", "May 14 2027 Green Hall Gallery, 1156 Chapel St. Photography Public Receptions Public reception celebrating Photography MFA thesis candidates."],
    ["University Commencement", "Event · Academic Calendar", "../html/calendar.html?date=2027-05-24", "May 24 2027 Yale University Old Campus & Chapel St. Interdisciplinary Yale Community 326th Yale University Commencement and School of Art diploma ceremony."],
    ["Galleries", "Facilities", "../html/facilities.html", "facility studio workshop"],
    ["Fabrication & Production", "Facilities", "../html/facilities.html", "facility studio workshop"],
    ["Digital Equipment & Support", "Facilities", "../html/facilities.html", "facility studio workshop"],
    ["Archives", "Facilities", "../html/facilities.html", "facility studio workshop"],
    ["Departmental Shops & Labs", "Facilities", "../html/facilities.html", "facility studio workshop"],
    ["Administration", "Facilities", "../html/facilities.html", "facility studio workshop"]
];

const fullSearchIndex = siteIndex
    .map((item) => ({ title: item.title, category: item.category, url: item.url, keywords: item.keywords, isPage: true }))
    .concat(siteContentIndex.map(([title, category, url, keywords]) => ({ title, category, url, keywords, isPage: false })));

function foldSearchText(value) {
    return String(value || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

function searchSiteIndex(rawQuery, limit = 8) {
    const query = foldSearchText(rawQuery).trim();
    const terms = query.split(/\s+/).filter(Boolean);
    if (!terms.length) return [];

    const scored = [];
    for (const item of fullSearchIndex) {
        if (!item._t) {
            item._t = foldSearchText(item.title);
            item._c = foldSearchText(item.category);
            item._k = foldSearchText(item.keywords);
        }
        const haystack = `${item._t} ${item._c} ${item._k}`;
        if (!terms.every((term) => haystack.includes(term))) continue;

        let score = item.isPage ? 5 : 0;
        if (item._t === query) score += 100;
        else if (item._t.startsWith(query)) score += 40;
        else if (item._t.includes(query)) score += 25;
        for (const term of terms) {
            if (item._t.includes(term)) score += 10;
            if (item._c.includes(term)) score += 4;
            if (item._k.includes(term)) score += 1;
        }
        scored.push({ item, score });
    }

    scored.sort((a, b) => b.score - a.score || a.item.title.localeCompare(b.item.title));
    return scored.slice(0, limit).map((entry) => entry.item);
}

// ==========================================================================
// Search Drawer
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

        const query = rawValue.trim();
        if (!query) {
            searchResults.innerHTML = '';
            return;
        }

        const matches = searchSiteIndex(query);

        searchResults.innerHTML = matches.length
            ? matches.map(m => `<li><a href="${escapeHtml(m.url)}"><strong>${escapeHtml(m.title)}</strong><span>${escapeHtml(m.category)} →</span></a></li>`).join('')
            : `<li class="search-empty">No results found for "${escapeHtml(rawValue)}"</li>`;
    });

    searchClear.addEventListener('click', () => {
        resetSearchState();
        searchInput.focus();
    });
}

// ==========================================================================
// Mobile Navigation Drawer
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
// Desktop Dropdowns & Footer Accordions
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
// Global Event Listeners & Utilities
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