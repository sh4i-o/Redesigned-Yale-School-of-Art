// ==========================================================================
// Programs Pages Interactive Controller (Overview + All 5 Program Tracks)
// ==========================================================================

const PROGRAM_GALLERIES = {
    overview: {
        collections: {
            intro: {
                label: 'Overview',
                count: 5,
                items: [
                    { 
                        src: '../assets/beyond-the-classroom.webp',
                        alt: 'Beyond the Classroom',
                        name: ['Beyond the Classroom', 'Programs Abroad Show', 'November 2–6, 2026'],
                    },
                    {
                        src: '../assets/as-it-happens.webp',
                        alt: 'As It Happens',
                        name: ['As It Happens...', 'Undergraduate Exhibition', 'October 17–November 1, 2026'],
                    },
                    {
                        src: '../assets/devo-alchemy-2.webp',
                        alt: 'Devotional Alchemy',
                        name: ['Devotional Alchemy', 'Connecticut Group Show', 'October 10–November 19, 2026'],
                    },
                    {
                        src: '../assets/roma-publications.webp',
                        alt: 'Roma Publications 1-524',
                        name: ['Roma Publications 1-524', 'Graphic Design Visiting Artist Show', 'September 29–October 15, 2026'],
                    },
                    {
                        src: '../assets/overcurrent.webp',
                        alt: 'Overcurrent',
                        name: ['Overcurrent', '2nd-Year MFA Show', 'September 19–October 4, 2026'],
                    },
                ]
            },
            exhibitions: {
                label: 'Exhibitions',
                count: 10,
                items: [
                    { 
                        src: '../assets/subsequent.webp',
                        alt: 'Subsequent',
                        name: ['Subsequent', 'Undergraduate Senior Projects \'25–\'26 Part II', 'November 23–December 8, 2026'],
                    },
                    { 
                        src: '../assets/undercurrent.gif',
                        alt: 'undercurrent',
                        name: ['undercurrent', '1st-Year MFA Show', 'November 14–December 6, 2026'],
                    },
                    { 
                        src: '../assets/beyond-the-classroom.webp',
                        alt: 'Beyond the Classroom',
                        name: ['Beyond the Classroom', 'Programs Abroad Show', 'November 2–6, 2026'],
                    },
                    {
                        src: '../assets/as-it-happens.webp',
                        alt: 'As It Happens',
                        name: ['As It Happens...', 'Undergraduate Exhibition', 'October 17–November 1, 2026'],
                    },
                    {
                        src: '../assets/devo-alchemy-2.webp',
                        alt: 'Devotional Alchemy',
                        name: ['Devotional Alchemy', 'Connecticut Group Show', 'October 10–November 19, 2026'],
                    },
                    {
                        src: '../assets/roma-publications.webp',
                        alt: 'Roma Publications 1-524',
                        name: ['Roma Publications 1-524', 'Graphic Design Visiting Artist Show', 'September 29–October 15, 2026'],
                    },
                    {
                        src: '../assets/overcurrent.webp',
                        alt: 'Overcurrent',
                        name: ['Overcurrent', '2nd-Year MFA Show', 'September 19–October 4, 2026'],
                    },
                    {
                        src: '../assets/think-tank-2026.webp',
                        alt: 'Think Tank 2026',
                        name: ['Think Tank 2026', 'Gateway Mural and Exhibition', 'September 8–24, 2026'],
                    },
                    {
                        src: '../assets/euphonia.webp',
                        alt: 'euphonia',
                        name: ['euphonia', 'ACES Educational Center for the Arts Multimedia Exhibition', 'June 4–August 20, 2026'],
                    },
                    {
                        src: '../assets/picture-show.webp',
                        alt: 'Picture Show',
                        name: ['Picture Show', 'Thesis Exhibition', 'May 12–20, 2026'],
                    },
                ]
            },
            lectures: {
                label: 'Artist Lectures',
                count: 5,
                items: [
                    { 
                        src: '../assets/dickinson.webp',
                        alt: 'Jessica Dickinson',
                        name: ['Jessica Dickinson', 'Visiting Artist Lecture in Painting & Printmaking', 'March 5, 2027'],
                    },
                    { 
                        src: '../assets/galindo.webp',
                        alt: 'Regina José Galindo',
                        name: ['Regina José Galindo', 'Visiting Artist Lecture in Sculpture', 'December 4, 2026'],
                    },
                    { 
                        src: '../assets/sharlet.webp',
                        alt: 'Jeff Sharlet',
                        name: ['Jeff Sharlet', 'Visiting Artist Lecture in Photography', 'November 18, 2026'],
                    },
                    {
                        src: '../assets/soto.webp',
                        alt: 'Edra Soto',
                        name: ['Edra Soto', 'Visiting Artist Lecture in Sculpture', 'November 13, 2026'],
                    },
                    {
                        src: '../assets/eisenman-zammiello.webp',
                        alt: 'Nicole Eisenman and Craig Zammiello',
                        name: ['Nicole Eisenman and Craig Zammiello', 'An artist-printmaker and master printer in conversation', 'November 12, 2026'],
                    },
                ]
            },
        }
    },
    gd: {
        collections: {
            intro: {
                label: 'Overview',
                count: 4,
                placeholderPrefix: '../assets/gd-atrium.webp',
                captionTemplate: (i, total) =>
                    `Graphic Design MFA studio critiques and cohort workspace at 1156 Chapel Street — Image ${i} of ${total}.`
            },
            exhibitions: {
                label: 'Exhibitions',
                count: 8,
                placeholderPrefix: '../assets/exhibition.webp',
                captionTemplate: (i, total) =>
                    `Graphic Design MFA thesis books, posters, and interactive installations — Exhibition ${i} of ${total}.`
            },
            facilities: {
                label: 'Facilities',
                count: 6,
                items: [
                    {
                        src: '../assets/gh-entrance.webp',
                        alt: 'Green Hall Gallery',
                        name: 'Green Hall Gallery',
                        location: '1st Floor, Green Hall',
                        address: '1156 Chapel Street',
                        hours: 'Mon – Sun: 12 AM – 4 AM ET'
                    },
                    {
                        src: '../assets/studio.webp',
                        alt: 'Graphic Design Studios & Critique Rooms',
                        name: 'Graphic Design Studios & Atrium',
                        location: '3rd & 4th Floors, Green Hall',
                        address: '1156 Chapel Street, New Haven, CT 06511',
                        hours: 'Mon – Sun: 24/7 ID-card student access'
                    },
                    {
                        src: '../assets/studio.webp',
                        alt: 'Print & Bindery Lab',
                        name: 'Print, Risograph & Bookbinding Lab',
                        location: 'Basement & 3rd Floor, Green Hall',
                        address: '1156 Chapel Street, New Haven, CT 06511',
                        hours: 'Mon – Fri: 9:00 AM – 6:00 PM ET (Staffed lab hours)'
                    },
                    {
                        src: '../assets/studio.webp',
                        alt: 'Letterpress & Typesetting Shop',
                        name: 'Letterpress & Typesetting Studio',
                        location: 'Lower Level, Green Hall',
                        address: '1156 Chapel Street, New Haven, CT 06511',
                        hours: 'Mon – Fri: 10:00 AM – 5:00 PM ET'
                    },
                    {
                        src: '../assets/studio.webp',
                        alt: 'Digital Output & Large-Format Plotter Room',
                        name: 'Digital Print & Output Bureau',
                        location: '3rd Floor, Green Hall',
                        address: '1156 Chapel Street, New Haven, CT 06511',
                        hours: 'Mon – Sun: 24/7 ID-card student access'
                    },
                    {
                        src: '../assets/studio.webp',
                        alt: 'Graphic Design Thesis Reading Room',
                        name: 'Graphic Design Resource & Reading Room',
                        location: '4th Floor, Green Hall',
                        address: '1156 Chapel Street, New Haven, CT 06511',
                        hours: 'Mon – Sun: 24/7 ID-card student access'
                    }
                ]
            }
        }
    },
    pp: {
        collections: {
            intro: {
                label: 'Overview',
                count: 4,
                placeholderPrefix: '../assets/pp-interior.webp',
                captionTemplate: (i, total) =>
                    `Painting & Printmaking MFA individual studios and group critique spaces at 353 Crown Street — Image ${i} of ${total}.`
            },
            exhibitions: {
                label: 'Exhibitions',
                count: 18,
                placeholderPrefix: '../assets/exhibition.webp',
                captionTemplate: (i, total) =>
                    `Painting & Printmaking MFA graduate exhibition and open studio installation — Exhibition ${i} of ${total}.`
            },
            facilities: {
                label: 'Facilities',
                count: 9,
                placeholderPrefix: '../assets/studio.webp',
                facilityTemplate: (i) => ({
                    name: `353 Crown Street — Painting & Printmaking Studio Space ${i}`,
                    location: 'Floors 1–4, Crown Street Wing',
                    address: '353 Crown Street, New Haven, CT 06511',
                    hours: 'Mon – Sun: 24/7 ID-card access (Printshops Mon – Fri: 9 AM – 6 PM ET)'
                })
            }
        }
    },
    photography: {
        collections: {
            intro: {
                label: 'Overview',
                count: 4,
                placeholderPrefix: '../assets/sp-interior.webp',
                captionTemplate: (i, total) =>
                    `Photography MFA critique rooms and lens-based practice studios at 36 Edgewood Avenue — Image ${i} of ${total}.`
            },
            exhibitions: {
                label: 'Exhibitions',
                count: 11,
                placeholderPrefix: '../assets/exhibition.webp',
                captionTemplate: (i, total) =>
                    `Photography MFA thesis exhibition and large-format print installation — Exhibition ${i} of ${total}.`
            },
            facilities: {
                label: 'Facilities',
                count: 8,
                placeholderPrefix: '../assets/studio.webp',
                facilityTemplate: (i) => ({
                    name: `36 Edgewood Avenue — Photography Darkroom & Digital Lab ${i}`,
                    location: '2nd & 3rd Floors, Edgewood Building',
                    address: '36 Edgewood Avenue, New Haven, CT 06511',
                    hours: 'Mon – Sun: 24/7 ID-card access (Technical staff Mon – Fri: 9 AM – 6 PM ET)'
                })
            }
        }
    },
    sculpture: {
        collections: {
            intro: {
                label: 'Overview',
                count: 4,
                placeholderPrefix: '../assets/sp-interior.webp',
                captionTemplate: (i, total) =>
                    `Sculpture MFA individual studios and departmental seminars at 36 Edgewood Avenue — Image ${i} of ${total}.`
            },
            exhibitions: {
                label: 'Exhibitions',
                count: 10,
                placeholderPrefix: '../assets/exhibition.webp',
                captionTemplate: (i, total) =>
                    `Sculpture MFA spatial installation and thesis exhibition work — Exhibition ${i} of ${total}.`
            },
            facilities: {
                label: 'Facilities',
                count: 6,
                placeholderPrefix: '../assets/edgewood-gallery.webp',
                facilityTemplate: (i) => ({
                    name: `36 Edgewood Avenue — Sculpture Studio & Fabrication Shop ${i}`,
                    location: '1st & 2nd Floors, Edgewood Building',
                    address: '36 Edgewood Avenue, New Haven, CT 06511',
                    hours: 'Mon – Sun: 24/7 ID-card access (Wood & metal shops Mon – Fri: 9 AM – 6 PM ET)'
                })
            }
        }
    },
    usp: {
        collections: {
            intro: {
                label: 'Overview',
                count: 4,
                placeholderPrefix: '../assets/studio.webp',
                captionTemplate: (i, total) =>
                    `Yale College BA Art major and Summer School studio instruction — Image ${i} of ${total}.`
            },
            exhibitions: {
                label: 'Exhibitions',
                count: 6,
                placeholderPrefix: '../assets/exhibition.webp',
                captionTemplate: (i, total) =>
                    `Undergraduate Senior Thesis Exhibition and Norfolk Summer School showcase — Exhibition ${i} of ${total}.`
            },
            facilities: {
                label: 'Facilities',
                count: 5,
                placeholderPrefix: '../assets/gh-entrance.webp',
                facilityTemplate: (i) => ({
                    name: `Undergraduate Studio & Classroom Space ${i}`,
                    location: 'Green Hall & Crown Street Studios',
                    address: '1156 Chapel Street, New Haven, CT 06511',
                    hours: 'Mon – Sun: 7:00 AM – 11:00 PM ET (Course-enrolled ID access)'
                })
            }
        }
    }
};

