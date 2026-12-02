const FACILITY_COLLECTIONS = {
    galleries: {
        label: 'Galleries',
        count: 3,
        items: [
            {
                src: '../assets/gh-gallery.webp',
                alt: 'Green Hall Gallery',
                name: 'Green Hall Gallery',
                address: '1156 Chapel Street',
                hours: 'Monday–Sunday: 12:00 AM–4:00 AM ET'
            },
            {
                src: '../assets/eg.webp',
                alt: '32 Edgewood Gallery',
                name: '32 Edgewood Gallery',
                address: '32 Edgewood Avenue',
                hours: 'Hours vary by exhibition. Please see the calendar for details.'
            },
            {
                src: '../assets/63-audubon.webp',
                alt: '63 Audubon Gallery',
                name: '63 Audubon Gallery',
                address: '63 Audubon Street, New Haven',
                hours: 'Exhibitions and events at 63 Audubon are free and open to the public.'
            },
        ]
    },
    fabrication: {
        label: 'Fabrication & Production',
        count: 7,
        items: [
            {
                src: '../assets/fabrication-shop.webp',
                alt: 'Fabrication Shop',
                name: 'Fabrication Shop',
                address: '36 Edgewood Avenue, Room 110',
                hours: ['Monday–Thursday: 10:00 PM–9:00 AM ET', 'Friday: 11:00 PM–9:00 AM ET', 'Saturday–Sunday: 1:00–9:00 AM ET'],
            },
            {
                src: '../assets/printing.webp',
                alt: 'Printing',
                name: 'Printing',
                address: 'Various locations in Green Hall, 353 Crown St., & 36 Edgewood Ave.',
                hours: '24 hours a day for students who have completed the required training.',
            },
            {
                src: '../assets/3d-printing.webp',
                alt: '3D Printing',
                name: '3D Printing',
                hours: '24 hours a day for MFA students who have completed the required training.'
            },
            {
                src: '../assets/printshop.webp',
                alt: 'Printshop',
                name: 'Printshop',
                address: '353 Crown Street',
                floor: 'Basement Floor, Room C14',
                hours: ['Monday: 6:00 AM–12:00 PM ET', 'Tuesday–Thursday: 12:00 AM–12:00 PM ET', 'Friday: 12:00 AM–6:00 AM ET', 'Saturday: Closed', 'Sunday: 12:00 AM–10:00 AM ET'],
            },
            {
                src: '../assets/laser-lab.webp',
                alt: 'Laser Lab',
                name: 'Laser Lab',
                address: 'Basement floor, Room 20',
                floor: 'Basement',
                hours: 'Consult the Laser Lab Sign-Up Sheet on the Digital Media Labs Hub.'
            },
            {
                src: '../assets/eps.webp',
                alt: 'Edgewood Production Studio',
                name: 'Edgewood Production Studio',
                address: '36 Edgewood Avenue',
                floor: 'Basement Floor, Room 17',
                hours: 'Monday–Sunday: 6:00 PM–12:00 PM ET'
            },
            {
                src: '../assets/crown-spray-booth.webp',
                alt: 'Crown Spray Booth',
                name: 'Crown Spray Booth',
                address: '353 Crown Street',
                floor: 'Second Floor, Room C207',
                hours: 'Monday–Friday: Closed'
            },
        ]
    },
    digital: {
        label: 'Digital Equipment & Support',
        count: 2,
        items: [
            {
                src: '../assets/dto.webp',
                alt: 'Digital Technology Office',
                name: 'Digital Technology Office',
                address: '1156 Chapel Street, Room 208',
                hours: 'Weekdays During Term-Time: 8:00 AM–5:00 PM ET'
            },
            {
                src: '../assets/equipment.webp',
                alt: 'Equipment Loan Office',
                name: 'Equipment Loan Office',
                address: '1156 Chapel Street, Room 215',
                hours: ['Monday–Friday: 1:00–4:00 AM ET', 'Saturday–Sunday: Closed'],
            },
        ]
    },
    archives: {
        label: 'Archives',
        count: 1,
        items: [
            {
                src: '../assets/rmlc.webp',
                alt: 'Ralph Mayer Learning Center',
                name: 'Ralph Mayer Learning Center',
                hours: 'By appointment only.'
            },
        ]
    },
    shops: {
        label: 'Departmental Shops & Labs',
        count: 2,
        items: [
            {
                src: '../assets/all-school-lab.webp',
                alt: 'All School Computer Labs',
                name: 'All School Computer Labs',
                address: '1156 Chapel Street, Room 209 + 215B',
                floor: '36 Edgewood Avenue, Room 412',
                hours: '24 hours a day for students who have completed the required training.'
            },
            {
                src: '../assets/photography-lab.webp',
                alt: 'Photography Lab',
                name: 'Photography Lab',
                address: ['Green Hall', '1156 Chapel Street, Ground Floor', 'Photography Lab (G19)', 'Darkrooms (G11, G12)'],
                hours: ['Monday–Thursday: 10:00 PM–11:00 AM ET', 'Friday–Saturday: Closed', 'Sunday: 12:00 PM–11:00 AM ET'],
            },
            {
                src: '../assets/equipment.webp',
                alt: 'Darkroom Equipment Checkout',
                name: 'Darkroom Equipment Checkout',
                address: '1156 Chapel Street, Basement',
                hours: 'Hours subject to change.'
            },
        ]
    },
    administration: {
        label: 'Administration',
        count: 1,
        items: [
            {
                src: '../assets/communications-office.webp',
                alt: 'Communications Office',
                name: 'Communications Office',
                address: '1156 Chapel Street, Room 208',
                hours: 'Open Monday through Friday during business hours.'
            },
        ]
    }
};

