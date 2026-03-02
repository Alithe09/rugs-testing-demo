document.addEventListener('DOMContentLoaded', () => {
    // Mobile menu toggle
    const menuToggle = document.querySelector('.menu-toggle');
    const desktopNav = document.querySelector('.desktop-nav');
    const mobileMenu = document.getElementById('mobile-menu');
    const closeMobileMenu = document.getElementById('close-mobile-menu');

    if (menuToggle && mobileMenu) {
        menuToggle.addEventListener('click', () => {
            mobileMenu.classList.add('active');
            document.body.style.overflow = 'hidden';
        });

        if (closeMobileMenu) {
            closeMobileMenu.addEventListener('click', () => {
                mobileMenu.classList.remove('active');
                document.body.style.overflow = 'auto';
            });
        }

        // Close on link click
        const mobileLinks = mobileMenu.querySelectorAll('a');
        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.remove('active');
                document.body.style.overflow = 'auto';
            });
        });
    }

    // Scroll effect for header
    const header = document.querySelector('.site-header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 10) {
            header.style.boxShadow = 'var(--shadow-md)';
        } else {
            header.style.boxShadow = 'none';
        }
    });

    // Product Filtering
    const filterBtns = document.querySelectorAll('.filter-btn');
    const productCards = document.querySelectorAll('.product-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all
            filterBtns.forEach(b => b.classList.remove('active'));
            // Add active class to clicked
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            productCards.forEach(card => {
                if (filterValue === 'all' || card.getAttribute('data-category') === filterValue) {
                    card.style.display = 'block';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'scale(1)';
                    }, 50);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'scale(0.95)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 250);
                }
            });
        });
    });

    // Product Modal Logic
    const modal = document.getElementById('product-modal');
    const closeModal = document.getElementById('close-modal');
    const viewBtns = document.querySelectorAll('.product-actions .action-btn:first-child');
    const cartBtns = document.querySelectorAll('.product-actions .add-to-cart-btn');
    const modalTitle = document.getElementById('modal-title');
    const modalPrice = document.getElementById('modal-price');
    const modalMainImg = document.getElementById('modal-main-img');
    const cartCountSpan = document.querySelector('.cart-count');
    let cartCount = 0;

    // View Modal Logic
    viewBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const card = btn.closest('.product-card');
            const title = card.querySelector('.product-title').innerText;
            const price = card.querySelector('.product-price').innerText;
            const imgSrc = card.querySelector('.product-image').getAttribute('src');

            // Populate Modal
            modalTitle.innerText = title;
            modalPrice.innerText = price;
            modalMainImg.setAttribute('src', imgSrc);

            // Open Modal
            modal.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    });

    // Simple Cart Logic
    cartBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            cartCount++;
            if (cartCountSpan) {
                cartCountSpan.innerText = cartCount;
            }

            // tiny animation feedback
            btn.style.transform = 'scale(0.9)';
            setTimeout(() => {
                btn.style.transform = '';
            }, 100);
        });
    });

    // Add to cart from modal
    const modalAddToCartBtn = document.querySelector('.modal-details .btn-primary');
    if (modalAddToCartBtn) {
        modalAddToCartBtn.addEventListener('click', () => {
            cartCount++;
            if (cartCountSpan) {
                cartCountSpan.innerText = cartCount;
            }
            modal.classList.remove('active');
            document.body.style.overflow = 'auto';
        });
    }

    closeModal.addEventListener('click', () => {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
    });

    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    });

    // Modal Image Gallery
    const thumbnails = document.querySelectorAll('.modal-thumbnails img');
    thumbnails.forEach(thumb => {
        thumb.addEventListener('click', function () {
            thumbnails.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            modalMainImg.setAttribute('src', this.getAttribute('src'));
        });
    });

});
