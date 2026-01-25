// 'use strict' - Strict mode is automatically applied in ES6 modules, but for regular scripts it's optional

// ==========================================
// Element Toggle Function
// ==========================================
const elementToggleFunc = function (elem) { 
  elem.classList.toggle("active"); 
}

// ==========================================
// Loading Screen
// ==========================================
window.addEventListener('load', function() {
  const loadingScreen = document.getElementById('loadingScreen');
  setTimeout(function() {
    loadingScreen.classList.add('hidden');
    document.body.style.overflow = 'auto';
  }, 1500);
});

// ==========================================
// Sidebar Variables
// ==========================================
const sidebar = document.querySelector("[data-sidebar]");
const sidebarBtn = document.querySelector("[data-sidebar-btn]");

// Sidebar Toggle Functionality (if needed for mobile)
if (sidebarBtn && sidebar) {
  sidebarBtn.addEventListener("click", function () { 
    elementToggleFunc(sidebar); 
  });
}

// ==========================================
// Testimonials Variables
// ==========================================
const testimonialsItem = document.querySelectorAll("[data-testimonials-item]");
const modalContainer = document.querySelector("[data-modal-container]");
const modalCloseBtn = document.querySelector("[data-modal-close-btn]");
const overlay = document.querySelector("[data-overlay]");

// Modal Variables
const modalImg = document.querySelector("[data-modal-img]");
const modalTitle = document.querySelector("[data-modal-title]");
const modalText = document.querySelector("[data-modal-text]");

// Modal Toggle Function
const testimonialsModalFunc = function () {
  if (modalContainer && overlay) {
    modalContainer.classList.toggle("active");
    overlay.classList.toggle("active");
  }
}

// Add Click Event to All Modal Items
for (let i = 0; i < testimonialsItem.length; i++) {
  testimonialsItem[i].addEventListener("click", function () {
    const avatar = this.querySelector("[data-testimonials-avatar]");
    const title = this.querySelector("[data-testimonials-title]");
    const text = this.querySelector("[data-testimonials-text]");
    
    if (modalImg && avatar) {
      modalImg.src = avatar.src;
      modalImg.alt = avatar.alt;
    }
    if (modalTitle && title) {
      modalTitle.innerHTML = title.innerHTML;
    }
    if (modalText && text) {
      modalText.innerHTML = text.innerHTML;
    }
    
    testimonialsModalFunc();
  });
}

// Add Click Event to Modal Close Button
if (modalCloseBtn) {
  modalCloseBtn.addEventListener("click", testimonialsModalFunc);
}

if (overlay) {
  overlay.addEventListener("click", testimonialsModalFunc);
}

// ==========================================
// Filter Variables
// ==========================================
const filterBtn = document.querySelectorAll("[data-filter-btn]");
const filterItems = document.querySelectorAll("[data-filter-item]");

// Filter Function
const filterFunc = function (selectedValue) {
  for (let i = 0; i < filterItems.length; i++) {
    const category = filterItems[i].dataset.category;
    
    if (selectedValue === "all") {
      filterItems[i].classList.add("active");
      filterItems[i].style.display = "block";
    } else if (selectedValue === category) {
      filterItems[i].classList.add("active");
      filterItems[i].style.display = "block";
    } else {
      filterItems[i].classList.remove("active");
      filterItems[i].style.display = "none";
    }
  }
}

// Add Event to All Filter Button Items
let lastClickedBtn = filterBtn[0];

for (let i = 0; i < filterBtn.length; i++) {
  filterBtn[i].addEventListener("click", function () {
    let selectedValue = this.innerText.toLowerCase();
    
    // Update select value display if exists
    const selectValue = document.querySelector("[data-selecct-value]");
    if (selectValue) {
      selectValue.innerText = this.innerText;
    }
    
    filterFunc(selectedValue);
    
    // Update active button state
    if (lastClickedBtn) {
      lastClickedBtn.classList.remove("active");
    }
    this.classList.add("active");
    lastClickedBtn = this;
  });
}

// ==========================================
// Contact Form Variables
// ==========================================
const form = document.querySelector("[data-form]");
const formInputs = document.querySelectorAll("[data-form-input]");
const formBtn = document.querySelector("[data-form-btn]");

// Add Event to All Form Input Fields
for (let i = 0; i < formInputs.length; i++) {
  formInputs[i].addEventListener("input", function () {
    // Check Form Validation
    if (form && form.checkValidity()) {
      formBtn.removeAttribute("disabled");
    } else {
      formBtn.setAttribute("disabled", "");
    }
  });
}