function escapeFacilityHtml(str) {
    return String(str ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

function buildCategoryItems(key) {
    const col = FACILITY_COLLECTIONS[key];
    if (!col) return [];

    if (Array.isArray(col.items) && col.items.length) {
        return col.items.map((item) => ({
            category: col.label,
            ...item
        }));
    }

    return Array.from({ length: col.count }, (_, idx) => {
        const meta = col.facilityTemplate(idx + 1, col.count);
        return {
            category: col.label,
            src: col.placeholderPrefix,
            alt: meta.name || `${col.label} ${idx + 1} of ${col.count}`,
            ...meta
        };
    });
}

function getAllFacilityItems() {
    return Object.keys(FACILITY_COLLECTIONS).flatMap((key) => buildCategoryItems(key));
}

// Turns a single value or a list into a clean list of non-empty lines
function toLineList(value) {
    return (Array.isArray(value) ? value : [value])
        .map((line) => String(line ?? '').trim())
        .filter(Boolean);
}

function renderFacilityCaption(containerEl, item, showCategory) {
    if (!containerEl || !item) return;

    const placeLines = toLineList(item.floor ?? item.location);
    const addressLines = toLineList(item.address);
    const hoursLines = toLineList(item.hours);

    containerEl.classList.add('is-facility-caption');
    containerEl.innerHTML = [
        showCategory && item.category ? `<span class="facility-cap-category">${escapeFacilityHtml(item.category)}</span>` : '',
        item.name ? `<span class="facility-cap-name">${escapeFacilityHtml(item.name)}</span>` : '',
        ...placeLines.map((line) => `<span class="facility-cap-line">${escapeFacilityHtml(line)}</span>`),
        ...addressLines.map((line) => `<span class="facility-cap-line">${escapeFacilityHtml(line)}</span>`),
        hoursLines.length
            ? `<span class="facility-cap-hours">${hoursLines.map((line) => `<span class="facility-cap-hours-line">${escapeFacilityHtml(line)}</span>`).join('')}</span>`
            : ''
    ].join('');
}

function initFacilitiesShowcase() {
    const showcase = document.getElementById('facilities-gallery-showcase');
    if (!showcase) return;

    const categoryKeys = Object.keys(FACILITY_COLLECTIONS);
    const tabsContainer = showcase.querySelector('.gallery-tabs');
    const slidesContainer = showcase.querySelector('.gallery-slides');
    const metaEl = showcase.querySelector('.gallery-meta');
    const metaLabelEl = showcase.querySelector('.meta-label');
    const metaCounterEl = showcase.querySelector('.meta-counter');
    const captionEl = showcase.querySelector('.gallery-caption');
    const prevBtn = showcase.querySelector('[data-gallery-prev]');
    const nextBtn = showcase.querySelector('[data-gallery-next]');

    const lightbox = document.getElementById('facility-lightbox');
    const lightboxMedia = lightbox?.querySelector('.program-lightbox-media');
    const lightboxCaption = document.getElementById('facility-lightbox-caption');
    const lightboxCounter = document.getElementById('facility-lightbox-counter');
    const lightboxClose = document.getElementById('facility-lightbox-close');
    const lightboxPrev = document.getElementById('facility-lightbox-prev');
    const lightboxNext = document.getElementById('facility-lightbox-next');

    let activeKey = 'all';
    let currentItems = [];
    let currentIndex = 0;
    let lastFocusedEl = null;
    let touchStartX = 0;

    function getFilterTabs() {
        const allItems = getAllFacilityItems();
        return [
            { key: 'all', label: 'All Facilities', count: allItems.length },
            ...categoryKeys.map((key) => {
                const col = FACILITY_COLLECTIONS[key];
                const total = Array.isArray(col.items) && col.items.length ? col.items.length : col.count;
                return { key, label: col.label, count: total };
            })
        ];
    }

    function renderTabs() {
        if (!tabsContainer) return;
        tabsContainer.innerHTML = getFilterTabs().map((tab) => {
            const isActive = tab.key === activeKey;
            return `
                <button
                    type="button"
                    class="gallery-tab${isActive ? ' active' : ''}"
                    data-collection="${tab.key}"
                    aria-pressed="${String(isActive)}">
                    <span>${escapeFacilityHtml(tab.label)}</span>
                    <span class="gallery-tab-count">${tab.count}</span>
                </button>
            `;
        }).join('');
    }

    function mountCollectionImages(key) {
        activeKey = key;
        currentItems = key === 'all' ? getAllFacilityItems() : buildCategoryItems(key);

        const buildImgs = (className) => currentItems.map((item, idx) => `
            <img
                class="${className}${idx === 0 ? ' active' : ''}"
                src="${item.src}"
                alt="${escapeFacilityHtml(item.alt)}"
            />
        `).join('');

        if (slidesContainer) slidesContainer.innerHTML = buildImgs('gallery-slide');
        if (lightboxMedia) lightboxMedia.innerHTML = buildImgs('');
    }

    function setSlide(index) {
        if (!currentItems.length) return;
        currentIndex = (index + currentItems.length) % currentItems.length;

        const current = currentItems[currentIndex];
        const activeLabel = activeKey === 'all' ? current.category : FACILITY_COLLECTIONS[activeKey].label;
        const counterText = `${currentIndex + 1} of ${currentItems.length}`;
        const hasMultiple = currentItems.length > 1;

        slidesContainer?.querySelectorAll('.gallery-slide').forEach((img, idx) => {
            img.classList.toggle('active', idx === currentIndex);
        });

        lightboxMedia?.querySelectorAll('img').forEach((img, idx) => {
            img.classList.toggle('active', idx === currentIndex);
        });

        if (prevBtn) prevBtn.disabled = !hasMultiple;
        if (nextBtn) nextBtn.disabled = !hasMultiple;

        if (metaLabelEl) metaLabelEl.textContent = activeLabel;
        if (metaCounterEl) metaCounterEl.textContent = counterText;
        metaEl?.setAttribute('aria-label', `${activeLabel} ${counterText}`);
        renderFacilityCaption(captionEl, current, false);

        if (lightboxCounter) lightboxCounter.textContent = `${activeLabel} · ${counterText}`;
        renderFacilityCaption(lightboxCaption, current, false);
    }

    function openLightbox() {
        if (!lightbox) return;
        lastFocusedEl = document.activeElement;
        setSlide(currentIndex);
        lightbox.classList.add('open');
        lightbox.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
        lightboxClose?.focus();
    }

    function closeLightbox() {
        if (!lightbox) return;
        lightbox.classList.remove('open');
        lightbox.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
        lastFocusedEl?.focus();
    }

    tabsContainer?.addEventListener('click', (e) => {
        const tab = e.target.closest('.gallery-tab');
        const nextKey = tab?.dataset.collection;
        if (!nextKey || nextKey === activeKey) return;

        mountCollectionImages(nextKey);
        renderTabs();
        setSlide(0);
    });

    prevBtn?.addEventListener('click', (e) => {
        e.stopPropagation();
        if (currentItems.length > 1) setSlide(currentIndex - 1);
    });

    nextBtn?.addEventListener('click', (e) => {
        e.stopPropagation();
        if (currentItems.length > 1) setSlide(currentIndex + 1);
    });

    slidesContainer?.addEventListener('click', openLightbox);
    slidesContainer?.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            openLightbox();
        }
    });

    lightboxClose?.addEventListener('click', closeLightbox);
    lightbox?.querySelector('[data-lightbox-close]')?.addEventListener('click', closeLightbox);
    lightboxPrev?.addEventListener('click', () => {
        if (currentItems.length > 1) setSlide(currentIndex - 1);
    });
    lightboxNext?.addEventListener('click', () => {
        if (currentItems.length > 1) setSlide(currentIndex + 1);
    });

    lightbox?.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    lightbox?.addEventListener('touchend', (e) => {
        if (currentItems.length <= 1) return;
        const deltaX = e.changedTouches[0].screenX - touchStartX;
        if (Math.abs(deltaX) > 40) {
            setSlide(deltaX < 0 ? currentIndex + 1 : currentIndex - 1);
        }
    }, { passive: true });

    document.addEventListener('keydown', (e) => {
        if (!lightbox?.classList.contains('open')) return;
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowLeft' && currentItems.length > 1) setSlide(currentIndex - 1);
        if (e.key === 'ArrowRight' && currentItems.length > 1) setSlide(currentIndex + 1);
    });

    mountCollectionImages(activeKey);
    renderTabs();
    setSlide(0);
}

