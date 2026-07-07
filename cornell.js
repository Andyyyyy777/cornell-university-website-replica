document.addEventListener('DOMContentLoaded', function () {
    initHeader();
    initHero();
    initNews();
    initCampus();
    initMobileMenu();
});

/* Header: transparent over hero, solid on scroll */
function initHeader() {
    var header = document.getElementById('header');
    var hero = document.getElementById('hero');

    function updateHeader() {
        if (window.scrollY > 60) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    }

    window.addEventListener('scroll', updateHeader);
    updateHeader();
}

/* Hero video play/pause */
function initHero() {
    var video = document.getElementById('heroVideo');
    var pauseBtn = document.getElementById('heroPause');

    if (!video || !pauseBtn) return;

    pauseBtn.addEventListener('click', function () {
        if (video.paused) {
            video.play();
            pauseBtn.innerHTML = '&#10074;&#10074;';
            pauseBtn.setAttribute('aria-label', 'Pause video');
        } else {
            video.pause();
            pauseBtn.innerHTML = '&#9654;';
            pauseBtn.setAttribute('aria-label', 'Play video');
        }
    });
}

/* News carousel */
function initNews() {
    var row = document.getElementById('newsRow');
    var prev = document.getElementById('newsPrev');
    var next = document.getElementById('newsNext');

    if (!row || !prev || !next) return;

    var scrollAmount = 340;

    prev.addEventListener('click', function () {
        row.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
    });

    next.addEventListener('click', function () {
        row.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    });
}

/* Campus gallery */
var campusSlides = [
    {
        img: 'https://tech.cornell.edu/wp-content/uploads/2018/06/TECH_20170717_002_1440_1080_s_c1-1440x1080.jpg',
        text: 'The campus was purpose-built for the digital age to encourage innovation and promote creative collisions.'
    },
    {
        img: 'https://tech.cornell.edu/wp-content/uploads/2018/06/TECH_20170418_001_1440_1080_s_c1-1440x1080.jpg',
        text: 'The Emma and Georgina Bloomberg Center is the academic hub of the campus bringing students and faculty together to collaborate across disciplines.'
    },
    {
        img: 'https://tech.cornell.edu/wp-content/uploads/2018/06/TECH_20161111_010_1440_1080_s_c1-1440x1080.jpg',
        text: "The House at Cornell Tech is the world's first residential high-rise built to Passive House standards, a rigorous set of sustainability measures projected to save of 882 tons of CO2 per year."
    },
    {
        img: 'https://tech.cornell.edu/wp-content/uploads/2018/06/Tata_Innovation_Center_1_2-1440x1080.jpg',
        text: 'The Tata Innovation Center is a corporate co-location building that houses a mix of cutting-edge companies working alongside groundbreaking Cornell academic teams.'
    },
    {
        img: 'https://tech.cornell.edu/wp-content/uploads/2018/06/TECH_20161019_001_1440_1080_s_c1-1440x1080.jpg',
        text: "The Graduate Roosevelt Island Hotel and Verizon Executive Education Center accelerate Cornell Tech's role as a magnet for innovation by providing a venue for academic conferences, executive programs, academic workshops, and lodging."
    }
];

var campusIndex = 0;

function initCampus() {
    var thumbs = document.getElementById('campusThumbs');
    var prev = document.getElementById('campusPrev');
    var next = document.getElementById('campusNext');

    if (!thumbs) return;

    campusSlides.forEach(function (slide, i) {
        var btn = document.createElement('button');
        btn.innerHTML = '<img src="' + slide.img + '" alt="Slide ' + (i + 1) + '">';
        if (i === 0) btn.classList.add('active');
        btn.addEventListener('click', function () {
            campusIndex = i;
            updateCampus();
        });
        thumbs.appendChild(btn);
    });

    prev.addEventListener('click', function () {
        campusIndex = campusIndex <= 0 ? campusSlides.length - 1 : campusIndex - 1;
        updateCampus();
    });

    next.addEventListener('click', function () {
        campusIndex = campusIndex >= campusSlides.length - 1 ? 0 : campusIndex + 1;
        updateCampus();
    });
}

function updateCampus() {
    var img = document.getElementById('campusImg');
    var caption = document.getElementById('campusCaption');
    var count = document.getElementById('campusCount');
    var thumbs = document.querySelectorAll('.campus-thumbs button');

    img.style.opacity = 0;

    setTimeout(function () {
        img.src = campusSlides[campusIndex].img;
        caption.textContent = campusSlides[campusIndex].text;
        count.textContent = (campusIndex + 1) + ' OF ' + campusSlides.length;
        img.style.opacity = 1;

        thumbs.forEach(function (btn, i) {
            btn.classList.toggle('active', i === campusIndex);
        });
    }, 250);
}

/* Mobile menu */
function initMobileMenu() {
    var menuBtn = document.getElementById('menuBtn');
    var nav = document.getElementById('mainNav');

    menuBtn.addEventListener('click', function () {
        var isOpen = nav.classList.toggle('open');
        menuBtn.classList.toggle('open', isOpen);
        menuBtn.setAttribute('aria-expanded', isOpen);
    });

    nav.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', function () {
            nav.classList.remove('open');
            menuBtn.classList.remove('open');
            menuBtn.setAttribute('aria-expanded', 'false');
        });
    });
}