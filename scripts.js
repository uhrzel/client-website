// scripts.js

// Slider functionality
let currentSlide = 0;
const slides = document.querySelectorAll('.slide');

function nextSlide() {
  slides[currentSlide].classList.remove('active');
  currentSlide = (currentSlide + 1) % slides.length;
  slides[currentSlide].classList.add('active');
}

setInterval(nextSlide, 4000);

// Cart storage - updated to include size
let cart = [];

// Product details (data & sizes)
const products = [
  //sports shoes 0-10
  {
    name: 'Nike Pegasus 41',
    price: 7395,
    image: 'assets/NikePegasus41_Sports.png',
    description:
      'The Nike Pegasus 41 is a reliable daily trainer designed for women runners, offering responsive ReactX foam cushioning wrapped around dual Air',
    sizes: ['6', '7', '8', '9', '10', '11', '12'],
    features: [
      'Breathable mesh upper',
      'Cushioned sole',
      'Durable rubber outsole',
    ],
    colors: ['#000000', '#ffffff', '#1e90ff'],
  },
  {
    name: 'Adidas Dropset Strength Training Shoes',
    price: 8000,
    image: 'assets/AdidasDropsetStrengthTraining_Sports.jpg',
    description:
      'These adidas by Stella McCartney shoes feature a stiff heel and plush forefoot for a grounded yet energised feel, perfect for training, short runs and everyday wear.',
    sizes: ['6', '7', '8', '9', '10', '11', '12'],
    features: ['Leather upper', 'Water-resistant', 'Comfortable insole'],
    colors: ['#ffffff', '#000000', '#808080'],
  },
  {
    name: 'Softride Sera Gleam Sneakers Women',
    price: 4200,
    image: 'assets/SoftrideSeraGleamSneakersWomen_Sports.jpg',
    description:
      'Designed for those who value both performance and aesthetics, these sneakers offer unparalleled cushioning and support.',
    sizes: ['6', '7', '8', '9', '10', '11', '12'],
    features: ['Adjustable straps', 'Lightweight material', 'Quick-dry'],
    colors: ['#ff69b4', '#f5f5f5', '#000000'],
  },
  {
    name: 'Adizero Adios Pro 4 Shoes',
    price: 13000,
    image: 'assets/AdizeroAdiosPro4_Sports.png',
    description:
      'The Adios Pro 4 is made for fast runners who want to experience faster, with enhanced features designed to optimize running efficiency',
    sizes: ['6', '7', '8', '9', '10', '11', '12'],
    features: ['Advanced cushioning', 'Breathable mesh', 'Traction outsole'],
    colors: ['#ff4500', '#1e1e1e', '#f0f0f0'],
  },
  {
    name: '530 Unisex Sneakers Shoes',
    price: 6795,
    image: 'assets/530UnisexSneakers_Sports.png',
    description:
      "The New Balance 530 is a timeless unisex lifestyle sneaker, reviving the early 2000s runner aesthetic with modern comfort—featuring a chunky silhouette, breathable mesh upper, and premium leather overlays for a retro vibe that's perfect for casual streetwear, errands, or light workouts",
    sizes: ['6', '7', '8', '9', '10', '11', '12'],
    features: ['Colorful design', 'Flexible sole', 'Easy to clean'],
    colors: ['#c0c0c0', '#000000', '#4682b4'],
  },
  {
    name: 'Vomero Plus Road Running Shoes',
    price: 7516,
    image: 'assets/VomeroPlusRoadRunning_Sports.png',
    description:
      'Take maximum cushioning to the next level with the Vomero Plus. It provides an ultra -comfortable ride for every day runs thanks to a mountainous stack of full-length ZoomX foam, the most responsive foam in the industry. Plus, the engineered mesh upper is made of soft, breathable yarn for a comfortable fit.',
    sizes: ['6', '7', '8', '9', '10', '11', '12'],
    features: ['Slip-on design', 'Leather upper', 'Comfortable fit'],
    colors: ['#708090', '#ffffff', '#87ceeb'],
  },
  {
    name: 'Jordan Heir Series',
    price: 3717,
    image: 'assets/JordanHeirSeries_Sports.png',
    description:
      "The Jordan Heir Series PF Women's Basketball Shoes in Light Soft Pink blend Jumpman heritage with modern tech—sleek, ",
    sizes: ['6', '7', '8', '9', '10', '11', '12'],
    features: ['Slip-on design', 'Leather upper', 'Comfortable fit'],
    colors: ['#ffb6c1', '#000000', '#ffffff'],
  },
  {
    name: 'Nike P-6000',
    price: 6195,
    image: 'assets/Nike P-6000_Sport.png',
    description:
      'The Nike P-6000 is a retro-futuristic sneaker inspired by the 2006 Air Pegasus, blending Y2K style with metallic chrome leather, breathable mesh, soft foam cushioning, and grippy waffle outsole for lightweight, all-day urban comfort',
    sizes: ['6', '7', '8', '9', '10', '11', '12'],
    features: ['Slip-on design', 'Leather upper', 'Comfortable fit'],
    colors: ['#dcdcdc', '#000000', '#4169e1'],
  },
  {
    name: 'Adidas Taekwondo shoes',
    price: 6000,
    image: 'assets/AdidasTaekwondo_Sports.png',
    description:
      "The adidas Taekwondo shoes offer a nod to the early '00s with a minimal, slip-on design that's deeply rooted in the history of martial arts.",
    sizes: ['6', '7', '8', '9', '10', '11', '12'],
    features: ['Slip-on design', 'Leather upper', 'Comfortable fit'],
    colors: ['#ffffff', '#000000', '#c0c0c0'],
  },
  {
    name: 'Velocity NITRO™ 4 Running Shoes',
    price: 7600,
    image: 'assets/VelocityNITRO™4Running_Sports.png',
    description:
      "The Puma Velocity Nitro™ 4 Women's Running Shoes are a lightweight, versatile daily trainer for road running and everyday activities like walking or gym sessions. Featuring a responsive NITROFOAM™ midsole for natural cushioning and energy return, breathable mesh upper, and durable PUMAGRIP outsole, they're ideal for short to medium distances. Praised for flexibility, peppiness, true-to-size fit, and lasting non-maximalist design",
    sizes: ['6', '7', '8', '9', '10', '11', '12'],
    features: ['Slip-on design', 'Leather upper', 'Comfortable fit'],
    colors: ['#ff4500', '#ffffff', '#808080'],
  },

  //lifestyle shoes 11-20
  {
    name: 'Nike Court Legacy Lift',
    price: 4495,
    image: 'assets/NikeCourtLegacyLift_LifeStyle.png',
    description:
      'chunky-style low top tennis / casual sneaker with platform lift',
    sizes: ['6', '7', '8', '9', '10', '11', '12'],
    features: ['Slip-on design', 'Leather upper', 'Comfortable fit'],
    colors: ['#ffffff', '#000000', '#d2b48c'],
  },
  {
    name: 'Samba Jane',
    price: 5500,
    image: 'assets/SambaJane_LifeStyle.png',
    description:
      'A feminine take on the classic Samba silhouette, good for streetwear',
    sizes: ['6', '7', '8', '9', '10', '11', '12'],
    features: ['Slip-on design', 'Leather upper', 'Comfortable fit'],
    colors: ['#ffb6c1', '#000000', '#ffffff'],
  },
  {
    name: 'Air Max Muse',
    price: 8595,
    image: 'assets/AirMaxMuse_LifeStyle.png',
    description: 'Lifestyle / casual with visible Air styling',
    sizes: ['6', '7', '8', '9', '10', '11', '12'],
    features: ['Slip-on design', 'Leather upper', 'Comfortable fit'],
    colors: ['#f0f0f0', '#000000', '#6495ed'],
  },
  {
    name: 'New Balance 237 Women',
    price: 5995,
    image: 'assets/NewBalance237Women_LifeStyle.jpg',
    description: 'Fashion-forward casual sneaker',
    sizes: ['6', '7', '8', '9', '10', '11', '12'],
    features: ['Slip-on design', 'Leather upper', 'Comfortable fit'],
    colors: ['#e0e0e0', '#000000', '#c71585'],
  },
  {
    name: 'Speedcat OG Sneakers Unisex',
    price: 7100,
    image: 'assets/SpeedcatOGSneakersUnisex_LifeStyle.png',
    description:
      'The design emphasizes sleek, low profile aesthetics derived from racing culture',
    sizes: ['6', '7', '8', '9', '10', '11', '12'],
    features: ['Slip-on design', 'Leather upper', 'Comfortable fit'],
    colors: ['#ff0000', '#000000', '#808080'],
  },
  {
    name: 'PUMA x ROSÉ Speedcat Lea Sneakers Women',
    price: 7900,
    image: 'assets/PUMA x ROSÉ Speedcat Lea Sneakers Women_LifeStyle.png',
    description:
      'The collection fuses classic streetwear with elevated country club aesthetics and personalized touches.',
    sizes: ['6', '7', '8', '9', '10', '11', '12'],
    features: ['Slip-on design', 'Leather upper', 'Comfortable fit'],
    colors: ['#ffc0cb', '#ffffff', '#000000'],
  },
  {
    name: 'Samba OG Sneakers Shoes',
    price: 6800,
    image: 'assets/Samba OG Sneakers Shoes_LifeStyle.png',
    description:
      'These lifestyle trainers, crafted from premium leather, offer a timeless football silhouette',
    sizes: ['6', '7', '8', '9', '10', '11', '12'],
    features: ['Slip-on design', 'Leather upper', 'Comfortable fit'],
    colors: ['#ffffff', '#000000', '#d2b48c'],
  },
  {
    name: "Cloud 6 Women's Sneaker's Shoes",
    price: 8590,
    image: "assets/Cloud 6 Women's Sneaker's Shoes_LifeStyle.png",
    description:
      "Our all-day signature shoe, upgraded for more comfort. It's your new staple for any style.",
    sizes: ['6', '7', '8', '9', '10', '11', '12'],
    features: ['Slip-on design', 'Leather upper', 'Comfortable fit'],
    colors: ['#b0e0e6', '#ffffff', '#000000'],
  },
  {
    name: 'Run Star Trainer',
    price: 4990,
    image: 'assets/Run Star Trainer_LifeStyle.png',
    description:
      'A contemporary platform sneaker by Converse that fuses casual style and sporty flair.',
    sizes: ['6', '7', '8', '9', '10', '11', '12'],
    features: ['Slip-on design', 'Leather upper', 'Comfortable fit'],
    colors: ['#000000', '#ffffff', '#ff6347'],
  },
  {
    name: 'Speedcat Suede Cafe Ballet Sneakers Women',
    price: 5200,
    image: 'assets/Speedcat Suede Cafe Ballet Sneakers Women_LifeStyle.png',
    description:
      "The Puma Speedcat Suede Cafe Ballet Sneakers for women blend ballet flat elegance with the brand's racing heritage, featuring a soft suede upper in mocha and latte tones for a chic cafe-inspired look",
    sizes: ['6', '7', '8', '9', '10', '11', '12'],
    features: ['Slip-on design', 'Leather upper', 'Comfortable fit'],
    colors: ['#a0522d', '#deb887', '#ffffff'],
  },
];