// ==========================================================================
// Live Open & Closed Status Board (Evaluated in New Haven ET)
// ==========================================================================

// ==========================================================================
// Open / Closed status
// The status is worked out from each facility's own "hours" text, in New Haven
// time (ET). getNewHavenNow() lives in script.js and is shared by the whole site.
//
// Understood formats (one string, or a list of strings):
//   'Monday–Sunday: 12:00 PM–4:00 PM ET'        days + time range
//   'Tuesday–Thursday: 10:00 PM–9:00 AM ET'     ranges that run past midnight
//   'Saturday–Sunday: 1:00–9:00 AM ET'          first time without AM/PM
//   'Weekdays: 8:00 AM–5:00 PM ET'              Weekdays / Weekends / Daily also work
//   'Saturday: Closed'                          closed all day
//   '24 hours a day for ...'                    always open
//   'Open Monday through Friday during business hours.'   (9:00 AM–5:00 PM)
// Anything else ("Hours vary by exhibition...") is shown as "Hours vary".
// ==========================================================================

const DAY_INDEX = { sun: 0, mon: 1, tue: 2, wed: 3, thu: 4, fri: 5, sat: 6 };
const DAY_PATTERN = /\b(sun|mon|tue|wed|thu|fri|sat)(?:(?:es|ne|r|ur)?s?day|rs?|s)?\b\.?/gi;
const TIME_RANGE_PATTERN = /(\d{1,2})(?::(\d{2}))?\s*(a\.?m\.?|p\.?m\.?)?\s*(?:–|—|‒|-|\bto\b)\s*(\d{1,2})(?::(\d{2}))?\s*(a\.?m\.?|p\.?m\.?)/gi;
const RANGE_CONNECTOR = /^\s*(?:–|—|‒|-|to|through|thru|until)\s*$/i;