function renderFormattedCaption(containerEl, item, isFacility) {
    if (!containerEl || !item) return;

    // Facilities collection: name / location / address / hours
    if (isFacility && (item.name || item.location || item.address || item.hours)) {
        containerEl.classList.add('is-facility-caption');
        containerEl.innerHTML = `
            <span class="facility-cap-name">${escapeHtml(item.name)}</span>
            <span class="facility-cap-line">${escapeHtml(item.location)}</span>
            <span class="facility-cap-line">${escapeHtml(item.address)}</span>
            <span class="facility-cap-hours">${escapeHtml(item.hours)}</span>
        `;
        return;
    }

    // Any other collection: caption can be a list of lines, or text with line breaks (\n)
    const raw = item.caption ?? item.name;
    const lines = (Array.isArray(raw) ? raw : String(raw ?? '').split('\n'))
        .map((line) => String(line).trim())
        .filter(Boolean);

    if (lines.length > 1) {
        containerEl.classList.add('is-facility-caption');
        containerEl.innerHTML = lines.map((line, i) => {
            const cls = i === 0 ? 'facility-cap-name' : (i === lines.length - 1 ? 'facility-cap-hours' : 'facility-cap-line');
            return `<span class="${cls}">${escapeHtml(line)}</span>`;
        }).join('');
    } else {
        containerEl.classList.remove('is-facility-caption');
        containerEl.textContent = lines[0] || '';
    }
}

