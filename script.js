/* ── NAVBAR DROPDOWN ── */
(function () {
    const backdrop = document.getElementById('snavBackdrop');
    let current = null;

    document.querySelectorAll('.snav__mega-col').forEach(col => {
        col.querySelectorAll('.snav__mi').forEach((mi, i) => {
            mi.style.setProperty('--i', i);
        });
    });

    function open(item) {
        if (current && current !== item) close(current);
        item.classList.add('open');
        backdrop.classList.add('show');
        current = item;
    }
    function close(item) {
        if (!item) return;
        item.classList.remove('open');
        backdrop.classList.remove('show');
        current = null;
    }

    document.querySelectorAll('.snav__item.has-mega').forEach(item => {
        item.addEventListener('mouseenter', () => open(item));
        item.addEventListener('mouseleave', () => close(item));
    });
    backdrop.addEventListener('click', () => { if (current) close(current); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') { if (current) close(current); closeSearch(); } });
})();

/* ── DARK / LIGHT MODE ── */
(function () {
    const btn  = document.getElementById('themeBtn');
    const icon = document.getElementById('themeIcon');

    const MOON = `<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>`;
    const SUN  = `<circle cx="12" cy="12" r="5"/>
        <line x1="12" y1="1"  x2="12" y2="3"/>
        <line x1="12" y1="21" x2="12" y2="23"/>
        <line x1="4.22" y1="4.22"   x2="5.64"  y2="5.64"/>
        <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
        <line x1="1"  y1="12" x2="3"  y2="12"/>
        <line x1="21" y1="12" x2="23" y2="12"/>
        <line x1="4.22"  y1="19.78" x2="5.64"  y2="18.36"/>
        <line x1="18.36" y1="5.64"  x2="19.78" y2="4.22"/>`;

    // restore saved theme
    if (localStorage.getItem('sensorika-theme') === 'light') {
        document.body.classList.add('light-mode');
        icon.innerHTML = SUN;
    }

    btn.addEventListener('click', () => {
        const isLight = document.body.classList.toggle('light-mode');
        icon.innerHTML = isLight ? SUN : MOON;
        localStorage.setItem('sensorika-theme', isLight ? 'light' : 'dark');
    });
})();

/* ── SEARCH ── */
const searchOverlay = document.getElementById('searchOverlay');
const searchInput   = document.getElementById('searchInput');
const searchResults = document.getElementById('searchResults');
const searchBtn     = document.getElementById('searchBtn');
const searchClose   = document.getElementById('searchClose');

function openSearch() {
    searchOverlay.classList.add('show');
    setTimeout(() => searchInput.focus(), 80);
    renderResults('');
}
function closeSearch() {
    searchOverlay.classList.remove('show');
    searchInput.value = '';
    searchResults.innerHTML = '';
}

searchBtn.addEventListener('click', openSearch);
searchClose.addEventListener('click', closeSearch);
searchOverlay.addEventListener('click', e => { if (e.target === searchOverlay) closeSearch(); });

function renderResults(query) {
    const q = query.trim().toLowerCase();

    if (!q) {
        searchResults.innerHTML = `<p class="search-hint">Ism, yo'nalish yoki guruh bo'yicha qidiring</p>`;
        return;
    }

    const filtered = Students.filter(s =>
        s.fio.toLowerCase().includes(q) ||
        s.major.toLowerCase().includes(q) ||
        s.group.toLowerCase().includes(q)
    );

    if (!filtered.length) {
        searchResults.innerHTML = `<p class="search-empty">Hech narsa topilmadi: "<b>${query}</b>"</p>`;
        return;
    }

    searchResults.innerHTML = filtered.map(s => `
        <a href="#" class="search-item" onclick="return false;">
            <img src="${s.rasm}" alt="${s.fio}" onerror="this.src='https://img.icons8.com/3d-fluency/94/user-male-circle.png'">
            <div class="search-item__info">
                <div class="search-item__name">${highlight(s.fio, q)}</div>
                <div class="search-item__sub">${highlight(s.major, q)} · ${highlight(s.group, q)}</div>
            </div>
        </a>`).join('');
}

function highlight(text, q) {
    if (!q) return text;
    const re = new RegExp(`(${q.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')})`, 'gi');
    return text.replace(re, '<mark style="background:rgba(123,93,255,.35);color:#fff;border-radius:3px;padding:0 2px">$1</mark>');
}

searchInput.addEventListener('input', e => renderResults(e.target.value));

/* ── STUDENT CARDS (original code) ── */
document.addEventListener("DOMContentLoaded", () => {
    Students.forEach(student => {
        let col5 = document.createElement("div")
        col5.classList.add("col-5")
        col5.innerHTML = `
         <a href="singlepage.html?id=${student.id}" style="text-decoration: none;">
                
                <div class="card mb-3" style="max-width: 540px;">
                    <div class="row g-0">
                        <div class="col-md-4 d-flex align-items-center">
                            <img src="${student.rasm}" class="img-fluid d-flex align-items-center ms-3" alt="...">
                        </div>
                        <div class="col-md-8">
                            <div class="card-body">
                                <p class="card-text">${student.major}</p>
                                <h5 class="card-title">${student.fio}</h5>
                                <p class="card-text">${student.group}</p>
                                <p class="card-text"><small class="text-body-secondary">O'quvchi haqida -></small>
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

            </a>
        `
        document.querySelector(".row").append(col5)
    });
})


let username = localStorage.getItem("username")
let password = localStorage.getItem("password")
let role = localStorage.getItem("role")

if (username && password) {
    document.querySelector(".auth").innerHTML = `
        <div style="text-align:center; display: flex; align-items: center; gap: 10px;">
            <div style="text-align:center">
                <img src="https://img.icons8.com/3d-fluency/94/user-male-circle.png" width="38">
                <br><b style="font-size: 12px;">${role}</b>
            </div>
            <button id="logoutBtn" class="snav__kirish" style="background: #ff4757; border: none; padding: 5px 12px; font-size: 14px;">
                Chiqish
            </button>
        </div>
    `;

    // Chiqish tugmasi uchun funksiya
    document.getElementById("logoutBtn").addEventListener("click", () => {
        localStorage.clear(); // Ma'lumotlarni o'chirish
        window.location.href = "signin.html"; // Kirish sahifasiga qaytarish
    });
}

if(role == "admin"){
    let menuItem = document.querySelector(".menuItem")
    let li = document.createElement("li")
    li.classList.add("snav__link")
    li.innerHTML = `
        <a href="admin.html" class="snav__link">Admin Panel</a>
    `

    menuItem.append(li)
}