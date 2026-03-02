document.addEventListener('DOMContentLoaded', () => {

    const checkoutItemList = document.getElementById('checkout-item-list');
    const chkSubtotal = document.getElementById('chk-subtotal');
    const chkTotal = document.getElementById('chk-total');

    // Retrieve cart data
    let cartData = JSON.parse(localStorage.getItem('cartData')) || [];

    function renderCheckoutSummary() {
        if (!checkoutItemList) return;

        checkoutItemList.innerHTML = '';
        let subtotal = 0;

        if (cartData.length === 0) {
            checkoutItemList.innerHTML = '<p style="color:var(--clr-text-muted); font-size:0.875rem;">Your cart is empty.</p>';
            if (chkSubtotal) chkSubtotal.innerText = '$0.00';
            if (chkTotal) chkTotal.innerText = '$0.00';
            return;
        }

        cartData.forEach(item => {
            const itemTotal = item.price * item.qty;
            subtotal += itemTotal;

            const itemHTML = `
                <div class="chk-item">
                    <div class="chk-item-img">
                        <img src="${item.image}" alt="${item.title}">
                        <span class="chk-item-qty">${item.qty}</span>
                    </div>
                    <div class="chk-item-info">
                        <span class="chk-item-title">${item.title}</span>
                        <span class="chk-item-variant">${item.variant || ''}</span>
                    </div>
                    <div class="chk-item-price">
                        $${itemTotal.toFixed(2)}
                    </div>
                </div>
            `;
            checkoutItemList.innerHTML += itemHTML;
        });

        if (chkSubtotal) chkSubtotal.innerText = `$${subtotal.toFixed(2)}`;
        if (chkTotal) chkTotal.innerText = `$${subtotal.toFixed(2)}`;
    }

    renderCheckoutSummary();

    // Form Submission Mock
    const checkoutForm = document.getElementById('checkout-form');
    if (checkoutForm) {
        checkoutForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Validate mock card info
            const ccv = document.getElementById('cvc').value;
            const exp = document.getElementById('exp').value;

            if (!ccv || !exp) {
                alert("Please complete the mock payment details.");
                return;
            }

            // Mock success process
            const btn = checkoutForm.querySelector('button[type="submit"]');
            btn.innerHTML = '<i class="ph ph-spinner ph-spin"></i> Processing...';
            btn.style.opacity = '0.7';
            btn.disabled = true;

            setTimeout(() => {
                // Clear cart on success
                localStorage.removeItem('cartData');
                alert("Payment Successful! Thank you for your order.");
                window.location.href = 'index.html'; // Redirect home
            }, 1500);
        });
    }

});
