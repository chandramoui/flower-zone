// Basic interactivity used across pages (only basic JS concepts used)

// Add small nav shadow on scroll
window.addEventListener('scroll', function() {
  var nav = document.querySelector('.navbar');
  if (!nav) return;
  if (window.scrollY > 30) {
    nav.style.boxShadow = '0 6px 18px rgba(18,53,36,0.12)';
  } else {
    nav.style.boxShadow = 'none';
  }
});

// BUY action: productName, productPrice
function buyNow(productName, productPrice) {
  var conf = confirm('Buy "' + productName + '" for ₹' + productPrice + '?');
  if (!conf) return;
  var name = prompt('Enter your name for the order (demo):');
  if (!name || name.trim() === '') {
    alert('Order cancelled: name required.');
    return;
  }
  alert('Thanks ' + name + '! Your order for "' + productName + '" (₹' + productPrice + ') is placed (demo).');
}

// Contact form submit handler
function submitContactForm(e) {
  if (e) e.preventDefault();
  var name = document.getElementById('name') ? document.getElementById('name').value.trim() : '';
  var email = document.getElementById('email') ? document.getElementById('email').value.trim() : '';
  var message = document.getElementById('message') ? document.getElementById('message').value.trim() : '';

  if (!name || !email || !message) {
    alert('Please fill all fields before sending.');
    return false;
  }
  if (email.indexOf('@') === -1) {
    alert('Please enter a valid email.');
    return false;
  }

  alert('Thank you ' + name + '! Your message has been received (demo).');
  // if form exists, reset it
  var form = document.getElementById('contactForm');
  if (form) form.reset();
  return false;
}