function extractDays(text) {
    const tokens = [...text.matchAll(DAY_PATTERN)].map((m) => ({
        day: DAY_INDEX[m[1].toLowerCase()],
        start: m.index,
        end: m.index + m[0].length
    }));

    const days = new Set();

    // Group words: "Weekdays", "Weekends", "Daily"
    if (/\bweekdays?\b/i.test(text)) [1, 2, 3, 4, 5].forEach((d) => days.add(d));
    if (/\bweekends?\b/i.test(text)) [0, 6].forEach((d) => days.add(d));
    if (/\b(?:daily|every day|seven days)\b/i.test(text)) [0, 1, 2, 3, 4, 5, 6].forEach((d) => days.add(d));

    for (let i = 0; i < tokens.length; i += 1) {
        const current = tokens[i];
        const next = tokens[i + 1];
        if (next && RANGE_CONNECTOR.test(text.slice(current.end, next.start))) {
            // A range such as Monday–Friday (it may wrap past Saturday, e.g. Friday–Monday)
            for (let d = current.day; ; d = (d + 1) % 7) {
                days.add(d);
                if (d === next.day) break;
            }
            i += 1;
        } else {
            days.add(current.day);
        }
    }
    return [...days];
}

function toMinutes(hour, minute, meridiem) {
    let h = Number(hour) % 12;
    if (meridiem && meridiem.toLowerCase().startsWith('p')) h += 12;
    return h * 60 + Number(minute || 0);
}

