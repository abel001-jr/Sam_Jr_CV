// assets/js/main.js

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functionality
    initNavigation();
    initIntroAnimation();
    initScrollCards();
    initGalleryHover();
    initTestimonialCarousel();
    initScrollAnimations();
    initSmoothScrolling();
});

// Navigation functionality
function initNavigation() {
    const hamburger = document.querySelector('.nav-hamburger');
    const navLinks = document.querySelector('.nav-links');
    const navDropdowns = document.querySelectorAll('.nav-dropdown');
    
    if (hamburger && navLinks) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navLinks.classList.toggle('active');
        });
    }
    
    // Handle dropdowns on touch devices
    if ('ontouchstart' in window) {
        navDropdowns.forEach(dropdown => {
            dropdown.addEventListener('click', function(e) {
                if (window.innerWidth <= 768) {
                    e.preventDefault();
                    this.classList.toggle('active');
                }
            });
        });
    }
}

// Intro section animations
function initIntroAnimation() {
    const introSection = document.querySelector('.intro-3');
    if (!introSection) return;
    
    // Animate elements with delay
    const elements = introSection.querySelectorAll('h1, .subheading, p, .btn');
    elements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            el.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        }, 300 + (index * 200));
    });
}

// Horizontal scroll functionality for stats in the about 6 section
function initStatsScroll() {
  const statsContainer = document.querySelector('.stats');
  
  if (statsContainer) {
    let isDown = false;
    let startX;
    let scrollLeft;
    
    // Mouse events
    statsContainer.addEventListener('mousedown', (e) => {
      isDown = true;
      startX = e.pageX - statsContainer.offsetLeft;
      scrollLeft = statsContainer.scrollLeft;
      statsContainer.style.cursor = 'grabbing';
      statsContainer.style.scrollBehavior = 'auto';
    });
    
    statsContainer.addEventListener('mouseleave', () => {
      isDown = false;
      statsContainer.style.cursor = 'grab';
    });
    
    statsContainer.addEventListener('mouseup', () => {
      isDown = false;
      statsContainer.style.cursor = 'grab';
      statsContainer.style.scrollBehavior = 'smooth';
    });
    
    statsContainer.addEventListener('mousemove', (e) => {
      if (!isDown) return;
      e.preventDefault();
      const x = e.pageX - statsContainer.offsetLeft;
      const walk = (x - startX) * 2;
      statsContainer.scrollLeft = scrollLeft - walk;
    });
    
    // Touch events for mobile
    statsContainer.addEventListener('touchstart', (e) => {
      startX = e.touches[0].pageX - statsContainer.offsetLeft;
      scrollLeft = statsContainer.scrollLeft;
    }, { passive: true });
    
    statsContainer.addEventListener('touchmove', (e) => {
      if (e.touches.length !== 1) return;
      const x = e.touches[0].pageX - statsContainer.offsetLeft;
      const walk = (x - startX) * 2;
      statsContainer.scrollLeft = scrollLeft - walk;
    }, { passive: true });
    
    // Hide scroll indicator after interaction
    const scrollIndicator = document.querySelector('.stats-scroll-indicator');
    if (scrollIndicator) {
      statsContainer.addEventListener('scroll', () => {
        if (statsContainer.scrollLeft > 20) {
          scrollIndicator.style.opacity = '0';
          scrollIndicator.style.transition = 'opacity 0.5s ease';
        }
      });
      
      // Auto-hide after 5 seconds
      setTimeout(() => {
        scrollIndicator.style.opacity = '0';
        scrollIndicator.style.transition = 'opacity 1s ease';
      }, 5000);
    }
  }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
  initStatsScroll();
});

// Scroll cards functionality
function initScrollCards() {
    const scrollContainer = document.querySelector('.scroll-container');
    if (!scrollContainer) return;
    
    let isDown = false;
    let startX;
    let scrollLeft;
    
    scrollContainer.addEventListener('mousedown', (e) => {
        isDown = true;
        startX = e.pageX - scrollContainer.offsetLeft;
        scrollLeft = scrollContainer.scrollLeft;
        scrollContainer.style.cursor = 'grabbing';
        scrollContainer.style.scrollBehavior = 'auto';
    });
    
    scrollContainer.addEventListener('mouseleave', () => {
        isDown = false;
        scrollContainer.style.cursor = 'grab';
    });
    
    scrollContainer.addEventListener('mouseup', () => {
        isDown = false;
        scrollContainer.style.cursor = 'grab';
        scrollContainer.style.scrollBehavior = 'smooth';
    });
    
    scrollContainer.addEventListener('mousemove', (e) => {
        if (!isDown) return;
        e.preventDefault();
        const x = e.pageX - scrollContainer.offsetLeft;
        const walk = (x - startX) * 2;
        scrollContainer.scrollLeft = scrollLeft - walk;
    });
    
    // Touch events for mobile
    scrollContainer.addEventListener('touchstart', (e) => {
        startX = e.touches[0].pageX - scrollContainer.offsetLeft;
        scrollLeft = scrollContainer.scrollLeft;
    }, { passive: true });
    
    scrollContainer.addEventListener('touchmove', (e) => {
        if (e.touches.length !== 1) return;
        const x = e.touches[0].pageX - scrollContainer.offsetLeft;
        const walk = (x - startX) * 2;
        scrollContainer.scrollLeft = scrollLeft - walk;
    }, { passive: true });
}

