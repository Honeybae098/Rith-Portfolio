/**
 * ===========================================
 * SOPUTHEARITH THAN PORTFOLIO
 * Dark Hacker / Terminal Meets Luxury
 * ===========================================
 */

document.addEventListener('DOMContentLoaded', () => {
  // Initialize all modules
  initLoadingScreen();
  initCustomCursor();
  initParticles();
  initNavigation();
  initMobileMenu();
  initTypewriter();
  initScrollAnimations();
  initProjectFilter();
  initContactForm();
  initBackToTop();
  console.log('%c Welcome to Soputhearith Than\'s Portfolio! ', 'background: linear-gradient(135deg, #c678dd, #9b4dca); color: white; padding: 10px; font-size: 14px; border-radius: 5px;');
});

/**
 * Loading Screen
 */
function initLoadingScreen() {
  const loadingScreen = document.getElementById('loadingScreen');
  
  window.addEventListener('load', () => {
    setTimeout(() => {
      loadingScreen.classList.add('hidden');
      document.body.style.overflow = 'auto';
      
      // Trigger hero animations after loading
      document.querySelector('.hero-text-wrapper').style.animationPlayState = 'running';
      document.querySelector('.hero-avatar-wrapper').style.animationPlayState = 'running';
    }, 1500);
  });
}

/**
 * Custom Cursor
 */
function initCustomCursor() {
  const cursor = document.querySelector('.cursor');
  const cursorDot = document.querySelector('.cursor-dot');
  
  if (!cursor || !cursorDot) return;
  
  let mouseX = 0;
  let mouseY = 0;
  let cursorX = 0;
  let cursorY = 0;
  let dotX = 0;
  let dotY = 0;
  
  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });
  
  // Add cursor visible class on mouse move
  document.addEventListener('mouseenter', () => {
    document.body.classList.add('cursor-visible');
  });
  
  document.addEventListener('mouseleave', () => {
    document.body.classList.remove('cursor-visible');
  });
  
  // Smooth cursor animation
  function animateCursor() {
    // Cursor (outer ring) - with delay
    cursorX += (mouseX - cursorX) * 0.1;
    cursorY += (mouseY - cursorY) * 0.1;
    cursor.style.left = cursorX - 12 + 'px';
    cursor.style.top = cursorY - 12 + 'px';
    
    // Dot (inner) - faster follow
    dotX += (mouseX - dotX) * 0.3;
    dotY += (mouseY - dotY) * 0.3;
    cursorDot.style.left = dotX - 3 + 'px';
    cursorDot.style.top = dotY - 3 + 'px';
    
    requestAnimationFrame(animateCursor);
  }
  
  animateCursor();
  
  // Cursor hover effects on interactive elements
  const interactiveElements = document.querySelectorAll('a, button, input, textarea, .project-card, .volunteer-card, .award-card, .skill-item');
  
  interactiveElements.forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursor.style.transform = 'scale(1.5)';
      cursor.style.borderColor = '#9b4dca';
    });
    
    el.addEventListener('mouseleave', () => {
      cursor.style.transform = 'scale(1)';
      cursor.style.borderColor = '#c678dd';
    });
  });
}

/**
 * Particle System with Mouse Interaction
 */