function extractTimeRanges(text) {
    return [...text.matchAll(TIME_RANGE_PATTERN)].map((m) => {
        const endMeridiem = m[6];
        let open = toMinutes(m[1], m[2], m[3] || endMeridiem);
        const close = toMinutes(m[4], m[5], endMeridiem);

        // "11:00–1:00 PM": the start only works as AM
        if (!m[3] && open >= close && open >= 12 * 60) open -= 12 * 60;

        let end = close;
        if (end <= open) end += 24 * 60; // runs past midnight (equal times = all day)
        return { open, close: end };
    });
}

function parseHoursLine(line) {
    const text = String(line ?? '')
        .replace(/\bnoon\b/gi, '12:00 PM')
        .replace(/\bmidnight\b/gi, '12:00 AM')
        .trim();

    if (/\b24[\s-]*(?:hours?|hrs?)\b|\b24\s*\/\s*7\b|\baround the clock\b/i.test(text)) {
        return { known: true, always: true, slots: [] };
    }

    const days = extractDays(text);
    const ranges = extractTimeRanges(text);

    if (ranges.length) {
        const slotDays = days.length ? days : [0, 1, 2, 3, 4, 5, 6];
        return { known: true, always: false, slots: ranges.map((r) => ({ days: slotDays, open: r.open, close: r.close })) };
    }

    if (days.length && /\bclosed\b/i.test(text)) {
        return { known: true, always: false, slots: [] }; // closed on those days
    }

    if (/\bbusiness hours\b/i.test(text)) {
        return { known: true, always: false, slots: [{ days: days.length ? days : [1, 2, 3, 4, 5], open: 9 * 60, close: 17 * 60 }] };
    }

    return { known: false, always: false, slots: [] };
}

const scheduleCache = new WeakMap();

function parseFacilityHours(item) {
    if (scheduleCache.has(item)) return scheduleCache.get(item);

    const schedule = { known: false, always: false, slots: [] };
    toLineList(item.hours).forEach((line) => {
        const parsed = parseHoursLine(line);
        schedule.known = schedule.known || parsed.known;
        schedule.always = schedule.always || parsed.always;
        schedule.slots.push(...parsed.slots);
    });

    scheduleCache.set(item, schedule);
    return schedule;
}

// Returns 'open', 'closed' or 'varies' (no times given, so it cannot be worked out)
function getFacilityStatus(item, etNow) {
    const schedule = parseFacilityHours(item);
    if (schedule.always) return 'open';
    if (!schedule.known) return 'varies';

    const WEEK = 7 * 24 * 60;
    const nowInWeek = etNow.day * 24 * 60 + etNow.minutesSinceMidnight;

    const isOpen = schedule.slots.some((slot) => slot.days.some((day) => {
        const start = day * 24 * 60 + slot.open;
        const end = day * 24 * 60 + slot.close;
        // The second check covers ranges that run from Saturday night into Sunday
        return (nowInWeek >= start && nowInWeek < end) || (nowInWeek + WEEK >= start && nowInWeek + WEEK < end);
    }));

    return isOpen ? 'open' : 'closed';
}