// Gallery hover effects
function initGalleryHover() {
    const galleryItems = document.querySelectorAll('.hover-item');
    
    galleryItems.forEach(item => {
        const img = item.querySelector('img');
        const content = item.querySelector('.hover-content');
        
        item.addEventListener('mouseenter', () => {
            if (img) img.style.transform = 'scale(1.05)';
            if (content) content.style.transform = 'translateY(0)';
        });
        
        item.addEventListener('mouseleave', () => {
            if (img) img.style.transform = 'scale(1)';
            if (content) content.style.transform = 'translateY(100%)';
        });
        
        // Touch devices
        item.addEventListener('touchstart', () => {
            if (img) img.style.transform = 'scale(1.05)';
            if (content) content.style.transform = 'translateY(0)';
            
            // Hide other items' content
            galleryItems.forEach(otherItem => {
                if (otherItem !== item) {
                    const otherContent = otherItem.querySelector('.hover-content');
                    if (otherContent) otherContent.style.transform = 'translateY(100%)';
                }
            });
        }, { passive: true });
    });
}

// Testimonial carousel
function initTestimonialCarousel() {
    const carousel = document.querySelector('.testimonial-carousel-1');
    if (!carousel) return;
    
    const container = carousel.querySelector('.carousel-container');
    const cards = carousel.querySelectorAll('.testimonial-card');
    const prevBtn = carousel.querySelector('.carousel-prev');
    const nextBtn = carousel.querySelector('.carousel-next');
    
    let currentIndex = 0;
    const cardWidth = cards[0] ? cards[0].offsetWidth + parseInt(getComputedStyle(cards[0]).marginRight) : 0;
    
    function updateCarousel() {
        container.scrollTo({
            left: currentIndex * cardWidth,
            behavior: 'smooth'
        });
        
        // Update active state
        cards.forEach((card, index) => {
            card.classList.toggle('active', index === currentIndex);
        });
    }
    
    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            currentIndex = (currentIndex > 0) ? currentIndex - 1 : cards.length - 1;
            updateCarousel();
        });
    }
    
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            currentIndex = (currentIndex < cards.length - 1) ? currentIndex + 1 : 0;
            updateCarousel();
        });
    }
    
    // Auto-rotate carousel
    let carouselInterval = setInterval(() => {
        currentIndex = (currentIndex < cards.length - 1) ? currentIndex + 1 : 0;
        updateCarousel();
    }, 5000);
    
    // Pause on hover
    carousel.addEventListener('mouseenter', () => {
        clearInterval(carouselInterval);
    });
    
    carousel.addEventListener('mouseleave', () => {
        carouselInterval = setInterval(() => {
            currentIndex = (currentIndex < cards.length - 1) ? currentIndex + 1 : 0;
            updateCarousel();
        }, 5000);
    });
    
    // Handle window resize
    window.addEventListener('resize', () => {
        const newCardWidth = cards[0] ? cards[0].offsetWidth + parseInt(getComputedStyle(cards[0]).marginRight) : 0;
        if (newCardWidth !== cardWidth) {
            updateCarousel();
        }
    });
}

// Scroll animations for elements
function initScrollAnimations() {
    const animatedElements = document.querySelectorAll('.fade-in, .slide-in-left, .slide-in-right, .bounce-in, .flip-in, .zoom-in, .fade-in-up, .rotate-in');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animationPlayState = 'running';
                entry.target.classList.add('animated');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });
    
    animatedElements.forEach(el => {
        el.style.animationPlayState = 'paused';
        observer.observe(el);
    });
}

