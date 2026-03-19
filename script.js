document.addEventListener('DOMContentLoaded', () => {

    /* --- Custom Cursor --- */
    const cursorDot = document.querySelector('[data-cursor-dot]');
    const cursorOutline = document.querySelector('[data-cursor-outline]');

    window.addEventListener('mousemove', (e) => {
        const posX = e.clientX;
        const posY = e.clientY;

        cursorDot.style.left = `${posX}px`;
        cursorDot.style.top = `${posY}px`;

        cursorOutline.animate({
            left: `${posX}px`,
            top: `${posY}px`
        }, { duration: 500, fill: "forwards" });
    });

    /* --- Navbar Scroll Effect & Mobile Menu --- */
    const navbar = document.getElementById('navbar');
    const hamburger = document.getElementById('hamburger');
    const navLinksList = document.getElementById('nav-links');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navLinksList.classList.toggle('active');
    });

    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navLinksList.classList.remove('active');
        });
    });

    /* --- Services Data Setup --- */
    const servicesData = [
        {
            id: 'wedding', title: 'Wedding Shoot',
            desc: 'Immortalizing the love, tears, and joy of your big day with timeless elegance.',
            images: [
                'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=800',
                'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&q=80&w=800',
                'https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&q=80&w=800',
                'https://images.unsplash.com/photo-1583939000240-692795864115?auto=format&fit=crop&q=80&w=800',
                'https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&q=80&w=800'
            ]
        },
        {
            id: 'preshoot', title: 'Pre Shoots',
            desc: 'Capturing the chemistry and excitement before you tie the knot in scenic locations.',
            images: [
                'https://images.unsplash.com/photo-1532712938310-34cb3982ef74?auto=format&fit=crop&q=80&w=800',
                'https://images.unsplash.com/photo-1505934333218-8fe21ff88dde?auto=format&fit=crop&q=80&w=800',
                'https://images.unsplash.com/photo-1529634806980-85c3dd6d34ac?auto=format&fit=crop&q=80&w=800',
                'https://images.unsplash.com/photo-1541250848049-b4f7141dca3f?auto=format&fit=crop&q=80&w=800'
            ]
        },
        {
            id: 'birthday-party', title: 'Birthday Party',
            desc: 'Vibrant, fun, and energetic coverage of your birthday celebrations.',
            images: [
                'https://images.unsplash.com/photo-1530103862676-de8892cae243?auto=format&fit=crop&q=80&w=800',
                'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&q=80&w=800',
                'https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&q=80&w=800',
                'https://images.unsplash.com/photo-1530103862676-de8892cae243?auto=format&fit=crop&q=80&w=800'
            ]
        },
        {
            id: 'birthday-shoots', title: 'Birthday Shoots',
            desc: 'Stylized personal portrait sessions to celebrate turning a year older.',
            images: [
                'https://images.unsplash.com/photo-1558636508-e0db3814bd1d?auto=format&fit=crop&q=80&w=800',
                'https://images.unsplash.com/photo-1502139214982-d0ad755818d8?auto=format&fit=crop&q=80&w=800',
                'https://images.unsplash.com/photo-1532712938310-34cb3982ef74?auto=format&fit=crop&q=80&w=800',
                'https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&q=80&w=800'
            ]
        },
        {
            id: 'bride-to-be', title: 'Bride to Be Party',
            desc: 'Fun, intimate, and stylish snapshots of the final celebration before the wedding.',
            images: [
                'images/service_bride_to_be.png',
                'https://images.unsplash.com/photo-1566737236500-c8ac43014a67?auto=format&fit=crop&q=80&w=800',
                'https://images.unsplash.com/photo-1527529482837-4698179dc6ce?auto=format&fit=crop&q=80&w=800',
                'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&q=80&w=800'
            ]
        },
        {
            id: 'couple', title: 'Couple Shoot',
            desc: 'Romantic sessions focusing purely on connection and unspoken love.',
            images: [
                'https://images.unsplash.com/photo-1474552226712-ac0f0961a954?auto=format&fit=crop&q=80&w=800',
                'https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&q=80&w=800',
                'https://images.unsplash.com/photo-1518805986872-9706342880af?auto=format&fit=crop&q=80&w=800',
                'https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?auto=format&fit=crop&q=80&w=800'
            ]
        },
        {
            id: 'maternity', title: 'Maternity Shoots',
            desc: 'Embracing the beautiful journey of motherhood through delicate and artistic photography.',
            images: [
                'https://images.unsplash.com/photo-1516086884615-56a93bce7dc1?auto=format&fit=crop&q=80&w=800',
                'https://images.unsplash.com/photo-1514809278913-9aa6fdfb5ac1?auto=format&fit=crop&q=80&w=800',
                'https://images.unsplash.com/photo-1492552181161-62217fc3076d?auto=format&fit=crop&q=80&w=800',
                'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=800'
            ]
        },
        {
            id: 'aurudu', title: 'Aurudu Shoots',
            desc: 'Traditional concepts reflecting our rich heritage and New Year celebrations.',
            images: [
                'images/service_aurudu.png',
                'https://images.unsplash.com/photo-1589146522340-e79435b80b72?auto=format&fit=crop&q=80&w=800',
                'https://images.unsplash.com/photo-1621252179027-9ba0b4718cdb?auto=format&fit=crop&q=80&w=800',
                'https://images.unsplash.com/photo-1549449852-ea56f9af99ad?auto=format&fit=crop&q=80&w=800'
            ]
        },
        {
            id: 'school-events', title: 'All School Events',
            desc: 'From sports meets to prize givings, perfectly documenting the school milestones.',
            images: [
                'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&q=80&w=800',
                'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&q=80&w=800',
                'https://images.unsplash.com/photo-1511629091441-ee46146481b6?auto=format&fit=crop&q=80&w=800',
                'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&q=80&w=800'
            ]
        },
        {
            id: 'musical-shows', title: 'Musical Shows',
            desc: 'Concerts, festivals, and live music packed with dynamic stage lighting.',
            images: [
                'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?auto=format&fit=crop&q=80&w=800',
                'https://images.unsplash.com/photo-1533174000273-e18e8df63ccb?auto=format&fit=crop&q=80&w=800',
                'https://images.unsplash.com/photo-1470229722913-7c090be5c520?auto=format&fit=crop&q=80&w=800',
                'https://images.unsplash.com/photo-1429962714451-bb934ecdc4ec?auto=format&fit=crop&q=80&w=800'
            ]
        },
        {
            id: 'all-events', title: 'All Events',
            desc: 'Corporate gatherings, parties, and private functions handled with prime professionalism.',
            images: [
                'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&q=80&w=800',
                'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&q=80&w=800',
                'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&q=80&w=800',
                'https://images.unsplash.com/photo-1527529482837-4698179dc6ce?auto=format&fit=crop&q=80&w=800'
            ]
        }
    ];

    const servicesContainer = document.getElementById('services-container');

    servicesData.forEach((service, index) => {
        const block = document.createElement('div');
        block.className = 'service-block reveal-up';
        block.innerHTML = `
            <div class="service-info">
                <h3>${service.title}</h3>
                <p>${service.desc}</p>
                <a href="#contact" class="btn primary-btn">Book This Service</a>
            </div>
            <div class="service-gallery">
                ${service.images.map(imgSrc => `
                    <div class="gallery-item" onclick="openModal('${imgSrc}')">
                        <img src="${imgSrc}" loading="lazy" alt="${service.title} Photography">
                    </div>
                `).join('')}
            </div>
        `;
        servicesContainer.appendChild(block);
    });

    /* --- Scroll Animations via Intersection Observer --- */
    const revealElements = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right, .fade-up');
    
    // Set active immediately for elements already in viewport on load
    setTimeout(() => {
        document.querySelectorAll('.hero .fade-up').forEach(el => el.classList.add('active'));
    }, 100);

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, {
        root: null,
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    });

    revealElements.forEach(el => revealObserver.observe(el));

    /* --- Modal logic --- */
    const modal = document.getElementById('image-modal');
    const modalImg = document.getElementById('modal-img');
    const modalClose = document.getElementById('modal-close');

    window.openModal = function(src) {
        modal.style.display = 'flex';
        modalImg.src = src;
        
        // Disable body scroll
        document.body.style.overflow = 'hidden';
    }

    modalClose.onclick = function() {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }

    window.onclick = function(event) {
        if (event.target === modal) {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    }
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if(targetId === '#') return;
            const target = document.querySelector(targetId);
            if(target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
});