function initFacilitiesStatusBoard() {
    const gridEl = document.getElementById('facility-status-grid');
    const clockEl = document.getElementById('facility-et-clock');
    const pills = document.querySelectorAll('[data-status-filter]');
    if (!gridEl) return;

    let activeFilter = 'all';

    const STATUS_LABELS = { open: 'Open', closed: 'Closed', varies: 'Hours vary' };

    // "Floor / room" and address lines; the dot only appears when both exist
    function buildLocationHtml(item) {
        const placeLines = toLineList(item.floor ?? item.location);
        const addressLines = toLineList(item.address);

        const lines = placeLines.length === 1 && addressLines.length === 1
            ? [`${placeLines[0]} · ${addressLines[0]}`]
            : [...placeLines, ...addressLines];

        if (!lines.length) return '';
        return `<p class="facility-status-loc">${lines.map((line) => `<span class="facility-loc-line">${escapeFacilityHtml(line)}</span>`).join('')}</p>`;
    }

    function buildHoursHtml(item) {
        const lines = toLineList(item.hours);
        if (!lines.length) return '';
        return `<p class="facility-status-hours">${lines.map((line) => `<span class="facility-hours-line">${escapeFacilityHtml(line)}</span>`).join('')}</p>`;
    }

    function renderBoard() {
        const etNow = getNewHavenNow();

        const allFacilities = getAllFacilityItems().map((item) => ({
            ...item,
            status: getFacilityStatus(item, etNow)
        }));

        const openCount = allFacilities.filter((f) => f.status === 'open').length;
        const closedCount = allFacilities.filter((f) => f.status === 'closed').length;
        const variesCount = allFacilities.length - openCount - closedCount;

        if (clockEl) {
            clockEl.textContent = `New Haven Time (ET): ${etNow.formattedClock}`
                + (variesCount ? ` · ${variesCount} with variable hours` : '');
        }

        const allCountEl = document.getElementById('status-count-all');
        const openCountEl = document.getElementById('status-count-open');
        const closedCountEl = document.getElementById('status-count-closed');
        if (allCountEl) allCountEl.textContent = allFacilities.length;
        if (openCountEl) openCountEl.textContent = openCount;
        if (closedCountEl) closedCountEl.textContent = closedCount;

        const filtered = allFacilities.filter((item) => {
            if (activeFilter === 'open') return item.status === 'open';
            if (activeFilter === 'closed') return item.status === 'closed';
            return true;
        });

        gridEl.innerHTML = filtered.map((item) => `
            <article class="facility-status-card">
                <div>
                    <div class="facility-status-top">
                        <span class="facility-status-cat">${escapeFacilityHtml(item.category)}</span>
                        <span class="status-badge is-${item.status}">
                            <span class="status-dot is-${item.status}" aria-hidden="true"></span>
                            ${STATUS_LABELS[item.status]}
                        </span>
                    </div>
                    <h3 class="facility-status-name">${escapeFacilityHtml(item.name)}</h3>
                    ${buildLocationHtml(item)}
                </div>
                ${buildHoursHtml(item)}
            </article>
        `).join('');
    }

    pills.forEach((pill) => {
        pill.addEventListener('click', () => {
            activeFilter = pill.dataset.statusFilter || 'all';
            pills.forEach((btn) => {
                const isSelected = btn === pill;
                btn.classList.toggle('active', isSelected);
                btn.setAttribute('aria-pressed', String(isSelected));
            });
            renderBoard();
        });
    });

    renderBoard();
    setInterval(renderBoard, 60000);
}

document.addEventListener('DOMContentLoaded', () => {
    initFacilitiesShowcase();
    initFacilitiesStatusBoard();
});