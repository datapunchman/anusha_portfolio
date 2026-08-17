// ===================================
// GSAP SETUP
// ===================================

gsap.registerPlugin(ScrollTrigger, Flip);

// Detect reduced motion preference
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// ===================================
// INTERACTIVE GALAXY BACKGROUND
// ===================================

function initGalaxyBackground() {
    const canvas = document.getElementById('stars-canvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let stars = [];
    let mouseX = 0;
    let mouseY = 0;

    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Create stars
    class Star {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 2;
            this.speedX = (Math.random() - 0.5) * 0.5;
            this.speedY = (Math.random() - 0.5) * 0.5;
            this.opacity = Math.random() * 0.5 + 0.5;
        }

        update() {
            this.x += this.speedX;
            this.y += this.speedY;

            // Mouse interaction
            const dx = mouseX - this.x;
            const dy = mouseY - this.y;
            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < 100) {
                this.x -= dx * 0.01;
                this.y -= dy * 0.01;
            }

            // Wrap around edges
            if (this.x < 0) this.x = canvas.width;
            if (this.x > canvas.width) this.x = 0;
            if (this.y < 0) this.y = canvas.height;
            if (this.y > canvas.height) this.y = 0;
        }

        draw() {
            ctx.fillStyle = `rgba(255, 255, 255, ${this.opacity})`;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    // Create AI neural network effect
    class Connection {
        constructor(star1, star2) {
            this.star1 = star1;
            this.star2 = star2;
        }

        draw() {
            const dx = this.star1.x - this.star2.x;
            const dy = this.star1.y - this.star2.y;
            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < 150) {
                ctx.strokeStyle = `rgba(37, 99, 235, ${0.3 * (1 - distance / 150)})`;
                ctx.lineWidth = 0.5;
                ctx.beginPath();
                ctx.moveTo(this.star1.x, this.star1.y);
                ctx.lineTo(this.star2.x, this.star2.y);
                ctx.stroke();
            }
        }
    }

    // Initialize stars
    for (let i = 0; i < 150; i++) {
        stars.push(new Star());
    }

    // Track mouse
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    // Animation loop
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Update and draw stars
        stars.forEach(star => {
            star.update();
            star.draw();
        });

        // Draw connections (AI neural network effect)
        for (let i = 0; i < stars.length; i++) {
            for (let j = i + 1; j < stars.length; j++) {
                new Connection(stars[i], stars[j]).draw();
            }
        }

        requestAnimationFrame(animate);
    }

    if (!prefersReducedMotion) {
        animate();
    } else {
        // Static stars for reduced motion
        stars.forEach(star => star.draw());
    }
}

// ===================================
// CUSTOM CURSOR
// ===================================

function initCustomCursor() {
    if (prefersReducedMotion || window.innerWidth < 1024) return;

    const cursor = document.querySelector('.cursor');
    const cursorFollower = document.querySelector('.cursor-follower');

    let mouseX = 0, mouseY = 0;
    let cursorX = 0, cursorY = 0;
    let followerX = 0, followerY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    function animateCursor() {
        // Smooth cursor movement
        cursorX += (mouseX - cursorX) * 0.3;
        cursorY += (mouseY - cursorY) * 0.3;

        followerX += (mouseX - followerX) * 0.1;
        followerY += (mouseY - followerY) * 0.1;

        cursor.style.transform = `translate(${cursorX}px, ${cursorY}px)`;
        cursorFollower.style.transform = `translate(${followerX}px, ${followerY}px)`;

        requestAnimationFrame(animateCursor);
    }

    animateCursor();

    // Cursor interactions
    const interactiveElements = document.querySelectorAll('a, button, .skill-item, .project-card, .contact-card');

    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            gsap.to(cursor, { scale: 2, duration: 0.3 });
            gsap.to(cursorFollower, { scale: 1.5, duration: 0.3 });
        });

        el.addEventListener('mouseleave', () => {
            gsap.to(cursor, { scale: 1, duration: 0.3 });
            gsap.to(cursorFollower, { scale: 1, duration: 0.3 });
        });
    });
}

// ===================================
// NAVIGATION
// ===================================

const nav = document.getElementById('nav');
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');

// Navigation scroll behavior
window.addEventListener('scroll', () => {
    if (window.pageYOffset > 100) {
        nav.classList.add('scrolled');
    } else {
        nav.classList.remove('scrolled');
    }
});

