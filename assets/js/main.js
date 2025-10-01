// assets/js/main.js

/**
 * MAIN INITIALIZATION
 * Initializes all functionality when the DOM is fully loaded
 */
document.addEventListener('DOMContentLoaded', function() {
    console.log('Initializing application...');
    
    // Initialize all functionality
    initNavigation();              // Navigation menu functionality
    initTemplateSystem();          // Template loading system
    initIntroAnimation();          // Intro section animations
    initScrollCards();             // Scrollable card components
    initGalleryHover();            // Portfolio gallery hover effects
    initTestimonialCarousel();     // Testimonial carousel/slider
    initScrollAnimations();        // Scroll-triggered animations
    initSmoothScrolling();         // Smooth scrolling for anchor links
    initScrollIndicator();         // Scroll indicator in hero section
    initPortfolioHover();          // Portfolio item hover effects
    initExperienceScroll();        // Experience section horizontal scroll
    initContactForm();             // Contact form handling
});

/**
 * CONFIGURATION CONSTANTS
 * Path configuration for assets and templates
 */
const CONFIG = {
    cssBasePath: 'assets/css/templates/',
    templatePath: 'sections/'
};

// Track loaded CSS files to avoid duplicates
const loadedCSS = new Set();

/**
 * TEMPLATE SYSTEM INITIALIZATION
 * Sets up the template loading and navigation system
 */
function initTemplateSystem() {
    console.log('Initializing template system...');
    
    // Load initial template based on URL hash or default to intro
    const initialHash = window.location.hash.substring(1);
    if (initialHash) {
        const template = getTemplateFromSection(initialHash);
        loadTemplate(template, `#${initialHash}`);
    } else {
        // Load intro template by default
        loadTemplate('intro', '#home');
    }
    
    // Handle browser back/forward button navigation
    window.addEventListener('popstate', handlePopState);
}

/**
 * GET TEMPLATE FROM SECTION
 * Maps section IDs to their corresponding template files
 * @param {string} sectionId - The section ID from href
 * @returns {string} - The corresponding template name
 */
function getTemplateFromSection(sectionId) {
    const templateMap = {
        'home': 'intro',
        'about': 'dh_cv',
        'portfolio': 'dh_cv', 
        'experience': 'dh_cv',
        'testimonial': 'testimonial',
        'active-project': 'active_project',
        'contact': 'contact'
    };
    
    return templateMap[sectionId] || 'intro';
}

/**
 * HANDLE POP STATE EVENT
 * Manages browser history navigation (back/forward buttons)
 * @param {Event} event - The popstate event
 */
function handlePopState(event) {
    const hash = window.location.hash.substring(1);
    if (hash) {
        const template = getTemplateFromSection(hash);
        loadTemplate(template, `#${hash}`);
    }
}

/**
 * LOAD SECTION CSS
 * Dynamically loads CSS files for specific sections
 * @param {string} sectionName - The name of the section/template
 */
function loadSectionCSS(sectionName) {
    const cssFile = `${sectionName}.css`;
    
    // Avoid loading the same CSS multiple times
    if (!loadedCSS.has(cssFile)) {
        const link = document.createElement('link');
        link.rel = 'stylesheet';
        link.href = `${CONFIG.cssBasePath}${cssFile}`;
        link.onload = () => console.log(`Loaded CSS: ${cssFile}`);
        link.onerror = () => console.error(`Failed to load CSS: ${cssFile}`);
        
        document.head.appendChild(link);
        loadedCSS.add(cssFile);
    }
}

/**
 * LOAD TEMPLATE
 * Fetches and loads HTML templates dynamically
 * @param {string} templateName - Name of the template to load
 * @param {string} targetSection - Specific section to target (optional)
 * @returns {Promise<boolean>} - Success status
 */
