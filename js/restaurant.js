const navLinks = Array.from(document.querySelectorAll('.side-nav a[href^="#"]'));
const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

function setActiveNav(id) {
    navLinks.forEach((link) => {
        const active = link.getAttribute('href') === `#${id}`;
        link.classList.toggle('is-active', active);
        if (active) {
            link.setAttribute('aria-current', 'true');
        } else {
            link.removeAttribute('aria-current');
        }
    });
}

function updateActiveByScroll() {
    const triggerLine = window.scrollY + window.innerHeight * 0.35;
    let currentId = sections[0]?.id || '';

    for (const sec of sections) {
        if (sec.offsetTop <= triggerLine) {
            currentId = sec.id;
        }
    }

    if (currentId) {
        setActiveNav(currentId);
    }
}

window.addEventListener('scroll', updateActiveByScroll, { passive: true });
window.addEventListener('resize', updateActiveByScroll);
updateActiveByScroll();


const pageBody = document.body;
const tabBtns = Array.from(document.querySelectorAll('.mobile-tab'));

if (tabBtns.length > 0) {
    pageBody.dataset.mobileTab = 'news';

    tabBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
            const target = btn.dataset.tab;
            pageBody.dataset.mobileTab = target;

            tabBtns.forEach((b) => {
                const active = b === btn;
                b.classList.toggle('is-active', active);
                b.setAttribute('aria-selected', String(active));
            });
        });
    });
}


// 行動版 Profile Bottom Sheet 邏輯
const profileTrigger = document.getElementById('profileTrigger');
const sheetLinksSummary = document.querySelector('.shop-links-summary');
const bottomSheet = document.getElementById('profileBottomSheet');
const closeSheetBtn = document.getElementById('closeSheetBtn');
const closeSheetBackdrop = document.getElementById('closeSheetBackdrop');

function openBottomSheet() {
    if (window.innerWidth <= 640 && bottomSheet) {
        bottomSheet.classList.add('is-open');
        bottomSheet.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden'; // 防止背景滾動
    }
}

function closeBottomSheet() {
    if (bottomSheet) {
        bottomSheet.classList.remove('is-open');
        bottomSheet.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    }
}

// 點擊 profile 區域、連結提示，皆在手機版觸發開啟
if (profileTrigger) {
    profileTrigger.addEventListener('click', (e) => {
        // 避免點擊社群小按鈕直接觸發大抽屜
        if (e.target.closest('.shop-socials a')) return;
        openBottomSheet();
    });
}

if (sheetLinksSummary) {
    sheetLinksSummary.addEventListener('click', (e) => {
        e.preventDefault();
        openBottomSheet();
    });
}

if (closeSheetBtn) closeSheetBtn.addEventListener('click', closeBottomSheet);
if (closeSheetBackdrop) closeSheetBackdrop.addEventListener('click', closeBottomSheet);

// 按 Esc 鍵關閉
window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeBottomSheet();
});
