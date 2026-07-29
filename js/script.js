const navbar = document.querySelector('.navbar');
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
const scrollTopBtn = document.querySelector('.scroll-top');
const reviewCards = document.querySelectorAll('.review-card');
const reviewDots = document.querySelectorAll('.review-dots span');
const prevReviewBtn = document.querySelector('.prev-review');
const nextReviewBtn = document.querySelector('.next-review');
const navLinkItems = document.querySelectorAll('.nav-links a');
const searchForm = document.querySelector('.search-bar');
const contactForm = document.querySelector('.contact-form');
const statNumbers = document.querySelectorAll('.stat-number');

let currentReview = 0;
let reviewInterval;

window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;
  
  
  if (scrollY > 80) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }


  if (scrollY > 500) {
    scrollTopBtn.classList.add('show');
  } else {
    scrollTopBtn.classList.remove('show');
  }

  updateActiveNavLink(scrollY);
});

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  navLinks.classList.toggle('active');
});

navLinkItems.forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navLinks.classList.remove('active');
  });
});

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      const navbarHeight = navbar.offsetHeight;
      const targetPosition = target.offsetTop - navbarHeight;
      
      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });
    }
  });
});

function updateActiveNavLink(scrollY) {
  const sections = document.querySelectorAll('section[id]');
  const navbarHeight = navbar.offsetHeight;

  sections.forEach(section => {
    const sectionTop = section.offsetTop - navbarHeight - 100;
    const sectionBottom = sectionTop + section.offsetHeight;
    const sectionId = section.getAttribute('id');
    
    if (scrollY >= sectionTop && scrollY < sectionBottom) {
      navLinkItems.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${sectionId}`) {
          link.classList.add('active');
        }
      });
    }
  });
}

scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
});

function showReview(index) {
  reviewCards.forEach(card => card.classList.remove('active'));
  reviewDots.forEach(dot => dot.classList.remove('active'));
  
  currentReview = (index + reviewCards.length) % reviewCards.length;
  
  reviewCards[currentReview].classList.add('active');
  reviewDots[currentReview].classList.add('active');
}

function nextReview() {
  showReview(currentReview + 1);
  resetReviewTimer();
}

function prevReview() {
  showReview(currentReview - 1);
  resetReviewTimer();
}

function resetReviewTimer() {
  clearInterval(reviewInterval);
  startReviewTimer();
}

function startReviewTimer() {
  reviewInterval = setInterval(() => {
    showReview(currentReview + 1);
  }, 5000);
}

if (prevReviewBtn && nextReviewBtn) {
  prevReviewBtn.addEventListener('click', prevReview);
  nextReviewBtn.addEventListener('click', nextReview);
}

reviewDots.forEach((dot, index) => {
  dot.addEventListener('click', () => {
    showReview(index);
    resetReviewTimer();
  });
});

showReview(0);
startReviewTimer();

const fadeElements = document.querySelectorAll('.fade-in');

const fadeObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      fadeObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
});

fadeElements.forEach(element => {
  fadeObserver.observe(element);
});

function animateCounter(element, target, duration = 2000) {
  const start = 0;
  const increment = target / (duration / 16);
  let current = start;
  
  const timer = setInterval(() => {
    current += increment;
    if (current >= target) {
      element.textContent = target;
      clearInterval(timer);
    } else {
      element.textContent = Math.floor(current);
    }
  }, 16);
}

const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const target = parseInt(entry.target.getAttribute('data-target'));
      animateCounter(entry.target, target);
      statsObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

statNumbers.forEach(stat => {
  statsObserver.observe(stat);
});

if (searchForm) {
  searchForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const destination = document.querySelector('#destination').value;
    const date = document.querySelector('#date').value;
    const travelers = document.querySelector('#travelers').value;
    
    if (destination) {
      alert(`✨ Searching for amazing trips to ${destination}!\n\nDate: ${date || 'Any date'}\nTravelers: ${travelers || '1'}\n\nWe'll find the best deals for you!`);
    } else {
      alert('Please enter a destination to start your adventure!');
    }
  });
}

if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const name = contactForm.querySelector('#name').value;
    const email = contactForm.querySelector('#email').value;
    const message = contactForm.querySelector('#message').value;
    
    if (name && email && message) {
      alert(`✅ Thank you ${name}! Your message has been received.\n\nWe'll get back to you at ${email} within 24 hours.`);
      contactForm.reset();
    } else {
      alert('Please fill in all fields before submitting.');
    }
  });
}

const dateInput = document.querySelector('#date');
if (dateInput) {
  const today = new Date().toISOString().split('T')[0];
  dateInput.setAttribute('min', today);
}


window.addEventListener('scroll', () => {
  const hero = document.querySelector('.hero');
  if (hero) {
    const scrollY = window.scrollY;
    const heroContent = hero.querySelector('.hero-content');
    if (scrollY < hero.offsetHeight && heroContent) {
      heroContent.style.transform = `translateY(${scrollY * 0.3}px)`;
      heroContent.style.opacity = 1 - (scrollY / hero.offsetHeight) * 0.5;
    }
  }
});

const destinationCards = document.querySelectorAll('.destination-card');
destinationCards.forEach(card => {
  card.addEventListener('mouseenter', function() {
    this.style.boxShadow = '0 15px 50px rgba(255, 123, 0, 0.2)';
  });
  card.addEventListener('mouseleave', function() {
    this.style.boxShadow = '';
  });
});


function showToast(message, type = 'success') {
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.innerHTML = `
    <i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}"></i>
    <span>${message}</span>
  `;
  
  document.body.appendChild(toast);
  

  toast.style.cssText = `
    position: fixed;
    bottom: 80px;
    right: 20px;
    background: ${type === 'success' ? 'var(--accent, #00b894)' : '#e74c3c'};
    color: white;
    padding: 15px 25px;
    border-radius: 8px;
    display: flex;
    align-items: center;
    gap: 10px;
    box-shadow: 0 5px 20px rgba(0,0,0,0.2);
    z-index: 9999;
    animation: slideInRight 0.3s ease;
    font-size: 0.95rem;
  `;
  
  setTimeout(() => {
    toast.style.animation = 'slideOutRight 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 4000);
}

const toastStyles = document.createElement('style');
toastStyles.textContent = `
  @keyframes slideInRight {
    from { transform: translateX(100px); opacity: 0; }
    to { transform: translateX(0); opacity: 1; }
  }
  @keyframes slideOutRight {
    from { transform: translateX(0); opacity: 1; }
    to { transform: translateX(100px); opacity: 0; }
  }
`;
document.head.appendChild(toastStyles);

console.log('🇮🇳 Bharat Darshan Travel Website Loaded Successfully!');
console.log('✈️ Ready to explore Incredible India!');

