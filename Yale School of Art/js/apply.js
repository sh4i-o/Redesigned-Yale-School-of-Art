function initApplyNavigation() {
    const navBar = document.getElementById('apply-nav-bar');
    const topbar = document.querySelector('.topbar');
    const sections = Array.from(document.querySelectorAll('.apply-section'));
    const jumpLinks = Array.from(document.querySelectorAll('.apply-jump-link'));
    const filterBtns = Array.from(document.querySelectorAll('.apply-filter-btn'));

    if (!navBar || !sections.length) return;

    function syncNavOffset() {
        const isTopbarSticky = topbar && ['sticky', 'fixed'].includes(getComputedStyle(topbar).position);
        const headerHeight = isTopbarSticky ? topbar.getBoundingClientRect().height : 0;
        const offset = Math.round(headerHeight + 16);
        const scrollPaddingTop = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
        const sectionScrollMargin = Math.max(0, offset + navBar.offsetHeight + 20 - scrollPaddingTop);

        navBar.style.setProperty('--topbar-offset', `${offset}px`);
        sections.forEach((sec) => {
            sec.style.scrollMarginTop = `${sectionScrollMargin}px`;
        });
    }

    syncNavOffset();
    window.addEventListener('resize', syncNavOffset);

    function setActiveJumpLink(sectionId) {
        jumpLinks.forEach((link) => {
            link.classList.toggle('active', link.dataset.applyTarget === sectionId);
        });
    }

    let scrollSpyTicking = false;
    function updateActiveSectionFromScroll() {
        scrollSpyTicking = false;
        const threshold = (topbar ? topbar.offsetHeight : 0) + navBar.offsetHeight + 48;
        let currentId = '';

        sections.forEach((section) => {
            if (!section.hidden && section.getBoundingClientRect().top <= threshold) {
                currentId = section.id;
            }
        });

        if (!currentId) {
            currentId = sections.find((section) => !section.hidden)?.id || '';
        }

        if (currentId) setActiveJumpLink(currentId);
    }

    function applySectionFilter(filterValue) {
        filterBtns.forEach((btn) => {
            const isMatch = btn.dataset.applyFilter === filterValue;
            btn.classList.toggle('active', isMatch);
            btn.setAttribute('aria-pressed', String(isMatch));
        });

        sections.forEach((sec) => {
            sec.hidden = filterValue !== 'all' && sec.id !== filterValue;
        });

        if (filterValue !== 'all') {
            setActiveJumpLink(filterValue);
            scrollToFilteredResults(document.getElementById(filterValue), ['.apply-nav-bar']);
        } else {
            const firstVisibleSection = sections.find((section) => !section.hidden);
            if (firstVisibleSection) {
                scrollToFilteredResults(firstVisibleSection, ['.apply-nav-bar']);
            }
            updateActiveSectionFromScroll();
        }
    }

    navBar.addEventListener('click', (e) => {
        const filterBtn = e.target.closest('.apply-filter-btn');
        if (filterBtn) {
            applySectionFilter(filterBtn.dataset.applyFilter);
            return;
        }

        const jumpLink = e.target.closest('.apply-jump-link');
        if (jumpLink) {
            e.preventDefault();
            const targetId = jumpLink.dataset.applyTarget;
            const targetEl = document.getElementById(targetId);
            if (!targetEl) return;

            if (targetEl.hidden) {
                applySectionFilter('all');
            }

            setActiveJumpLink(targetId);
            targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });

    window.addEventListener(
        'scroll',
        () => {
            if (!scrollSpyTicking) {
                window.requestAnimationFrame(updateActiveSectionFromScroll);
                scrollSpyTicking = true;
            }
        },
        { passive: true }
    );
    window.addEventListener('resize', updateActiveSectionFromScroll, { passive: true });
    updateActiveSectionFromScroll();
}

function initApplyAccordions() {
    const triggers = document.querySelectorAll('.apply-accordion-trigger');
    if (!triggers.length) return;

    triggers.forEach((trigger) => {
        trigger.addEventListener('click', () => {
            const item = trigger.closest('.apply-accordion-item');
            const actionLabel = trigger.querySelector('.apply-accordion-action');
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
    initApplyNavigation();
    initApplyAccordions();
});