// Show/hide sections
function showSection(sectionName) {
  const sections = [
    'homepage',
    'shop',
    'cart',
    'aboutus',
    'signup',
    'register',
  ];
  sections.forEach((section) => {
    const el = document.getElementById(section);
    if (section === sectionName) {
      el.classList.remove('hidden');
    } else {
      el.classList.add('hidden');
    }
  });

  if (sectionName === 'cart') {
    displayCart();
  }
}

// Add to cart functionality (from homepage)
document.addEventListener('click', function (e) {
  if (
    e.target.classList.contains('add-to-cart') &&
    !e.target.classList.contains('add-to-cart-btn-detail')
  ) {
    const product = e.target.dataset.product;
    const price = parseFloat(e.target.dataset.price);

    if (product && price) {
      addToCart(product, price, 'Default Size'); // Default size for quick add
    }
  }
});

function addToCart(product, price, size, color = 'Default Color') {
  const existingItem = cart.find(
    (item) =>
      item.product === product && item.size === size && item.color === color,
  );

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({ product, price, size, color, quantity: 1 });
  }

  updateCartCount();
  alert(`${product} (${size}) added to cart!`);
}

function removeFromCart(index) {
  cart.splice(index, 1);
  updateCartCount();
  displayCart();
}

function updateCartCount() {
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  document.getElementById('cart-count').textContent = count;
}

