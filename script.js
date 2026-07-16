// script.js - Energi Alternatif Indonesia

document.addEventListener('DOMContentLoaded', () => {
    // 1. Initialize Lucide Icons
    lucide.createIcons();

    // 2. Sticky Navbar & Style Change
    const navbar = document.querySelector('.navbar');
    const menuToggle = document.querySelector('.menu-toggle');
    const icon = menuToggle.querySelector('i');
    
    const handleScroll = () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
            // If menu is open, text is dark, but scrolled navbar is also dark text
            if (menuToggle && !navMenu.classList.contains('active')) {
                menuToggle.style.color = ''; 
            }
        } else {
            navbar.classList.remove('scrolled');
            if (menuToggle && navMenu.classList.contains('active')) {
                menuToggle.style.color = '#1D1D1F'; // Dark icon on white menu bg
            }
        }
    };
    
    // 3. Mobile Menu Toggle
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-menu a');
    
    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            
            // Adjust icon
            if (navMenu.classList.contains('active')) {
                icon.setAttribute('data-lucide', 'x');
                if (window.scrollY <= 50) {
                    menuToggle.style.color = '#1D1D1F';
                }
            } else {
                icon.setAttribute('data-lucide', 'menu');
                menuToggle.style.color = ''; 
            }
            lucide.createIcons();
        });
        
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                icon.setAttribute('data-lucide', 'menu');
                menuToggle.style.color = '';
                lucide.createIcons();
            });
        });
    }

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // init

    // 4. Scroll Animations (Intersection Observer)
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                obs.unobserve(entry.target); // Run once
            }
        });
    }, observerOptions);

    const animatedElements = document.querySelectorAll('.animate-on-scroll');
    animatedElements.forEach(el => observer.observe(el));

    // 5. Smooth Scroll for Anchor Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if(targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if(targetElement) {
                e.preventDefault();
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
});