async function loadTemplate(templateName, targetSection = null) {
    try {
        console.log(`Loading template: ${templateName}, target: ${targetSection}`);
        
        // Load CSS for this template
        loadSectionCSS(templateName);
        
        // Check if we're running locally (file:// protocol)
        if (window.location.protocol === 'file:') {
            console.warn('Running on file:// protocol - template loading may fail due to CORS. Static content will be used.');
            return false;
        }
        
        // Fetch HTML template
        const response = await fetch(`${CONFIG.templatePath}${templateName}.html`);
        if (!response.ok) throw new Error(`Template not found: ${templateName}`);
        
        const html = await response.text();
        
        // Extract specific section if requested
        let content = html;
        if (targetSection && targetSection.startsWith('#')) {
            const tempDiv = document.createElement('div');
            tempDiv.innerHTML = html;
            const sectionElement = tempDiv.querySelector(targetSection);
            content = sectionElement ? sectionElement.outerHTML : html;
        }
        
        // Update main content area
        const mainContent = document.getElementById('main-content');
        if (!mainContent) {
            throw new Error('Main content container not found');
        }
        
        // Clear existing content only if we have new content to replace it
        mainContent.innerHTML = '';
        
        // Add new content
        const contentContainer = document.createElement('div');
        contentContainer.innerHTML = content;
        contentContainer.setAttribute('data-template', templateName);
        mainContent.appendChild(contentContainer);
        
        // Initialize section-specific functionality
        initSectionScripts(templateName);
        
        // Update URL without page reload
        if (targetSection) {
            history.pushState(null, null, targetSection);
        }
        
        // Scroll to section if specified
        if (targetSection && targetSection.startsWith('#')) {
            setTimeout(() => {
                scrollToSection(targetSection.substring(1));
            }, 100);
        }
        
        console.log(`Successfully loaded template: ${templateName}`);
        return true;
        
    } catch (error) {
        console.error('Error loading template:', error);
        console.log('Using static fallback content instead');
        return false;
    }
}

/**
 * INITIALIZE SECTION-SPECIFIC SCRIPTS
 * Initializes JavaScript functionality for specific sections
 * @param {string} sectionName - Name of the section to initialize
 */
function initSectionScripts(sectionName) {
    console.log(`Initializing scripts for: ${sectionName}`);
    
    switch(sectionName) {
        case 'contact':
            initContactForm();
            break;
        case 'testimonial':
            initTestimonialCarousel();
            break;
        case 'dh_cv':
            initCvInteractions();
            break;
        // Add more sections as needed
    }
}

/**
 * SCROLL TO SECTION
 * Smoothly scrolls to a specific section on the page
 * @param {string} sectionId - ID of the section to scroll to
 */
function scrollToSection(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
        const headerHeight = document.querySelector('.Nav-3')?.offsetHeight || 0;
        const offsetTop = element.offsetTop - headerHeight - 20;
        
        window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
        });
    }
}

/**
 * ENHANCED NAVIGATION FUNCTIONALITY
 * Handles navigation menu, dropdowns, and template loading
 */