function displayCart() {
  const cartItemsEl = document.getElementById('cart-items');
  const cartSummaryEl = document.getElementById('cart-summary');

  if (cart.length === 0) {
    cartItemsEl.innerHTML = `
            <div class="empty-cart">
                <p>Your cart is empty</p>
                <button class="add-to-cart" onclick="showSection('shop')">Start Shopping</button>
            </div>
        `;
    cartSummaryEl.style.display = 'none';
    return;
  }

  let html = '';
  let total = 0;

  cart.forEach((item, index) => {
    const itemTotal = item.price * item.quantity;
    total += itemTotal;

    html += `
            <div class="cart-item">
                <div class="cart-item-info">
                    <span class="cart-item-name">${item.product}</span>
                    <span class="cart-item-size">Size: ${item.size}</span>
                      <div class="cart-item-color">
          Color: <span class="color-box" style="background-color:${
            item.color
          };"></span>
        </div>
                    <span>×${item.quantity}</span>
                    <span>₱${itemTotal.toLocaleString('en-US', {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    })}</span>

                </div>
                <button class="remove-btn" onclick="removeFromCart(${index})">Remove</button>
            </div>
        `;
  });

  cartItemsEl.innerHTML = html;
  document.getElementById('cart-total').textContent = `₱${total.toLocaleString(
    'en-US',
    { minimumFractionDigits: 2, maximumFractionDigits: 2 },
  )}`;

  cartSummaryEl.style.display = 'block';
}

