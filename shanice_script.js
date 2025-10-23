document.addEventListener('DOMContentLoaded', () => {
  const searchInput = document.querySelector('.search input');
  const products = document.querySelectorAll('.product');
  const shopSection = document.querySelector('#shop');

  searchInput.addEventListener('focus', () => {
    shopSection.classList.remove('hidden');
  });

  searchInput.addEventListener('input', () => {
    const query = searchInput.value.toLowerCase().trim();

    let hasResults = false;
    products.forEach((product) => {
      const title = product.querySelector('h3').textContent.toLowerCase();
      const price = product.querySelector('p').textContent.toLowerCase();

      if (title.includes(query) || price.includes(query)) {
        product.style.display = '';
        hasResults = true;
      } else {
        product.style.display = 'none';
      }
    });

    const noResultsMsg = document.getElementById('no-results');
    if (!noResultsMsg) {
      const msg = document.createElement('p');
      msg.id = 'no-results';
      msg.style.textAlign = 'center';
      msg.style.marginTop = '1rem';
      msg.style.color = 'gray';
      msg.textContent = 'No matching shoes found.';
      shopSection.appendChild(msg);
    }

    document.getElementById('no-results').style.display = hasResults
      ? 'none'
      : 'block';
  });
});

document.querySelector('.checkout-btn').addEventListener('click', openCheckout);

function openCheckout() {
  const checkoutModal = document.getElementById('checkout-modal');
  const checkoutItems = document.getElementById('checkout-items');
  const checkoutTotal = document.getElementById('checkout-total');

  if (cart.length === 0) {
    Swal.fire({
      icon: 'warning',
      title: 'Empty Cart',
      text: 'Your cart is empty!',
      confirmButtonColor: '#3085d6',
    });
    return;
  }

  // Display cart items in the checkout modal
  let html = '<ul>';
  let total = 0;

  cart.forEach((item) => {
    const itemTotal = item.price * item.quantity;
    total += itemTotal;
    html += `
      <li>
        ${item.product} (${item.size})
        <span class="checkout-color" style="background-color:${
          item.color
        }; width:15px; height:15px; display:inline-block; border:1px solid #000;"></span>
        ×${item.quantity} - ₱${itemTotal.toLocaleString('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}

      </li>
    `;
  });

  html += '</ul>';
  checkoutItems.innerHTML = html;
  checkoutTotal.textContent = `₱${total.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

  checkoutModal.style.display = 'block';
}

function closeCheckout() {
  document.getElementById('checkout-modal').style.display = 'none';
}

//checkout and generation of recebo
document
  .getElementById('checkout-form')
  .addEventListener('submit', async (e) => {
    e.preventDefault();

    const name = document.getElementById('checkout-name').value.trim();
    const address = document.getElementById('checkout-address').value.trim();
    const phone = document.getElementById('checkout-phone').value.trim();

    if (!name || !address || !phone) {
      Swal.fire({
        title: 'Incomplete Details',
        text: 'Please fill out all shipping fields!',
        confirmButtonColor: '#d33',
      });
      return;
    }

    const result = await Swal.fire({
      title: 'Confirm Your Order',
      html: `
      <strong>Name:</strong> ${name}<br>
      <strong>Address:</strong> ${address}<br>
      <strong>Phone:</strong> ${phone}<br><br>
      Are you sure you want to place this order?
    `,
      showCancelButton: true,
      confirmButtonText: 'Yes, Confirm Order',
      cancelButtonText: 'Cancel',
      confirmButtonColor: '#28a745',
    });

    if (!result.isConfirmed) return;

    closeCheckout();

    await Swal.fire({
      title: 'Order Placed',
      text: 'Thank you for your purchase. Your receipt will be generated shortly.',
      confirmButtonColor: '#3085d6',
    });
    generatePDFReceipt(name, address, phone);

    cart = [];
    updateCartCount();
    displayCart();
  });

function generatePDFReceipt(name, address, phone) {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();

  doc.setFont('Times', 'Bold');
  doc.setFontSize(18);
  doc.text('ORDER RECEIPT', 105, 20, { align: 'center' });

  doc.setFont('Times', 'Normal');
  doc.setFontSize(11);
  const today = new Date().toLocaleDateString();
  doc.text(`Date Issued: ${today}`, 20, 30);

  // Customer Information
  doc.setFontSize(12);
  doc.text('Customer Information', 20, 45);
  doc.setLineWidth(0.3);
  doc.line(20, 47, 190, 47);

  doc.setFontSize(11);
  doc.text(`Name: ${name}`, 20, 55);
  doc.text(`Address: ${address}`, 20, 62);
  doc.text(`Phone: ${phone}`, 20, 69);

  doc.setFontSize(12);
  doc.text('Order Summary', 20, 85);
  doc.line(20, 87, 190, 87);

  let y = 95;
  let total = 0;

  doc.setFont('Times', 'Normal');
  doc.setFontSize(11);

  cart.forEach((item) => {
    const itemTotal = item.price * item.quantity;
    total += itemTotal;
    doc.text(`${item.product} (${item.size}) × ${item.quantity}`, 20, y);
    doc.text(
      `${itemTotal.toLocaleString('en-US', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      })} pesos`,
      160,
      y,
      { align: 'right' },
    );

    y += 8;
  });

  doc.setFont('Times', 'Bold');
  doc.text('Total:', 20, y + 5);
  doc.text(
    `${total.toLocaleString('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })} pesos`,
    160,
    y + 5,
    { align: 'right' },
  );

  doc.setFont('Times', 'Italic');
  doc.setFontSize(11);
  doc.text('Thank you for your purchase!', 105, y + 20, { align: 'center' });
  doc.text('Please keep this receipt for your records.', 105, y + 27, {
    align: 'center',
  });

  doc.save('Order_Receipt.pdf');
}
