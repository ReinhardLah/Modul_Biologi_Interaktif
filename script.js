const pageBackgrounds = {
    1: 'assets/1.gif',
    2: 'assets/2.gif',
    3: 'assets/3.gif',
    4: 'assets/4.gif',
    5: 'assets/5.gif',
    6: 'assets/6.gif',
    7: 'assets/7.gif',
    8: 'assets/8.gif',
    9: 'assets/9.gif',
    10: 'assets/10.gif',
    12: 'assets/12.gif',
    13: 'assets/13.gif',
    14: 'assets/14.gif',
    15: 'assets/15.gif',
    16: 'assets/16.gif',
    17: 'assets/17.gif',
    18: 'assets/18.gif',
    19: 'assets/20.gif',
};

/**
 * Pindah Halaman
 * @param {number} pageNumber - Angka halaman
 */
function goToPage(pageNumber) {
    const allPages = document.querySelectorAll('.page');
    
    // Sembunyikan halaman
    allPages.forEach(page => page.classList.remove('active'));

    // Ambil halaman 
    const targetId = 'page' + pageNumber;
    const targetPage = document.getElementById(targetId);

    if (targetPage) {
        // Tampilkan halaman
        targetPage.classList.add('active');

        // Ganti background 
        if (pageBackgrounds[pageNumber]) {
            targetPage.style.backgroundImage = `url('${pageBackgrounds[pageNumber]}')`;
        }
    }
}

// home screen
window.onload = function() {
    document.getElementById('page1').style.backgroundImage = `url('${pageBackgrounds[1]}')`;
};

// klik kanan
document.addEventListener('contextmenu', e => e.preventDefault());

// buka/tutup menu
function toggleMenu() {
    const sideMenu = document.getElementById('sideMenu');
    sideMenu.classList.toggle('open');
}

// goToPage
function goToPage(pageNumber) {
    const allPages = document.querySelectorAll('.page');
    allPages.forEach(page => page.classList.remove('active'));

    const targetId = 'page' + pageNumber;
    const targetPage = document.getElementById(targetId);

    if (targetPage) {
        targetPage.classList.add('active');
        
        // !! background // 
        if (pageBackgrounds[pageNumber]) {
            targetPage.style.backgroundImage = `url('${pageBackgrounds[pageNumber]}')`;
        }
    }
    // !! music //
    document.addEventListener("click", function () {
        const audio = document.getElementById("bgm");
        if (audio.paused) {
            audio.play().catch((e) => {
                console.log("Autoplay diblokir:", e);
            });
        }
    }, { once: true });
}