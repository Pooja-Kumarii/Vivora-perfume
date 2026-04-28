// Vivora - Premium Perfume Brand
// GSAP Animations & Interactive Logic

document.addEventListener('DOMContentLoaded', () => {
    // GSAP Register ScrollTrigger
    gsap.registerPlugin(ScrollTrigger);

    // ===== NAVBAR SCROLL EFFECT =====
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // ===== HERO SECTION ANIMATIONS =====
    const heroTl = gsap.timeline();

    heroTl.from('.hero-title', {
        y: 100,
        opacity: 0,
        duration: 1.2,
        ease: 'power4.out'
    })
    .from('.hero-subtitle', {
        y: 50,
        opacity: 0,
        duration: 1,
        ease: 'power3.out'
    }, '-=0.8')
    .from('.btn-primary', {
        scale: 0.8,
        opacity: 0,
        duration: 0.8,
        ease: 'back.out(1.7)'
    }, '-=0.6');

    // ===== HERO VIDEO SPEED =====
    const heroVideo = document.querySelector('.hero-video');
    if (heroVideo) {
        heroVideo.playbackRate = 0.72;
    }

    // ===== SCROLL ANIMATIONS FOR SECTIONS =====
    gsap.utils.toArray('.feature-card, .glass').forEach((card, i) => {
        gsap.from(card, {
            scrollTrigger: {
                trigger: card,
                start: 'top 90%',
                toggleActions: 'play none none none'
            },
            y: 30,
            opacity: 0,
            duration: 0.8,
            delay: i * 0.1,
            ease: 'power2.out'
        });
    });

    // ===== SMOOTH PAGE TRANSITIONS =====
    document.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            if (href && href.includes('.html') && !href.startsWith('#')) {
                e.preventDefault();
                gsap.to('body', {
                    opacity: 0,
                    duration: 0.4,
                    onComplete: () => {
                        window.location.href = href;
                    }
                });
            }
        });
    });

    // ===== MOBILE MENU TOGGLE =====
    const mobileMenu = document.getElementById('mobile-menu');
    const navLinks = document.getElementById('nav-links');

    if (mobileMenu) {
        mobileMenu.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            mobileMenu.classList.toggle('is-active');
        });
        
        // Close menu when a link is clicked
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                mobileMenu.classList.remove('is-active');
            });
        });
    }

    // ===== PAGE LOAD ANIMATION =====
    gsap.from('body', {
        opacity: 0,
        duration: 0.8,
        ease: 'power2.inOut'
    });

    // ===== QUANTITY AND PRICE CALCULATION =====
    const basePrice = 3500; // Price per item in Rs

    function updateTotals(quantity) {
        const subtotal = basePrice * quantity;
        const total = subtotal; // No shipping cost

        // Update cart page elements
        const cartQuantityInputs = document.querySelectorAll('.cart-item input[type="number"]');
        const cartItemTotals = document.querySelectorAll('.cart-item .total-amount');
        const cartSubtotal = document.querySelector('.cart-summary .price-dark');
        const cartTotal = document.querySelector('.cart-summary .total-amount');

        cartQuantityInputs.forEach(input => input.value = quantity);
        cartItemTotals.forEach(total => total.textContent = `${subtotal}Rs`);
        if (cartSubtotal) cartSubtotal.textContent = `${subtotal}Rs`;
        if (cartTotal) cartTotal.textContent = `${total}Rs`;

        // Update checkout page elements
        const checkoutQuantity = document.getElementById('checkout-quantity');
        const checkoutPrice = document.getElementById('checkout-price');
        const checkoutSubtotal = document.getElementById('checkout-subtotal');
        const checkoutTotal = document.getElementById('checkout-total');

        if (checkoutQuantity) checkoutQuantity.textContent = quantity;
        if (checkoutPrice) checkoutPrice.textContent = `${subtotal}Rs`;
        if (checkoutSubtotal) checkoutSubtotal.textContent = `${subtotal}Rs`;
        if (checkoutTotal) checkoutTotal.textContent = `${total}Rs`;
    }

    // Handle quantity changes in cart
    document.addEventListener('click', (e) => {
        if (e.target.matches('.quantity-selector button')) {
            e.preventDefault();
            const input = e.target.parentElement.querySelector('input[type="number"]');
            let quantity = parseInt(input.value);

            if (e.target.textContent === '+') {
                quantity++;
            } else if (e.target.textContent === '-' && quantity > 1) {
                quantity--;
            }

            input.value = quantity;
            updateTotals(quantity);
        }
    });

    // Handle direct quantity input changes
    document.addEventListener('input', (e) => {
        if (e.target.matches('.quantity-selector input[type="number"]')) {
            let quantity = parseInt(e.target.value);
            if (isNaN(quantity) || quantity < 1) {
                quantity = 1;
                e.target.value = 1;
            }
            updateTotals(quantity);
        }
    });

    // Initialize totals on page load
    updateTotals(1);
});