function initParticles() {
  const canvas = document.getElementById('particles-canvas');
  if (!canvas) return;
  
  const ctx = canvas.getContext('2d');
  let particles = [];
  let mouseX = 0;
  let mouseY = 0;
  let animationId;
  
  // Particle configuration
  const config = {
    particleCount: 80,
    connectionDistance: 120,
    mouseInfluenceRadius: 150,
    particleColor: '198, 120, 221', // Vivid violet RGB
    particleSize: 2,
    lineWidth: 0.5,
    speed: 0.3
  };
  
  // Resize canvas
  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);
  
  // Track mouse position
  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });
  
  // Particle class
  class Particle {
    constructor() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.vx = (Math.random() - 0.5) * config.speed;
      this.vy = (Math.random() - 0.5) * config.speed;
      this.size = Math.random() * config.particleSize + 1;
      this.baseX = this.x;
      this.baseY = this.y;
      this.density = Math.random() * 30 + 1;
    }
    
    update() {
      // Mouse influence
      const dx = mouseX - this.x;
      const dy = mouseY - this.y;
      const distance = Math.sqrt(dx * dx + dy * dy);
      
      if (distance < config.mouseInfluenceRadius) {
        const forceDirectionX = dx / distance;
        const forceDirectionY = dy / distance;
        const force = (config.mouseInfluenceRadius - distance) / config.mouseInfluenceRadius;
        const directionX = forceDirectionX * force * this.density;
        const directionY = forceDirectionY * force * this.density;
        
        this.x -= directionX;
        this.y -= directionY;
      }
      
      // Movement
      this.x += this.vx;
      this.y += this.vy;
      
      // Boundary wrap
      if (this.x < 0) this.x = canvas.width;
      if (this.x > canvas.width) this.x = 0;
      if (this.y < 0) this.y = canvas.height;
      if (this.y > canvas.height) this.y = 0;
    }
    
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${config.particleColor}, ${this.size / config.particleSize * 0.5})`;
      ctx.fill();
    }
  }
  
  // Create particles
  function createParticles() {
    particles = [];
    for (let i = 0; i < config.particleCount; i++) {
      particles.push(new Particle());
    }
  }
  
  // Connect particles with lines
  function connectParticles() {
    for (let a = 0; a < particles.length; a++) {
      for (let b = a + 1; b < particles.length; b++) {
        const dx = particles[a].x - particles[b].x;
        const dy = particles[a].y - particles[b].y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        
        if (distance < config.connectionDistance) {
          const opacity = (1 - distance / config.connectionDistance) * 0.15;
          ctx.beginPath();
          ctx.strokeStyle = `rgba(${config.particleColor}, ${opacity})`;
          ctx.lineWidth = config.lineWidth;
          ctx.moveTo(particles[a].x, particles[a].y);
          ctx.lineTo(particles[b].x, particles[b].y);
          ctx.stroke();
        }
      }
    }
  }
  
  // Animation loop
  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    particles.forEach(particle => {
      particle.update();
      particle.draw();
    });
    
    connectParticles();
    animationId = requestAnimationFrame(animate);
  }
  
  createParticles();
  animate();
  
  // Recreate particles on resize
  window.addEventListener('resize', () => {
    resizeCanvas();
    createParticles();
  });
}

/**
 * Navigation
 */
function initNavigation() {
  const navbar = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('.section, #hero');
  
  // Scroll detection for navbar
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    
    // Highlight active section
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (scrollY >= sectionTop - 200) {
        current = section.getAttribute('id');
      }
    });
    
    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  });
  
  // Smooth scroll for nav links
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = link.getAttribute('href');
      const targetSection = document.querySelector(targetId);
      
      if (targetSection) {
        const offsetTop = targetSection.offsetTop - 80;
        window.scrollTo({
          top: offsetTop,
          behavior: 'smooth'
        });
      }
      
      // Close mobile menu if open
      const navMenu = document.getElementById('navMenu');
      const mobileMenuBtn = document.getElementById('mobileMenuBtn');
      const mobileOverlay = document.getElementById('mobileOverlay');
      
      navMenu.classList.remove('active');
      mobileMenuBtn.classList.remove('active');
      mobileOverlay.classList.remove('active');
      document.body.style.overflow = '';
    });
  });
}

/**
 * Mobile Menu
 */
function initMobileMenu() {
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const navMenu = document.getElementById('navMenu');
  const mobileOverlay = document.getElementById('mobileOverlay');
  
  if (!mobileMenuBtn || !navMenu || !mobileOverlay) return;
  
  function toggleMenu() {
    mobileMenuBtn.classList.toggle('active');
    navMenu.classList.toggle('active');
    mobileOverlay.classList.toggle('active');
    
    if (navMenu.classList.contains('active')) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  }
  
  mobileMenuBtn.addEventListener('click', toggleMenu);
  mobileOverlay.addEventListener('click', toggleMenu);
  
  // Close menu on link click
  const mobileNavLinks = navMenu.querySelectorAll('.nav-link');
  mobileNavLinks.forEach(link => {
    link.addEventListener('click', () => {
      toggleMenu();
    });
  });
}

/**
 * Typewriter Effect
 */
function initTypewriter() {
  const typewriterElement = document.getElementById('typewriter');
  if (!typewriterElement) return;
  
  const phrases = [
    'Software Engineer',
    'UX/UI Designer',
    'Youth Empowerment Advocate',
    'Front-End Developer',
    'Project Coordinator'
  ];
  
  let phraseIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingSpeed = 80;
  
  function type() {
    const currentPhrase = phrases[phraseIndex];
    
    if (isDeleting) {
      typewriterElement.textContent = currentPhrase.substring(0, charIndex - 1);
      charIndex--;
      typingSpeed = 40;
    } else {
      typewriterElement.textContent = currentPhrase.substring(0, charIndex + 1);
      charIndex++;
      typingSpeed = 80;
    }
    
    if (!isDeleting && charIndex === currentPhrase.length) {
      // Pause at end of phrase
      typingSpeed = 2000;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      typingSpeed = 500;
    }
    
    setTimeout(type, typingSpeed);
  }
  
  // Start typing after a delay
  setTimeout(type, 1000);
}

/**
 * Scroll Animations with Intersection Observer
 */
function initScrollAnimations() {
  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
  };
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, observerOptions);
  
  // Elements to animate
  const animatedElements = document.querySelectorAll(
    '.timeline-item, .project-card, .volunteer-card, .award-card, .skill-item, .contact-card'
  );
  
  animatedElements.forEach((el, index) => {
    el.classList.add('animate-on-scroll');
    el.style.transitionDelay = `${index * 0.1}s`;
    observer.observe(el);
  });
  
  // Parallax effect on hero section
  const heroSection = document.querySelector('.hero-section');
  const heroGlows = document.querySelectorAll('.hero-glow');
  
  if (heroSection) {
    window.addEventListener('scroll', () => {
      const scrolled = window.pageYOffset;
      const rate = scrolled * 0.3;
      
      heroGlows.forEach((glow, index) => {
        const direction = index % 2 === 0 ? 1 : -1;
        glow.style.transform = `translateY(${rate * direction}px)`;
      });
    });
  }
}

/**
 * Project Filter
 */
function initProjectFilter() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');
  
  if (!filterBtns.length || !projectCards.length) return;
  
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      
      // Update active button
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      
      // Filter projects
      projectCards.forEach(card => {
        const category = card.dataset.category;
        
        if (filter === 'all' || category === filter) {
          card.style.display = 'block';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, 50);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'translateY(20px)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 300);
        }
      });
    });
  });
}

/**
 * Contact Form
 */
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;
  
  const formInputs = form.querySelectorAll('.form-input');
  const submitBtn = form.querySelector('.submit-btn');
  
  // Real-time validation
  formInputs.forEach(input => {
    input.addEventListener('input', () => {
      validateForm();
    });
  });
  
  function validateForm() {
    let isValid = true;
    
    formInputs.forEach(input => {
      if (input.hasAttribute('required') && !input.value.trim()) {
        isValid = false;
      }
      if (input.type === 'email' && input.value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(input.value)) {
          isValid = false;
        }
      }
    });
    
    if (submitBtn) {
      submitBtn.disabled = !isValid;
    }
    
    return isValid;
  }
  
  // Form submission
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    // Get form data
    const formData = new FormData(form);
    const name = form.querySelector('#name')?.value || 'Anonymous';
    const email = form.querySelector('#email')?.value || '';
    const subject = form.querySelector('#subject')?.value || '';
    const message = form.querySelector('#message')?.value || '';
    
    // Create mailto link
    const recipient = 'soputhearith.than@gmail.com';
    const mailtoLink = `mailto:${recipient}?subject=${encodeURIComponent(subject || 'Portfolio Contact')}&body=${encodeURIComponent('Name: ' + name + '\n\nEmail: ' + email + '\n\nMessage:\n' + message)}`;
    
    // Open email client
    window.location.href = mailtoLink;
    
    // Show success message
    alert('Thank you for your message! Your email client should open with the pre-filled message. I will get back to you soon.');
    
    // Reset form
    form.reset();
    if (submitBtn) {
      submitBtn.disabled = true;
    }
  });
}

/**
 * Back to Top Button
 */
function initBackToTop() {
  const backToTopBtn = document.getElementById('backToTop');
  if (!backToTopBtn) return;
  
  window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
      backToTopBtn.classList.add('visible');
    } else {
      backToTopBtn.classList.remove('visible');
    }
  });
  
  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}

/**
 * Utility: Debounce function
 */
function debounce(func, wait = 10, immediate = true) {
  let timeout;
  return function() {
    const context = this;
    const args = arguments;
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

/**
 * Utility: Throttle function
 */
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