function getCollectionItems(col, key) {
    if (!col) return [];
    if (Array.isArray(col.items) && col.items.length) return col.items;

    return Array.from({ length: col.count }, (_, idx) => {
        if (key === 'facilities' && typeof col.facilityTemplate === 'function') {
            const meta = col.facilityTemplate(idx + 1, col.count);
            return {
                src: col.placeholderPrefix,
                alt: meta.name || `${col.label} ${idx + 1} of ${col.count}`,
                ...meta
            };
        }
        return {
            src: col.placeholderPrefix,
            alt: `${col.label} placeholder image ${idx + 1} of ${col.count}`,
            caption: col.captionTemplate(idx + 1, col.count)
        };
    });
}

function initProgramShowcases() {
    const sections = Array.from(document.querySelectorAll('.program-gallery-section'));
    if (!sections.length) return;

    // One shared lightbox serves every gallery on the page
    const lightbox = document.getElementById('program-lightbox');
    const lightboxMedia = lightbox?.querySelector('.program-lightbox-media');
    const lightboxCaption = document.getElementById('program-lightbox-caption');
    const lightboxCounter = document.getElementById('program-lightbox-counter');
    const lightboxClose = document.getElementById('program-lightbox-close');
    const lightboxPrev = document.getElementById('program-lightbox-prev');
    const lightboxNext = document.getElementById('program-lightbox-next');

    let activeGallery = null; // the gallery whose picture is open in the lightbox
    let lastFocusedEl = null;
    let touchStartX = 0;

    function openLightbox(gallery) {
        if (!lightbox) return;
        activeGallery = gallery;
        lastFocusedEl = document.activeElement;
        gallery.fillLightbox();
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
        activeGallery = null;
        lastFocusedEl?.focus();
    }

    const stepActive = (delta) => activeGallery?.step(delta);

    lightboxClose?.addEventListener('click', closeLightbox);
    lightbox?.querySelector('[data-lightbox-close]')?.addEventListener('click', closeLightbox);
    lightboxPrev?.addEventListener('click', () => stepActive(-1));
    lightboxNext?.addEventListener('click', () => stepActive(1));

    lightbox?.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    lightbox?.addEventListener('touchend', (e) => {
        const deltaX = e.changedTouches[0].screenX - touchStartX;
        if (Math.abs(deltaX) > 40) stepActive(deltaX < 0 ? 1 : -1);
    }, { passive: true });

    document.addEventListener('keydown', (e) => {
        if (!lightbox?.classList.contains('open')) return;
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowLeft') stepActive(-1);
        if (e.key === 'ArrowRight') stepActive(1);
    });

    // ---- One controller per gallery on the page
    sections.forEach((showcase) => {
        const programKey = showcase.dataset.program || 'overview';
        const programConfig = PROGRAM_GALLERIES[programKey] || PROGRAM_GALLERIES.overview;

        // data-collections="intro" or "exhibitions,lectures" picks which collections this gallery shows
        const allKeys = Object.keys(programConfig.collections);
        const wanted = (showcase.dataset.collections || '')
            .split(',')
            .map((key) => key.trim())
            .filter((key) => allKeys.includes(key));
        const collectionKeys = wanted.length ? wanted : allKeys;

        const tabsContainer = showcase.querySelector('.gallery-tabs');
        const slidesContainer = showcase.querySelector('.gallery-slides');
        const metaEl = showcase.querySelector('.gallery-meta');
        const metaLabelEl = showcase.querySelector('.meta-label');
        const metaCounterEl = showcase.querySelector('.meta-counter');
        const captionEl = showcase.querySelector('.gallery-caption');
        const prevBtn = showcase.querySelector('[data-gallery-prev]');
        const nextBtn = showcase.querySelector('[data-gallery-next]');

        // The filter tabs only appear when there is something to filter between
        const showTabs = collectionKeys.length > 1 || showcase.dataset.showTabs === 'true';
        if (tabsContainer && !showTabs) tabsContainer.style.display = 'none';

        let activeKey = collectionKeys[0];
        let currentItems = [];
        let currentIndex = 0;

        const buildImgs = (className) => currentItems.map((item, idx) => `
            <img
                class="${className}${idx === 0 ? ' active' : ''}"
                src="${item.src}"
                alt="${escapeHtml(item.alt)}"
            />
        `).join('');

        function renderTabs() {
            if (!tabsContainer || !showTabs) return;
            tabsContainer.innerHTML = collectionKeys.map((key) => {
                const col = programConfig.collections[key];
                const isActive = key === activeKey;
                const totalCount = Array.isArray(col.items) && col.items.length ? col.items.length : col.count;
                return `
                    <button
                        type="button"
                        class="gallery-tab${isActive ? ' active' : ''}"
                        data-collection="${key}"
                        aria-pressed="${String(isActive)}">
                        <span>${col.label}</span>
                        <span class="gallery-tab-count">${totalCount}</span>
                    </button>
                `;
            }).join('');
        }

        function mountCollectionImages(key) {
            activeKey = key;
            currentItems = getCollectionItems(programConfig.collections[activeKey], activeKey);
            if (slidesContainer) slidesContainer.innerHTML = buildImgs('gallery-slide');
        }

        // Keeps the shared lightbox in step, but only while it is showing THIS gallery
        function syncLightbox() {
            const col = programConfig.collections[activeKey];
            const current = currentItems[currentIndex];
            const counterText = `${currentIndex + 1} of ${currentItems.length}`;

            lightboxMedia?.querySelectorAll('img').forEach((img, idx) => {
                img.classList.toggle('active', idx === currentIndex);
            });
            if (lightboxCounter) lightboxCounter.textContent = `${col.label} · ${counterText}`;
            renderFormattedCaption(lightboxCaption, current, activeKey === 'facilities');
        }

        function fillLightbox() {
            if (lightboxMedia) lightboxMedia.innerHTML = buildImgs('');
            syncLightbox();
        }

        function setSlide(index) {
            if (!currentItems.length) return;
            currentIndex = (index + currentItems.length) % currentItems.length;

            const col = programConfig.collections[activeKey];
            const current = currentItems[currentIndex];
            const counterText = `${currentIndex + 1} of ${currentItems.length}`;

            slidesContainer?.querySelectorAll('.gallery-slide').forEach((img, idx) => {
                img.classList.toggle('active', idx === currentIndex);
            });

            if (metaLabelEl) metaLabelEl.textContent = col.label;
            if (metaCounterEl) metaCounterEl.textContent = counterText;
            metaEl?.setAttribute('aria-label', `${col.label} ${counterText}`);
            renderFormattedCaption(captionEl, current, activeKey === 'facilities');

            if (activeGallery === gallery) syncLightbox();
        }

        const gallery = {
            step: (delta) => setSlide(currentIndex + delta),
            fillLightbox
        };

        tabsContainer?.addEventListener('click', (e) => {
            const tab = e.target.closest('.gallery-tab');
            const nextKey = tab?.dataset.collection;
            if (!nextKey || nextKey === activeKey) return;

            mountCollectionImages(nextKey);
            renderTabs();
            setSlide(0);
            if (activeGallery === gallery) fillLightbox();
        });

        prevBtn?.addEventListener('click', (e) => {
            e.stopPropagation();
            setSlide(currentIndex - 1);
        });

        nextBtn?.addEventListener('click', (e) => {
            e.stopPropagation();
            setSlide(currentIndex + 1);
        });

        const open = () => openLightbox(gallery);
        slidesContainer?.addEventListener('click', open);
        slidesContainer?.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                open();
            }
        });

        mountCollectionImages(activeKey);
        renderTabs();
        setSlide(0);
    });
}

function initProgramAccordions() {
    document.querySelectorAll('.program-accordion-trigger').forEach((trigger) => {
        trigger.addEventListener('click', () => {
            const item = trigger.closest('.program-accordion-item');
            const actionLabel = trigger.querySelector('.program-accordion-action');
            if (!item) return;

            const willOpen = !item.classList.contains('open');
            item.classList.toggle('open', willOpen);
            trigger.setAttribute('aria-expanded', String(willOpen));

            if (actionLabel) {
                actionLabel.textContent = willOpen ? 'Hide' : 'View';
            }
        });
    });
}

document.addEventListener('DOMContentLoaded', () => {
    initProgramShowcases();   // <- was initProgramShowcase();
    initProgramAccordions();
});