// Smooth scrolling for navigation links
function initSmoothScrolling() {
    const navLinks = document.querySelectorAll('a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                // Close mobile menu if open
                const hamburger = document.querySelector('.nav-hamburger');
                const navLinksContainer = document.querySelector('.nav-links');
                
                if (hamburger && navLinksContainer && hamburger.classList.contains('active')) {
                    hamburger.classList.remove('active');
                    navLinksContainer.classList.remove('active');
                }
                
                // Scroll to target
                const headerHeight = document.querySelector('header') ? document.querySelector('header').offsetHeight : 0;
                const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Handle CV download with animation
function initDownloadButton() {
    const downloadBtn = document.querySelector('.download-btn');
    if (downloadBtn) {
        downloadBtn.addEventListener('click', function(e) {
            // Add download animation
            this.classList.add('downloading');
            setTimeout(() => {
                this.classList.remove('downloading');
            }, 2000);
        });
    }
}

// Handle responsive behavior
function handleResponsive() {
    // Check if mobile menu should be active
    const navLinks = document.querySelector('.nav-links');
    const hamburger = document.querySelector('.nav-hamburger');
    
    if (window.innerWidth > 768 && navLinks && navLinks.classList.contains('active')) {
        navLinks.classList.remove('active');
        hamburger.classList.remove('active');
    }
}

// Add event listeners for responsive behavior
window.addEventListener('resize', handleResponsive);

// Initialize download button
initDownloadButton();

// Export functions for potential module use
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        initNavigation,
        initIntroAnimation,
        initScrollCards,
        initGalleryHover,
        initTestimonialCarousel,
        initScrollAnimations,
        initSmoothScrolling
    };
}

// Add this to your existing main.js file

function initTestimonialsProjects() {
  const testimonialsContainer = document.querySelector('.testimonials-scroll-container');
  const scrollIndicator = document.querySelector('.scroll-indicator');
  
  if (testimonialsContainer && scrollIndicator) {
    // Hide scroll indicator when user starts scrolling
    testimonialsContainer.addEventListener('scroll', function() {
      if (this.scrollTop > 20) {
        scrollIndicator.style.opacity = '0';
      } else {
        scrollIndicator.style.opacity = '0.8';
      }
    });
    
    // Auto-hide indicator after 5 seconds
    setTimeout(() => {
      scrollIndicator.style.opacity = '0';
      scrollIndicator.style.transition = 'opacity 1s ease';
    }, 5000);
  }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
  initTestimonialsProjects();
});


//contact
// Add this to your main.js file
function initContactForm() {
  const contactForm = document.getElementById('contactForm');
  
  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      // Simple validation
      let isValid = true;
      const inputs = this.querySelectorAll('input, textarea');
      
      inputs.forEach(input => {
        const formGroup = input.closest('.form-group');
        
        if (!input.value.trim()) {
          formGroup.classList.add('error');
          isValid = false;
        } else {
          formGroup.classList.remove('error');
        }
      });
      
      if (isValid) {
        // Simulate form submission
        const submitBtn = this.querySelector('.submit-btn');
        const originalText = submitBtn.innerHTML;
        
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
        submitBtn.disabled = true;
        
        // Simulate API call
        setTimeout(() => {
          // Show success message
          const successMessage = document.createElement('div');
          successMessage.className = 'form-success';
          successMessage.innerHTML = '<i class="fas fa-check-circle"></i> Thank you! Your message has been sent successfully.';
          successMessage.style.display = 'block';
          
          contactForm.appendChild(successMessage);
          submitBtn.innerHTML = originalText;
          submitBtn.disabled = false;
          
          // Reset form
          contactForm.reset();
          
          // Remove success message after 5 seconds
          setTimeout(() => {
            successMessage.remove();
          }, 5000);
        }, 2000);
      }
    });
    
    // Remove error state on input
    const inputs = contactForm.querySelectorAll('input, textarea');
    inputs.forEach(input => {
      input.addEventListener('input', function() {
        this.closest('.form-group').classList.remove('error');
      });
    });
  }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
  initContactForm();
});


//footer

// Add this to your main.js file
function initFooter() {
  // Back to top functionality
  const backToTopBtn = document.querySelector('.back-to-top a');
  
  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', function(e) {
      e.preventDefault();
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
    
    // Show/hide back to top button based on scroll position
    window.addEventListener('scroll', function() {
      if (window.pageYOffset > 300) {
        backToTopBtn.style.opacity = '1';
        backToTopBtn.style.visibility = 'visible';
      } else {
        backToTopBtn.style.opacity = '0';
        backToTopBtn.style.visibility = 'hidden';
      }
    });
    
    // Initialize hidden
    backToTopBtn.style.opacity = '0';
    backToTopBtn.style.visibility = 'hidden';
    backToTopBtn.style.transition = 'opacity 0.3s ease, visibility 0.3s ease';
  }
  
  // Newsletter form validation
  const newsletterForm = document.querySelector('.newsletter-form');
  
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', function(e) {
      e.preventDefault();
      const emailInput = this.querySelector('input[type="email"]');
      
      if (emailInput.value && isValidEmail(emailInput.value)) {
        // Simulate subscription
        const originalText = this.querySelector('button').textContent;
        this.querySelector('button').textContent = 'Subscribing...';
        
        setTimeout(() => {
          this.querySelector('button').textContent = 'Subscribed!';
          emailInput.value = '';
          
          setTimeout(() => {
            this.querySelector('button').textContent = originalText;
          }, 2000);
        }, 1000);
      }
    });
  }
}

function isValidEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
  initFooter();
});