function initNavigation() {
    const nav = document.querySelector('.Nav-3');
    if (!nav) return;

    const hamburger = nav.querySelector('.nav-hamburger');
    const navLinks = nav.querySelector('.nav-links');
    const dropdowns = Array.from(nav.querySelectorAll('.nav-dropdown'));
    const nested = Array.from(nav.querySelectorAll('.nav-nested-dropdown'));

    // ensure aria-controls/id consistency
    if (navLinks && !navLinks.id) navLinks.id = 'nav-links';

    if (hamburger && navLinks) {
        hamburger.addEventListener('click', function () {
            const isOpen = hamburger.classList.toggle('active');
            navLinks.classList.toggle('active');
            hamburger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
        });

        // Keyboard: toggle nav via Enter/Space on hamburger
        hamburger.addEventListener('keydown', function (e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                hamburger.click();
            }
        });
    }

    // Dropdown click handlers (mobile) and keyboard interactions (desktop & mobile)
    dropdowns.forEach(drop => {
        const btn = drop.querySelector('.nav-dropbtn');
        const menu = drop.querySelector('.nav-dropdown-content');
        if (!btn || !menu) return;

        // Ensure menu has an id for aria-controls
        if (!menu.id) menu.id = `${btn.dataset.template || 'menu'}-menu`;

        btn.addEventListener('click', function (e) {
            if (window.innerWidth <= 768) {
                e.preventDefault();
                const isOpen = drop.classList.toggle('open');
                btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
            }
        });

        // Keyboard support for dropdown button
        btn.addEventListener('keydown', function (e) {
            switch (e.key) {
                case 'Enter':
                case ' ':
                    e.preventDefault();
                    // toggle
                    btn.click();
                    // focus first item if opening
                    if (drop.classList.contains('open') || menu.style.display === 'block') {
                        const first = menu.querySelector('[role="menuitem"]');
                        first && first.focus();
                    }
                    break;
                case 'ArrowDown':
                    e.preventDefault();
                    // open if closed, then focus first
                    if (!drop.classList.contains('open')) {
                        drop.classList.add('open');
                        btn.setAttribute('aria-expanded', 'true');
                    }
                    const f = menu.querySelector('[role="menuitem"]');
                    f && f.focus();
                    break;
                case 'Escape':
                    e.preventDefault();
                    drop.classList.remove('open');
                    btn.setAttribute('aria-expanded', 'false');
                    btn.focus();
                    break;
            }
        });

        // Make menu items keyboard-navigable with Arrow Up/Down and Escape
        menu.querySelectorAll('[role="menuitem"]').forEach((item, idx, list) => {
            item.setAttribute('tabindex', '-1'); // not in tab order, navigated via arrows
            item.addEventListener('keydown', function (e) {
                if (e.key === 'ArrowDown') {
                    e.preventDefault();
                    const next = list[(idx + 1) % list.length];
                    next && next.focus();
                } else if (e.key === 'ArrowUp') {
                    e.preventDefault();
                    const prev = list[(idx - 1 + list.length) % list.length];
                    prev && prev.focus();
                } else if (e.key === 'Escape') {
                    e.preventDefault();
                    // close parent dropdown and focus its button
                    const parentBtn = drop.querySelector('.nav-dropbtn');
                    drop.classList.remove('open');
                    parentBtn && (parentBtn.setAttribute('aria-expanded', 'false'), parentBtn.focus());
                }
            });
        });
    });

    // Nested dropdown keyboard support
    nested.forEach(n => {
        const btn = n.querySelector('.nav-nested-dropbtn');
        const menu = n.querySelector('.nav-nested-dropdown-content');
        if (!btn || !menu) return;
        if (!menu.id) menu.id = `${btn.dataset.template || 'nested'}-submenu`;

        btn.addEventListener('click', function (e) {
            if (window.innerWidth <= 768) {
                e.preventDefault();
                const isOpen = n.classList.toggle('open');
                btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
            }
        });

        btn.addEventListener('keydown', function (e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                btn.click();
                if (n.classList.contains('open')) {
                    const first = menu.querySelector('[role="menuitem"]');
                    first && first.focus();
                }
            } else if (e.key === 'Escape') {
                n.classList.remove('open');
                btn.setAttribute('aria-expanded', 'false');
                btn.focus();
            }
        });

        menu.querySelectorAll('[role="menuitem"]').forEach((item, idx, list) => {
          item.setAttribute('tabindex', '-1');
          item.addEventListener('keydown', function (e) {
            if (e.key === 'ArrowDown') {
              e.preventDefault();
              const next = list[(idx + 1) % list.length];
              next && next.focus();
            } else if (e.key === 'ArrowUp') {
              e.preventDefault();
              const prev = list[(idx - 1 + list.length) % list.length];
              prev && prev.focus();
            } else if (e.key === 'Escape') {
              n.classList.remove('open');
              btn.setAttribute('aria-expanded', 'false');
              btn.focus();
            }
          });
        });
    });

    // Close nav/menus on Escape globally
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        // close all dropdowns and mobile nav
        dropdowns.forEach(d => {
          const b = d.querySelector('.nav-dropbtn');
          d.classList.remove('open');
          b && b.setAttribute('aria-expanded', 'false');
        });
        nested.forEach(n => {
          const b = n.querySelector('.nav-nested-dropbtn');
          n.classList.remove('open');
          b && b.setAttribute('aria-expanded', 'false');
        });
        if (hamburger && navLinks) {
          navLinks.classList.remove('active');
          hamburger.classList.remove('active');
          hamburger.setAttribute('aria-expanded', 'false');
        }
      }
    });
}

    // Add navigation link click handlers for template loading
    const navLinksAll = nav.querySelectorAll('.nav-link, .nav-dropdown-content a, .nav-nested-dropdown-content a');
    navLinksAll.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const href = this.getAttribute('href');
            const template = this.getAttribute('data-template');
            
            if (href && href.startsWith('#')) {
                const sectionId = href.substring(1);
                const templateName = template || getTemplateFromSection(sectionId);
                loadTemplate(templateName, href);
            }
        });
    });

    // Close nav/menus on Escape globally
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        // close all dropdowns and mobile nav
        dropdowns.forEach(d => {
          const b = d.querySelector('.nav-dropbtn');
          d.classList.remove('open');
          b && b.setAttribute('aria-expanded', 'false');
        });
        nested.forEach(n => {
          const b = n.querySelector('.nav-nested-dropbtn');
          n.classList.remove('open');
          b && b.setAttribute('aria-expanded', 'false');
        });
        if (hamburger && navLinks) {
          navLinks.classList.remove('active');
          hamburger.classList.remove('active');
          hamburger.setAttribute('aria-expanded', 'false');
        }
      }
    });
}

// REMAINING FUNCTIONS (keep your existing implementations)
// initScrollIndicator, initPortfolioHover, initExperienceScroll, 
// initTestimonialCarousel, initSmoothScrolling, initContactForm,
// and placeholder functions remain unchanged from your original code

/**
 * INIT CV INTERACTIONS
 * Initialize Digital CV specific interactions
 * (To be implemented based on your DH CV functionality)
 */
function initCvInteractions() {
    console.log('Initializing CV interactions...');
    // Add your DH CV specific JavaScript here
}

// Export functions for potential module usage (optional)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        initNavigation,
        loadTemplate,
        initTemplateSystem,
        scrollToSection
    };
}