// Filter products
function filterProducts(category) {
  showSection('shop');

  const products = document.querySelectorAll('#shop-products .product');
  const buttons = document.querySelectorAll('.filter-btn');

  buttons.forEach((btn) => btn.classList.remove('active'));
  event.target.classList.add('active');

  products.forEach((product) => {
    if (category === 'All' || product.dataset.category === category) {
      product.style.display = 'block';
    } else {
      product.style.display = 'none';
    }
  });
}

// Product detail modal functions
function openProductDetail(index) {
  const product = products[index];
  document.getElementById('modal-product-image').src = product.image;
  document.getElementById('modal-product-name').textContent = product.name;
  document.getElementById('modal-product-description').textContent =
    product.description;
  document.getElementById(
    'modal-product-price',
  ).textContent = `₱${product.price.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

  const sizeSelect = document.getElementById('size-select');
  sizeSelect.innerHTML = '';
  product.sizes.forEach((size) => {
    const option = document.createElement('option');
    option.value = size;
    option.textContent = size;
    sizeSelect.appendChild(option);
  });

  const featuresList = document.getElementById('modal-product-features');
  featuresList.innerHTML = '';
  product.features.forEach((feature) => {
    const li = document.createElement('li');
    li.textContent = feature;
    featuresList.appendChild(li);
  });
  const colorContainer = document.getElementById('color-options');
  colorContainer.innerHTML = '';
  if (product.colors && product.colors.length > 0) {
    product.colors.forEach((color) => {
      const colorCircle = document.createElement('div');
      colorCircle.classList.add('color-circle');
      colorCircle.style.backgroundColor = color;
      colorCircle.setAttribute('title', color);
      colorContainer.appendChild(colorCircle);

      // Optional: make color selectable
      colorCircle.addEventListener('click', () => {
        document
          .querySelectorAll('.color-circle')
          .forEach((c) => c.classList.remove('selected'));
        colorCircle.classList.add('selected');
        selectedColor = color;
      });
    });
  } else {
    colorContainer.innerHTML = `<p class="no-colors">No color options available</p>`;
  }

  document.getElementById('product-modal').style.display = 'block';
}

function closeProductDetail() {
  document.getElementById('product-modal').style.display = 'none';
}
let selectedColor = null;
function addToCartFromModal() {
  const productName = document.getElementById('modal-product-name').textContent;
  const product = products.find((p) => p.name === productName);
  const size = document.getElementById('size-select').value;
  if (!selectedColor) {
    alert('Please select a color before adding to cart.');
    return;
  }
  if (product && size) {
    addToCart(product.name, product.price, size, selectedColor);
    closeProductDetail();
  }
}

// Initialize
updateCartCount();

// Signup Form Validation and Submission
// Utility function to validate field and show/hide error
function validateField(
  fieldId,
  validationFn,
  errorId,
  errorMsg,
  isRequired = true,
) {
  const field = document.getElementById(fieldId);
  const error = document.getElementById(errorId);
  const label = field.previousElementSibling
    ? field.previousElementSibling.textContent.trim()
    : fieldId;

  const validate = () => {
    const value = field.value.trim();
    if (value === '' && isRequired) {
      showError(error, `${label} is required.`);
      return false;
    }
    if (value !== '' && !validationFn(value)) {
      showError(error, errorMsg);
      return false;
    }
    hideError(error);
    return true;
  };

  field.addEventListener('blur', validate);
  field.addEventListener('input', validate);
  return validate; // Return the validate function for submission use
}

function showError(errorEl, msg) {
  errorEl.textContent = msg;
  errorEl.style.display = 'block';
}

function hideError(errorEl) {
  errorEl.style.display = 'none';
}

// Validation functions
const validations = {
  firstName: (val) => /^[a-zA-Z\s]{2,}$/.test(val),
  lastName: (val) => /^[a-zA-Z\s]{2,}$/.test(val),
  email: (val) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val),
  addressLine1: (val) => val.length >= 5,
  addressLine2: (val) => val === '' || val.length >= 5,
  state: (val) => /^[a-zA-Z\s]{2,}$/.test(val),
  postalCode: (val) => /^\d{4}$/.test(val),
  phone: (val) => /^\d{7,15}$/.test(val),
  password: (val) =>
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=\$\${};':"\\|,.<>\/?])[A-Za-z\d!@#$%^&*()_+\-=\$\${};':"\\|,.<>\/?]{8,}$/.test(
      val,
    ),
  dob: (val) => {
    const today = new Date();
    const birthDate = new Date(val);
    const age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    if (
      monthDiff < 0 ||
      (monthDiff === 0 && today.getDate() < birthDate.getDate())
    ) {
      age--;
    }
    return age >= 18;
  },
};

const validateFunctions = {};
validateFunctions.firstName = validateField(
  'firstName',
  validations.firstName,
  'firstNameError',
  'First name must contain only letters and be at least 2 characters.',
  true,
);
validateFunctions.lastName = validateField(
  'lastName',
  validations.lastName,
  'lastNameError',
  'Last name must contain only letters and be at least 2 characters.',
  true,
);
validateFunctions.email = validateField(
  'email',
  validations.email,
  'emailError',
  'Please enter a valid email address.',
  true,
);
validateFunctions.addressLine1 = validateField(
  'addressLine1',
  validations.addressLine1,
  'addressLine1Error',
  'Address line 1 must be at least 5 characters.',
  true,
);
validateFunctions.addressLine2 = validateField(
  'addressLine2',
  validations.addressLine2,
  'addressLine2Error',
  'Address line 2 must be at least 5 characters if provided.',
  false,
);
validateFunctions.state = validateField(
  'state',
  validations.state,
  'stateError',
  'State must contain only letters and be at least 2 characters.',
  true,
);
validateFunctions.postalCode = validateField(
  'postalCode',
  validations.postalCode,
  'postalCodeError',
  'Postal code must be exactly 4 digits (Philippine format).',
  true,
);
validateFunctions.phone = validateField(
  'phone',
  validations.phone,
  'phoneError',
  'Phone number must contain only digits and be 7-15 characters long.',
  true,
);
validateFunctions.password = validateField(
  'password',
  validations.password,
  'passwordError',
  'Password must be at least 8 characters long and include at least one uppercase letter, one lowercase letter, one number, and one special character (e.g., !@#$%^&*).',
  true,
);
validateFunctions.dob = validateField(
  'dob',
  validations.dob,
  'dobError',
  'You must be at least 18 years old.',
  true,
);

['gender', 'country'].forEach((id) => {
  const field = document.getElementById(id);
  const error = document.getElementById(id + 'Error');
  const validateSelect = () => {
    if (field.value === '') {
      showError(error, 'Please select an option.');
      return false;
    } else {
      hideError(error);
      return true;
    }
  };
  field.addEventListener('change', validateSelect);
  validateFunctions[id] = validateSelect;
  validateSelect();
});

// Confirm password validation
const passwordField = document.getElementById('password');
const confirmPasswordField = document.getElementById('confirmPassword');
const confirmError = document.getElementById('confirmPasswordError');

const validateConfirm = () => {
  const password = passwordField.value.trim();
  const confirm = confirmPasswordField.value.trim();
  if (confirm === '') {
    showError(confirmError, 'Confirm password is required.');
    return false;
  }
  if (confirm !== password) {
    showError(confirmError, 'Passwords do not match.');
    return false;
  } else {
    hideError(confirmError);
    return true;
  }
};

confirmPasswordField.addEventListener('input', validateConfirm);
confirmPasswordField.addEventListener('blur', validateConfirm);
passwordField.addEventListener('input', () => {
  if (confirmPasswordField.value !== '') {
    validateConfirm();
  }
});
passwordField.addEventListener('blur', () => {
  if (confirmPasswordField.value !== '') {
    validateConfirm();
  }
});
validateFunctions.confirmPassword = validateConfirm;

// Terms checkbox
const terms = document.getElementById('terms');
const termsError = document.getElementById('termsError');
const validateTerms = () => {
  if (!terms.checked) {
    showError(termsError, 'You must accept the terms and conditions.');
    return false;
  } else {
    hideError(termsError);
    return true;
  }
};
terms.addEventListener('change', validateTerms);
validateFunctions.terms = validateTerms;

// Form submission
document
  .getElementById('registrationForm')
  .addEventListener('submit', function (event) {
    event.preventDefault();

    // Trigger validation on all fields
    let isValid = true;

    Object.keys(validateFunctions).forEach((key) => {
      if (!validateFunctions[key]()) {
        isValid = false;
      }
    });

    if (isValid) {
      const successMessage = document.getElementById('successMessage');
      successMessage.style.display = 'block';

      document.getElementById('registrationForm').style.display = 'none';

      setTimeout(() => {
        showSection('homepage'); // Redirect to homepage in single-page app
      }, 2000);
    } else {
      const firstError = document.querySelector(
        '.error-message[style*="block"]',
      );
      if (firstError) {
        firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
  });