// Mobile menu toggle
navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');

    // Animate hamburger
    const spans = navToggle.querySelectorAll('span');
    if (navMenu.classList.contains('active')) {
        gsap.to(spans[0], { rotation: 45, y: 7, duration: 0.3 });
        gsap.to(spans[1], { opacity: 0, duration: 0.3 });
        gsap.to(spans[2], { rotation: -45, y: -7, duration: 0.3 });
    } else {
        gsap.to(spans[0], { rotation: 0, y: 0, duration: 0.3 });
        gsap.to(spans[1], { opacity: 1, duration: 0.3 });
        gsap.to(spans[2], { rotation: 0, y: 0, duration: 0.3 });
    }
});

// Close mobile menu on link click
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        const spans = navToggle.querySelectorAll('span');
        gsap.to(spans[0], { rotation: 0, y: 0, duration: 0.3 });
        gsap.to(spans[1], { opacity: 1, duration: 0.3 });
        gsap.to(spans[2], { rotation: 0, y: 0, duration: 0.3 });
    });
});

// Active section tracking
const sections = document.querySelectorAll('section[id]');

function updateActiveNav() {
    const scrollY = window.pageYOffset;

    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 200;
        const sectionId = section.getAttribute('id');
        const correspondingLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);

        if (correspondingLink && scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            navLinks.forEach(link => link.classList.remove('active'));
            correspondingLink.classList.add('active');
        }
    });
}

window.addEventListener('scroll', updateActiveNav);

// ===================================
// HERO ANIMATIONS
// ===================================

function initHeroAnimations() {
    if (prefersReducedMotion) {
        gsap.set(['.hero-image-wrapper', '.hero-name', '.hero-role', '.hero-tagline', '.hero-stats', '.hero-cta', '.scroll-indicator'], {
            opacity: 1,
            y: 0,
            scale: 1
        });
        return;
    }

    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

    // Profile image entrance
    tl.to('.hero-image-wrapper', {
        opacity: 1,
        scale: 1,
        duration: 0.8,
        ease: 'back.out(1.7)'
    });

    // Hero name
    tl.to('.hero-name', {
        opacity: 1,
        y: 0,
        duration: 0.8
    }, '-=0.4');

    // Hero role
    tl.to('.hero-role', {
        opacity: 1,
        y: 0,
        duration: 0.8
    }, '-=0.6');

    // Tagline
    tl.to('.hero-tagline', {
        opacity: 1,
        y: 0,
        duration: 0.6
    }, '-=0.4');

    // Stats
    tl.to('.hero-stats', {
        opacity: 1,
        y: 0,
        duration: 0.8,
        onComplete: animateCounters
    }, '-=0.3');

    // CTAs
    tl.to('.hero-cta', {
        opacity: 1,
        y: 0,
        duration: 0.6
    }, '-=0.4');
}

// ===================================
// COUNTER ANIMATION
// ===================================

function animateCounters() {
    const statNumbers = document.querySelectorAll('.stat-number');

    statNumbers.forEach(number => {
        const target = parseInt(number.getAttribute('data-target'));

        gsap.to(number, {
            textContent: target,
            duration: 2,
            ease: 'power1.out',
            snap: { textContent: 1 },
            onUpdate: function() {
                number.textContent = Math.ceil(number.textContent);
            }
        });
    });
}

// ===================================
// SCROLL TRIGGERED ANIMATIONS
// ===================================

