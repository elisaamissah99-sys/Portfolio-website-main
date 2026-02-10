// ===== WAIT FOR PAGE TO LOAD =====
window.addEventListener('load', function () {
    console.log('Page loaded - initializing menu');

    // ===== MOBILE MENU TOGGLE =====
    const menuIcon = document.getElementById('menu');
    const navbar = document.querySelector('.navbar');

    console.log('Menu icon found:', menuIcon);
    console.log('Navbar found:', navbar);

    if (menuIcon && navbar) {
        menuIcon.addEventListener('click', function (e) {
            e.preventDefault();
            e.stopPropagation();

            console.log('Menu clicked!');

            // Toggle icon
            this.classList.toggle('fa-bars');
            this.classList.toggle('fa-times');

            // Toggle navbar
            navbar.classList.toggle('nav-toggle');

            console.log('Navbar classes:', navbar.className);
        });

        // Close menu when clicking nav links
        const navLinks = document.querySelectorAll('.navbar ul li a');
        navLinks.forEach(function (link) {
            link.addEventListener('click', function () {
                menuIcon.classList.remove('fa-times');
                menuIcon.classList.add('fa-bars');
                navbar.classList.remove('nav-toggle');
            });
        });

        // Close menu when clicking outside
        document.addEventListener('click', function (e) {
            if (!e.target.closest('.navbar') && e.target.id !== 'menu' && !e.target.closest('#menu')) {
                menuIcon.classList.remove('fa-times');
                menuIcon.classList.add('fa-bars');
                navbar.classList.remove('nav-toggle');
            }
        });
    } else {
        console.error('Menu elements not found!');
    }
});

// ===== JQUERY FUNCTIONS =====
$(document).ready(function () {

    // Scroll functionality
    $(window).on('scroll load', function () {
        if (window.scrollY > 60) {
            $('#scroll-top').addClass('active');
        } else {
            $('#scroll-top').removeClass('active');
        }

        // scroll spy
        $('section').each(function () {
            let height = $(this).height();
            let offset = $(this).offset().top - 200;
            let top = $(window).scrollTop();
            let id = $(this).attr('id');

            if (top > offset && top < offset + height) {
                $('.navbar ul li a').removeClass('active');
                $('.navbar').find(`[href="#${id}"]`).addClass('active');
            }
        });
    });

    // smooth scrolling
    $('a[href*="#"]').on('click', function (e) {
        e.preventDefault();
        const target = $(this).attr('href');
        if ($(target).length) {
            $('html, body').animate({
                scrollTop: $(target).offset().top,
            }, 500, 'linear');
        }
    });

    // contact form
    $("#contact-form").submit(function (event) {
        event.preventDefault();

        const name = this.name.value;
        const email = this.email.value;
        const message = this.message.value;

        if (name && email && message) {
            alert('Thank you for your message! I will get back to you soon.');
            this.reset();
        } else {
            alert('Please fill in all required fields.');
        }
    });
});

// ===== TYPED JS =====
if (typeof Typed !== 'undefined') {
    window.addEventListener('load', function () {
        new Typed(".typing-text", {
            strings: ["Web Development", "Python Programming", "Frontend Design", "Problem Solving"],
            loop: true,
            typeSpeed: 100,
            backSpeed: 60,
            backDelay: 1000,
        });
    });
}

// ===== VANILLA TILT =====
if (typeof VanillaTilt !== 'undefined') {
    window.addEventListener('load', function () {
        VanillaTilt.init(document.querySelectorAll(".tilt"), {
            max: 15,
        });
    });
}

// ===== SCROLL REVEAL =====
if (typeof ScrollReveal !== 'undefined') {
    window.addEventListener('load', function () {
        const srtop = ScrollReveal({
            origin: 'top',
            distance: '80px',
            duration: 1000,
            reset: true
        });

        srtop.reveal('.home .content h2', { delay: 200 });
        srtop.reveal('.home .content p', { delay: 200 });
        srtop.reveal('.home .content .btn', { delay: 200 });
        srtop.reveal('.home .image', { delay: 400 });
        srtop.reveal('.home .socials', { delay: 600 });

        srtop.reveal('.about .content h3', { delay: 200 });
        srtop.reveal('.about .content .tag', { delay: 200 });
        srtop.reveal('.about .content p', { delay: 200 });
        srtop.reveal('.about .content .resumebtn', { delay: 200 });

        srtop.reveal('.skills .container', { interval: 200 });
        srtop.reveal('.skills .container .bar', { delay: 400 });

        srtop.reveal('.education .box', { interval: 200 });
        srtop.reveal('.projects .box', { interval: 200 });

        srtop.reveal('.experience .timeline', { delay: 400 });
        srtop.reveal('.experience .timeline .container', { interval: 400 });

        srtop.reveal('.contact .container', { delay: 400 });
        srtop.reveal('.contact .container .form-group', { delay: 400 });
    });
}

// ===== TAB TITLE CHANGE =====
document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === "visible") {
        document.title = "Portfolio | Elisa";
        $("#favicon").attr("href", "./assets/images/favicon.png");
    } else {
        document.title = "Come Back To Portfolio";
        $("#favicon").attr("href", "./assets/images/favhand.png");
    }
});