// Form Submit Handler
if (form) {
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    
    // Get form data
    const formData = new FormData(form);
    const name = form.querySelector('#name')?.value || 'Anonymous';
    const email = form.querySelector('#email')?.value || '';
    const subject = form.querySelector('#subject')?.value || '';
    const message = form.querySelector('#message')?.value || '';
    
    // Create mailto link
    const recipient = 'soputhearith.than@gmail.com';
    const mailtoLink = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent('Name: ' + name + '\n\nEmail: ' + email + '\n\nMessage:\n' + message)}`;
    
    // Open email client
    window.location.href = mailtoLink;
    
    // Show success message
    alert('Thank you for your message! Your email client should open with the pre-filled message. I will get back to you soon.');
    
    // Reset form
    form.reset();
    formBtn.setAttribute("disabled", "");
  });
}

// ==========================================
// Page Navigation Variables
// ==========================================
const navigationLinks = document.querySelectorAll("[data-nav-link]");
const pages = document.querySelectorAll("[data-page]");

// Add Event to All Nav Links
for (let i = 0; i < navigationLinks.length; i++) {
  navigationLinks[i].addEventListener("click", function (e) {
    e.preventDefault();
    const targetPage = this.dataset.page;
    
    for (let j = 0; j < pages.length; j++) {
      if (pages[j].dataset.page === targetPage) {
        pages[j].classList.add("active");
        navigationLinks[i].classList.add("active");
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        pages[j].classList.remove("active");
        navigationLinks.forEach(link => link.classList.remove("active"));
      }
    }
    
    // Update URL without hash
    history.pushState(null, '', targetPage === 'about' ? '/' : '/' + targetPage);
  });
}

// Handle browser back/forward buttons
window.addEventListener('popstate', function() {
  const path = window.location.pathname;
  const pageName = path === '/' ? 'about' : path.replace('/', '');
  
  for (let j = 0; j < pages.length; j++) {
    if (pages[j].dataset.page === pageName) {
      pages[j].classList.add("active");
    } else {
      pages[j].classList.remove("active");
    }
  }
  
  for (let i = 0; i < navigationLinks.length; i++) {
    if (navigationLinks[i].dataset.page === pageName) {
      navigationLinks[i].classList.add("active");
    } else {
      navigationLinks[i].classList.remove("active");
    }
  }
});

// ==========================================
// Scroll Animations
// ==========================================
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, observerOptions);

// Observe cards and other elements for scroll animations
document.querySelectorAll('.card, .project-card, .timeline-item, .award-card, .testimonials-card').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(20px)';
  el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  observer.observe(el);
});

// ==========================================
// Smooth Scroll for Anchor Links
// ==========================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const targetId = this.getAttribute('href');
    if (targetId !== '#') {
      e.preventDefault();
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        targetElement.scrollIntoView({
          behavior: 'smooth'
        });
      }
    }
  });
});

// ==========================================
// Active Navigation Link on Scroll
// ==========================================
const sections = document.querySelectorAll('section[id]');

function highlightNavLink() {
  const scrollY = window.pageYOffset;
  
  sections.forEach(section => {
    const sectionHeight = section.offsetHeight;
    const sectionTop = section.offsetTop - 100;
    const sectionId = section.getAttribute('id');
    
    if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
      navigationLinks.forEach(link => {
        link.classList.remove('active');
        if (link.dataset.page === sectionId) {
          link.classList.add('active');
        }
      });
    }
  });
}

window.addEventListener('scroll', highlightNavLink);

// ==========================================
// Counter Animation for Stats (if added later)
// ==========================================
function animateCounters() {
  const counters = document.querySelectorAll('.counter');
  
  counters.forEach(counter => {
    const target = parseInt(counter.dataset.target);
    const duration = 2000;
    const increment = target / (duration / 16);
    let current = 0;
    
    const updateCounter = () => {
      current += increment;
      if (current < target) {
        counter.innerText = Math.ceil(current);
        requestAnimationFrame(updateCounter);
      } else {
        counter.innerText = target;
      }
    };
    
    updateCounter();
  });
}

// ==========================================
// Tooltip Initialization
// ==========================================
const tooltipElements = document.querySelectorAll('[data-tooltip]');

tooltipElements.forEach(elem => {
  elem.addEventListener('mouseenter', function() {
    const tooltipText = this.dataset.tooltip;
    const tooltip = document.createElement('div');
    tooltip.classList.add('tooltip');
    tooltip.innerText = tooltipText;
    document.body.appendChild(tooltip);
    
    const rect = this.getBoundingClientRect();
    tooltip.style.left = rect.left + (rect.width / 2) - (tooltip.offsetWidth / 2) + 'px';
    tooltip.style.top = rect.top - tooltip.offsetHeight - 10 + 'px';
    
    this.addEventListener('mouseleave', function() {
      tooltip.remove();
    });
  });
});

// ==========================================
// Console Welcome Message
// ==========================================
console.log('%c Welcome to Soputhearith Than\'s Portfolio! ', 'background: linear-gradient(135deg, #ec4899, #db2777); color: white; padding: 10px; font-size: 16px; border-radius: 5px;');
console.log('%c Feel free to explore and connect! ', 'color: #ec4899; font-size: 12px;');

// ==========================================
// Utility Functions
// ==========================================

// Debounce function for scroll events
function debounce(func, wait = 10, immediate = true) {
  let timeout;
  return function() {
    const context = this, args = arguments;
    const later = function() {
      timeout = null;
      if (!immediate) func.apply(context, args);
    };
    const callNow = immediate && !timeout;
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
    if (callNow) func.apply(context, args);
  };
}

// Throttle function for scroll events
function throttle(func, limit) {
  let inThrottle;
  return function() {
    const args = arguments;
    const context = this;
    if (!inThrottle) {
      func.apply(context, args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
}