function initScrollAnimations() {
    if (prefersReducedMotion) {
        gsap.set(['.section-header', '.about-text', '.about-info', '.skill-category', '.timeline-item', '.project-card'], {
            opacity: 1,
            y: 0
        });
        return;
    }

    // Section headers
    gsap.utils.toArray('.section-header').forEach(header => {
        gsap.from(header, {
            opacity: 0,
            y: 50,
            duration: 0.8,
            scrollTrigger: {
                trigger: header,
                start: 'top 85%',
                end: 'top 60%',
                toggleActions: 'play none none reverse'
            }
        });
    });

    // About section
    gsap.from('.about-text', {
        opacity: 0,
        x: -50,
        duration: 1,
        scrollTrigger: {
            trigger: '.about-text',
            start: 'top 80%',
            toggleActions: 'play none none reverse'
        }
    });

    gsap.from('.about-info', {
        opacity: 0,
        x: 50,
        duration: 1,
        scrollTrigger: {
            trigger: '.about-info',
            start: 'top 80%',
            toggleActions: 'play none none reverse'
        }
    });

    // Skills
    gsap.utils.toArray('.skill-category').forEach((category, i) => {
        gsap.from(category, {
            opacity: 0,
            y: 50,
            duration: 0.8,
            delay: i * 0.1,
            scrollTrigger: {
                trigger: category,
                start: 'top 85%',
                toggleActions: 'play none none reverse'
            }
        });

        // Animate skill bars on scroll
        const skillItems = category.querySelectorAll('.skill-item');
        skillItems.forEach((item, index) => {
            ScrollTrigger.create({
                trigger: item,
                start: 'top 85%',
                onEnter: () => {
                    const level = item.getAttribute('data-level');
                    gsap.to(item.querySelector('::before'), {
                        width: `${level}%`,
                        duration: 1,
                        ease: 'power2.out',
                        delay: index * 0.05
                    });
                }
            });
        });
    });

    // Timeline items
    gsap.utils.toArray('.timeline-item').forEach((item, i) => {
        gsap.from(item, {
            opacity: 0,
            x: -50,
            duration: 0.8,
            scrollTrigger: {
                trigger: item,
                start: 'top 85%',
                toggleActions: 'play none none reverse'
            }
        });
    });

    // Project cards
    gsap.utils.toArray('.project-card').forEach((card, i) => {
        gsap.from(card, {
            opacity: 0,
            y: 50,
            duration: 0.8,
            delay: i * 0.15,
            scrollTrigger: {
                trigger: card,
                start: 'top 85%',
                toggleActions: 'play none none reverse'
            }
        });
    });

    // Contact cards
    gsap.utils.toArray('.contact-card').forEach((card, i) => {
        gsap.from(card, {
            opacity: 0,
            scale: 0.9,
            duration: 0.6,
            delay: i * 0.1,
            scrollTrigger: {
                trigger: card,
                start: 'top 85%',
                toggleActions: 'play none none reverse'
            }
        });
    });
}

// ===================================
// MAGNETIC BUTTONS
// ===================================

function initMagneticButtons() {
    if (prefersReducedMotion || window.innerWidth < 1024) return;

    const buttons = document.querySelectorAll('.btn, .nav-cta');

    buttons.forEach(button => {
        button.addEventListener('mousemove', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;

            gsap.to(this, {
                x: x * 0.3,
                y: y * 0.3,
                duration: 0.3,
                ease: 'power2.out'
            });
        });

        button.addEventListener('mouseleave', function() {
            gsap.to(this, {
                x: 0,
                y: 0,
                duration: 0.5,
                ease: 'elastic.out(1, 0.5)'
            });
        });
    });
}

// ===================================
// SMOOTH SCROLL
// ===================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));

        if (target) {
            const offsetTop = target.offsetTop - 100;

            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ===================================
// PARALLAX EFFECTS
// ===================================

function initParallax() {
    if (prefersReducedMotion) return;

    // Hero image parallax
    gsap.to('.hero-image-wrapper', {
        y: 100,
        scrollTrigger: {
            trigger: '.hero',
            start: 'top top',
            end: 'bottom top',
            scrub: 1
        }
    });

    // Section numbers parallax
    gsap.utils.toArray('.section-number').forEach(number => {
        gsap.to(number, {
            y: -50,
            opacity: 0.2,
            scrollTrigger: {
                trigger: number,
                start: 'top 80%',
                end: 'bottom 20%',
                scrub: 1
            }
        });
    });
}

// ===================================
// TIMELINE LINE DRAWING
// ===================================

function initTimelineAnimation() {
    if (prefersReducedMotion) return;

    const timelineLine = document.querySelector('.timeline::before');

    if (timelineLine) {
        ScrollTrigger.create({
            trigger: '.timeline',
            start: 'top 60%',
            end: 'bottom 40%',
            onUpdate: (self) => {
                const progress = self.progress;
                gsap.set('.timeline::before', {
                    scaleY: progress,
                    transformOrigin: 'top'
                });
            }
        });
    }

    // Animate timeline markers
    gsap.utils.toArray('.timeline-marker').forEach((marker, i) => {
        gsap.from(marker, {
            scale: 0,
            duration: 0.5,
            ease: 'back.out(2)',
            scrollTrigger: {
                trigger: marker,
                start: 'top 80%',
                toggleActions: 'play none none reverse'
            }
        });
    });
}

// ===================================
// SKILL BARS ANIMATION
// ===================================

function initSkillBars() {
    if (prefersReducedMotion) return;

    gsap.utils.toArray('.skill-item').forEach((item, index) => {
        const level = item.getAttribute('data-level');

        ScrollTrigger.create({
            trigger: item,
            start: 'top 85%',
            onEnter: () => {
                gsap.to(item, {
                    '--skill-width': `${level}%`,
                    duration: 1.2,
                    ease: 'power2.out',
                    delay: index * 0.05
                });
            }
        });
    });
}

// ===================================
// CARD HOVER EFFECTS
// ===================================

function initCardHoverEffects() {
    if (prefersReducedMotion) return;

    const cards = document.querySelectorAll('.timeline-content, .project-card, .contact-card');

    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            gsap.to(this, {
                y: -8,
                duration: 0.3,
                ease: 'power2.out'
            });
        });

        card.addEventListener('mouseleave', function() {
            gsap.to(this, {
                y: 0,
                duration: 0.3,
                ease: 'power2.out'
            });
        });
    });
}

// ===================================
// SCROLL PROGRESS INDICATOR
// ===================================

function initScrollProgress() {
    const progressBar = document.createElement('div');
    progressBar.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 0%;
        height: 3px;
        background: var(--color-accent);
        z-index: 9999;
        transition: width 0.1s ease;
    `;
    document.body.appendChild(progressBar);

    window.addEventListener('scroll', () => {
        const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (window.pageYOffset / windowHeight) * 100;
        progressBar.style.width = scrolled + '%';
    });
}

// ===================================
// ORBITING SKILLS
// ===================================

function initOrbitingSkills() {
    const container = document.getElementById('orbiting-skills');
    if (!container) {
        console.warn('Orbiting skills container not found');
        return;
    }

    const orbitItems = container.querySelectorAll('.orbit-item');

    if (orbitItems.length === 0) {
        console.warn('No orbit items found');
        return;
    }

    console.log(`Initializing ${orbitItems.length} orbit items`);

    // Orbit radii - increased to prevent overlap
    const orbitRadii = {
        1: 220,
        2: 340,
        3: 460
    };

    // Position each item and create rotation animation
    orbitItems.forEach((item, index) => {
        const orbitNum = parseInt(item.dataset.orbit);
        const position = parseInt(item.dataset.position);
        const radius = orbitRadii[orbitNum];

        // Count total items in this orbit
        const totalInOrbit = container.querySelectorAll(`[data-orbit="${orbitNum}"]`).length;

        // Calculate initial angle
        const angle = (position / totalInOrbit) * Math.PI * 2;

        // Calculate position
        const x = Math.cos(angle) * radius;
        const y = Math.sin(angle) * radius;

        // Set initial position
        item.style.left = `calc(50% + ${x}px)`;
        item.style.top = `calc(50% + ${y}px)`;

        // Ensure visible by default
        item.style.opacity = '0';
        item.style.transform = 'translate(-50%, -50%) scale(0)';
        item.style.transformOrigin = 'center';

        // Store initial angle for rotation
        item.dataset.initialAngle = angle;
        item.dataset.radius = radius;
    });

    // GSAP animations for orbit items
    if (!prefersReducedMotion) {
        // Wait a bit then start animations
        setTimeout(() => {
            // Initial entrance animation
            orbitItems.forEach((item, index) => {
                gsap.to(item, {
                    scale: 1,
                    opacity: 1,
                    duration: 0.8,
                    delay: index * 0.05,
                    ease: 'back.out(1.7)',
                    scrollTrigger: {
                        trigger: '.orbiting-skills',
                        start: 'top 80%',
                        once: true
                    }
                });
            });

            // Start continuous rotation after entrance animation
            setTimeout(() => {
                const orbit1Items = Array.from(container.querySelectorAll('[data-orbit="1"]'));
                const orbit2Items = Array.from(container.querySelectorAll('[data-orbit="2"]'));
                const orbit3Items = Array.from(container.querySelectorAll('[data-orbit="3"]'));

                // Animate orbit 1 (inner) - slower rotation, 60 seconds per rotation
                orbit1Items.forEach(item => {
                    const initialAngle = parseFloat(item.dataset.initialAngle);
                    const radius = parseFloat(item.dataset.radius);

                    gsap.to(item, {
                        duration: 60,
                        repeat: -1,
                        ease: 'none',
                        onUpdate: function() {
                            const progress = this.progress();
                            const currentAngle = initialAngle + (progress * Math.PI * 2);
                            const x = Math.cos(currentAngle) * radius;
                            const y = Math.sin(currentAngle) * radius;
                            item.style.left = `calc(50% + ${x}px)`;
                            item.style.top = `calc(50% + ${y}px)`;
                        }
                    });
                });

                // Animate orbit 2 (middle) - 80 seconds, opposite direction
                orbit2Items.forEach(item => {
                    const initialAngle = parseFloat(item.dataset.initialAngle);
                    const radius = parseFloat(item.dataset.radius);

                    gsap.to(item, {
                        duration: 80,
                        repeat: -1,
                        ease: 'none',
                        onUpdate: function() {
                            const progress = this.progress();
                            const currentAngle = initialAngle - (progress * Math.PI * 2); // Opposite direction
                            const x = Math.cos(currentAngle) * radius;
                            const y = Math.sin(currentAngle) * radius;
                            item.style.left = `calc(50% + ${x}px)`;
                            item.style.top = `calc(50% + ${y}px)`;
                        }
                    });
                });

                // Animate orbit 3 (outer) - 100 seconds per rotation
                orbit3Items.forEach(item => {
                    const initialAngle = parseFloat(item.dataset.initialAngle);
                    const radius = parseFloat(item.dataset.radius);

                    gsap.to(item, {
                        duration: 100,
                        repeat: -1,
                        ease: 'none',
                        onUpdate: function() {
                            const progress = this.progress();
                            const currentAngle = initialAngle + (progress * Math.PI * 2);
                            const x = Math.cos(currentAngle) * radius;
                            const y = Math.sin(currentAngle) * radius;
                            item.style.left = `calc(50% + ${x}px)`;
                            item.style.top = `calc(50% + ${y}px)`;
                        }
                    });
                });
            }, 1500); // Start rotation after entrance animation completes
        }, 100);

        // Hover effects - scale up with enhanced glow
        orbitItems.forEach(item => {
            item.addEventListener('mouseenter', function() {
                gsap.to(this, {
                    scale: 1.3,
                    zIndex: 100,
                    duration: 0.3,
                    ease: 'back.out(2)'
                });
            });

            item.addEventListener('mouseleave', function() {
                gsap.to(this, {
                    scale: 1,
                    zIndex: 1,
                    duration: 0.3,
                    ease: 'power2.out'
                });
            });
        });

        // Animate orbit rings with entrance
        gsap.fromTo('.orbit-ring',
            {
                scale: 0,
                opacity: 0
            },
            {
                scrollTrigger: {
                    trigger: '.orbiting-skills',
                    start: 'top 80%',
                    once: true
                },
                scale: 1,
                opacity: 0.6,
                duration: 1,
                stagger: 0.2,
                ease: 'power2.out'
            }
        );

        // Continuous subtle pulsing for rings
        gsap.to('.orbit-ring', {
            opacity: 0.3,
            duration: 3,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
            stagger: {
                each: 0.5,
                repeat: -1
            }
        });

        // Animate center profile
        gsap.from('.orbit-center', {
            scrollTrigger: {
                trigger: '.orbiting-skills',
                start: 'top 80%',
                once: true
            },
            scale: 0,
            opacity: 0,
            duration: 1,
            ease: 'elastic.out(1, 0.5)'
        });
    } else {
        // If reduced motion is preferred, just show everything
        orbitItems.forEach(item => {
            item.style.opacity = '1';
            item.style.transform = 'translate(-50%, -50%) scale(1)';
        });
    }

    // Responsive adjustments
    function adjustOrbitSizes() {
        const width = window.innerWidth;
        let scale = 1;

        if (width < 768) {
            scale = 0.45;
        } else if (width < 968) {
            scale = 0.65;
        }

        container.style.transform = `scale(${scale})`;
    }

    adjustOrbitSizes();
    window.addEventListener('resize', adjustOrbitSizes);
}

// ===================================
// INITIALIZE ALL
// ===================================

function init() {
    // Galaxy background
    initGalaxyBackground();

    // Core animations
    initHeroAnimations();
    initScrollAnimations();

    // Interactions
    initCustomCursor();
    initMagneticButtons();
    initCardHoverEffects();

    // Special effects
    initParallax();
    initTimelineAnimation();
    initSkillBars();
    initScrollProgress();

    // Orbiting skills
    initOrbitingSkills();
}

// ===================================
// LOADING
// ===================================

window.addEventListener('load', () => {
    setTimeout(init, 100);
});

// Handle window resize
let resizeTimer;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
        ScrollTrigger.refresh();
    }, 250);
});

// ===================================
// ACCESSIBILITY
// ===================================

// Keyboard navigation for interactive elements
document.querySelectorAll('.skill-item, .project-card, .contact-card').forEach(card => {
    card.setAttribute('tabindex', '0');

    card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            card.click();
        }
    });
});

// Focus visible styles
document.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') {
        document.body.classList.add('keyboard-nav');
    }
});

document.addEventListener('mousedown', () => {
    document.body.classList.remove('keyboard-nav');
});

console.log('Portfolio initialized successfully!');
