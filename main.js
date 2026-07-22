/**
 * HathHunar Digital Marketing Agency - Dynamic Features & UI Interactions
 * Location: Prayagraj, Uttar Pradesh, India
 */

document.addEventListener('DOMContentLoaded', () => {
  // Initialize Lucide Icons
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }

  // 1. Mobile Menu Navigation Toggle
  const mobileToggle = document.getElementById('mobile-toggle');
  const navMenu = document.getElementById('nav-menu');
  const menuIcon = document.getElementById('menu-icon');

  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      navMenu.classList.toggle('open');
      const isOpen = navMenu.classList.contains('open');
      
      // Toggle icon between menu and x
      if (isOpen) {
        menuIcon.setAttribute('data-lucide', 'x');
      } else {
        menuIcon.setAttribute('data-lucide', 'menu');
      }
      if (typeof lucide !== 'undefined') {
        lucide.createIcons();
      }
    });

    // Close mobile menu when a nav link is clicked
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('open');
        menuIcon.setAttribute('data-lucide', 'menu');
        if (typeof lucide !== 'undefined') {
          lucide.createIcons();
        }
      });
    });
  }

  // 2. Sticky Glassmorphic Navbar on Scroll
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  // 3. Page entrance animations on page load
  setTimeout(() => {
    const fadeElements = document.querySelectorAll('.fade-in-up');
    fadeElements.forEach(el => el.classList.add('visible'));
  }, 100);

  // 4. Stat Counter Animation
  const statsElements = document.querySelectorAll('.stat-number');
  let statsTriggered = false;

  const countUp = (element) => {
    const target = parseInt(element.getAttribute('data-target'), 10);
    const duration = 2000;
    const stepTime = Math.max(Math.floor(duration / target), 15);
    let current = 0;

    const timer = setInterval(() => {
      current += Math.ceil(target / (duration / stepTime));
      if (current >= target) {
        element.textContent = target + (element.getAttribute('data-target').includes('%') || element.textContent.includes('%') ? '%' : '');
        if (element.getAttribute('data-target') === '280' || element.getAttribute('data-target') === '45' || element.getAttribute('data-target') === '95') {
          element.textContent = '+' + target;
        } else if (element.getAttribute('data-target') === '99') {
          element.textContent = target + '%';
        } else {
          element.textContent = target;
        }
        clearInterval(timer);
      } else {
        if (element.getAttribute('data-target') === '280' || element.getAttribute('data-target') === '45' || element.getAttribute('data-target') === '95') {
          element.textContent = '+' + current;
        } else if (element.getAttribute('data-target') === '99') {
          element.textContent = current + '%';
        } else {
          element.textContent = current;
        }
      }
    }, stepTime);
  };

  const triggerStatsCounting = () => {
    if (!statsTriggered && statsElements.length > 0) {
      statsElements.forEach(stat => countUp(stat));
      statsTriggered = true;
    }
  };

  // Run stats counting on page load if stats exist
  triggerStatsCounting();

  // 6. Portfolio Category Filter
  const filterButtons = document.querySelectorAll('.filter-btn');
  const portfolioItems = document.querySelectorAll('.portfolio-item');

  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      // Toggle active button class
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      portfolioItems.forEach(item => {
        const itemCategory = item.getAttribute('data-category');
        
        // Custom scale and opacity transition
        if (filterValue === 'all' || itemCategory === filterValue) {
          item.style.display = 'block';
          setTimeout(() => {
            item.style.opacity = '1';
            item.style.transform = 'scale(1)';
          }, 50);
        } else {
          item.style.opacity = '0';
          item.style.transform = 'scale(0.85)';
          setTimeout(() => {
            item.style.display = 'none';
          }, 300);
        }
      });
    });
  });

  // 7. Testimonials Slider
  const slides = document.querySelectorAll('.testimonial-card');
  const btnPrev = document.getElementById('slider-prev');
  const btnNext = document.getElementById('slider-next');
  let currentSlide = 0;
  let slideInterval;

  const showSlide = (n) => {
    slides.forEach((slide, idx) => {
      slide.classList.remove('active', 'prev');
      if (idx === n) {
        slide.classList.add('active');
      } else if (idx === (n - 1 + slides.length) % slides.length) {
        slide.classList.add('prev');
      }
    });
    currentSlide = n;
  };

  const nextSlide = () => {
    const nextIdx = (currentSlide + 1) % slides.length;
    showSlide(nextIdx);
  };

  const prevSlide = () => {
    const prevIdx = (currentSlide - 1 + slides.length) % slides.length;
    showSlide(prevIdx);
  };

  const startAutoSlide = () => {
    slideInterval = setInterval(nextSlide, 8000); // Auto change slide every 8s
  };

  const resetAutoSlide = () => {
    clearInterval(slideInterval);
    startAutoSlide();
  };

  if (slides.length > 0) {
    // Start auto slide initially
    startAutoSlide();

    if (btnNext && btnPrev) {
      btnNext.addEventListener('click', () => {
        nextSlide();
        resetAutoSlide();
      });

      btnPrev.addEventListener('click', () => {
        prevSlide();
        resetAutoSlide();
      });
    }
  }

  // 8. Service Card Cursor Spot Light Glow Effect
  const serviceCards = document.querySelectorAll('.service-card');
  serviceCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left; // x position within the element.
      const y = e.clientY - rect.top;  // y position within the element.
      
      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);
    });
  });

  // 9. Contact Form Interactive Action & Mock Validation
  const contactForm = document.getElementById('hathhunar-contact');
  const formSuccess = document.getElementById('form-success');
  const formError = document.getElementById('form-error');
  const formSubmitBtn = document.getElementById('form-submit');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      // Basic client-side check
      const name = document.getElementById('contact-name').value.trim();
      const email = document.getElementById('contact-email').value.trim();
      const service = document.getElementById('contact-service').value;
      const message = document.getElementById('contact-message').value.trim();

      if (!name || !email || !service || !message) {
        formError.style.display = 'block';
        formSuccess.style.display = 'none';
        return;
      }

      // Enter loading state
      formSubmitBtn.disabled = true;
      formSubmitBtn.innerHTML = `Sending Strategy Request... <i class="loader-placeholder"></i>`;
      formError.style.display = 'none';
      formSuccess.style.display = 'none';

      // Mock API call delay
      setTimeout(() => {
        // Log query details for developer diagnostic verification
        console.log('--- HathHunar Marketing Inquiry ---');
        console.log(`Lead Name: ${name}`);
        console.log(`Contact Email: ${email}`);
        console.log(`Selected Interest: ${service}`);
        console.log(`Inquiry Message: ${message}`);
        console.log(`Source Location: Prayagraj Hub Client Interface`);
        console.log('-----------------------------------');

        // Exit loading, show success feedback
        formSubmitBtn.disabled = false;
        formSubmitBtn.innerHTML = `Send Message <i data-lucide="send" style="width: 18px; height: 18px;"></i>`;
        if (typeof lucide !== 'undefined') {
          lucide.createIcons();
        }

        formSuccess.style.display = 'block';
        contactForm.reset();

        // Hide success label after 8 seconds
        setTimeout(() => {
          formSuccess.style.display = 'none';
        }, 8000);

      }, 1500);
    });
  }

  // 10. Home Page Slideshow Animate (5 Seconds Rotation)
  const homeSlides = document.querySelectorAll('.home-slide');
  const homeDots = document.querySelectorAll('.slideshow-dot');
  let currentHomeSlide = 0;
  let homeSlideshowInterval;

  const showHomeSlide = (index) => {
    if (homeSlides.length === 0) return;
    
    // Remove active state
    homeSlides.forEach(slide => slide.classList.remove('active'));
    homeDots.forEach(dot => dot.classList.remove('active'));

    // Set new active slide
    currentHomeSlide = index;
    homeSlides[currentHomeSlide].classList.add('active');
    if (homeDots[currentHomeSlide]) {
      homeDots[currentHomeSlide].classList.add('active');
    }
  };

  const nextHomeSlide = () => {
    if (homeSlides.length === 0) return;
    const nextIdx = (currentHomeSlide + 1) % homeSlides.length;
    showHomeSlide(nextIdx);
  };

  const startHomeSlideshow = () => {
    homeSlideshowInterval = setInterval(nextHomeSlide, 5000); // 5 seconds
  };

  const resetHomeSlideshow = () => {
    clearInterval(homeSlideshowInterval);
    startHomeSlideshow();
  };

  if (homeSlides.length > 0) {
    startHomeSlideshow();

    homeDots.forEach(dot => {
      dot.addEventListener('click', () => {
        const slideIndex = parseInt(dot.getAttribute('data-slide'), 10);
        showHomeSlide(slideIndex);
        resetHomeSlideshow();
      });
    });
  }

  // 11. Upload Section Drag-and-Drop & Submission
  const dragDropArea = document.getElementById('drag-drop-area');
  const fileInput = document.getElementById('upload-file');
  const fileLabel = document.getElementById('file-label');
  const uploadForm = document.getElementById('hathhunar-upload');
  const uploadSuccess = document.getElementById('upload-success');
  const uploadError = document.getElementById('upload-error');
  const uploadSubmitBtn = document.getElementById('upload-submit');
  const progressContainer = document.getElementById('upload-progress-container');
  const progressBar = document.getElementById('upload-progress-bar');
  const progressPercent = document.getElementById('upload-percent');

  if (dragDropArea && fileInput) {
    dragDropArea.addEventListener('click', () => {
      fileInput.click();
    });

    fileInput.addEventListener('change', () => {
      if (fileInput.files.length > 0) {
        fileLabel.innerHTML = `Selected file: <span style="color: var(--primary); font-weight: 600;">${fileInput.files[0].name}</span>`;
      }
    });

    ['dragenter', 'dragover'].forEach(eventName => {
      dragDropArea.addEventListener(eventName, (e) => {
        e.preventDefault();
        dragDropArea.classList.add('dragover');
      }, false);
    });

    ['dragleave', 'dragend', 'drop'].forEach(eventName => {
      dragDropArea.addEventListener(eventName, (e) => {
        e.preventDefault();
        dragDropArea.classList.remove('dragover');
      }, false);
    });

    dragDropArea.addEventListener('drop', (e) => {
      const dt = e.dataTransfer;
      const files = dt.files;
      if (files.length > 0 && files[0].type.startsWith('image/')) {
        fileInput.files = files;
        fileLabel.innerHTML = `Dropped file: <span style="color: var(--primary); font-weight: 600;">${files[0].name}</span>`;
      }
    });
  }

  if (uploadForm) {
    uploadForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const company = document.getElementById('upload-company').value.trim();
      const captionElem = document.getElementById('upload-caption');
      const caption = captionElem ? captionElem.value.trim() : '';
      const files = fileInput.files;

      if (!company || files.length === 0) {
        uploadError.style.display = 'block';
        uploadError.textContent = 'Please provide your company name and choose an image file.';
        uploadSuccess.style.display = 'none';
        return;
      }

      uploadError.style.display = 'none';
      uploadSuccess.style.display = 'none';
      progressContainer.style.display = 'block';
      uploadSubmitBtn.disabled = true;
      uploadSubmitBtn.innerHTML = `Reading image file...`;

      let progress = 20;
      progressBar.style.width = '20%';
      progressPercent.textContent = '20%';

      const reader = new FileReader();

      reader.onprogress = (event) => {
        if (event.lengthComputable) {
          const loaded = Math.round((event.loaded / event.total) * 60) + 20;
          progressBar.style.width = `${loaded}%`;
          progressPercent.textContent = `${loaded}%`;
        }
      };

      reader.onload = async (event) => {
        const imageUrl = event.target.result;

        progressBar.style.width = '90%';
        progressPercent.textContent = '90%';
        uploadSubmitBtn.innerHTML = `Saving to MongoDB Atlas...`;

        try {
          const response = await fetch('/api/posts', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json'
            },
            body: JSON.stringify({ company, caption, imageUrl })
          });

          const data = await response.json();

          if (response.ok && data.success) {
            progressBar.style.width = '100%';
            progressPercent.textContent = '100%';

            setTimeout(() => {
              progressContainer.style.display = 'none';
              uploadSuccess.style.display = 'block';
              uploadSuccess.innerHTML = `🎉 <strong>Success!</strong> Your post for <strong>${company}</strong> was stored in MongoDB Atlas and is now live on our Homepage Feed!`;
              uploadForm.reset();
              if (fileLabel) {
                fileLabel.innerHTML = `Drag & drop your files here, or <span style="color: var(--primary); font-weight: 600;">Browse</span>`;
              }
              
              uploadSubmitBtn.disabled = false;
              uploadSubmitBtn.innerHTML = `Submit Brand Assets <i data-lucide="upload" style="width: 18px; height: 18px;"></i>`;
              if (typeof lucide !== 'undefined') {
                lucide.createIcons();
              }
            }, 300);
          } else {
            throw new Error(data.error || 'Failed to save post to database.');
          }
        } catch (err) {
          console.error('Upload Error:', err);
          progressContainer.style.display = 'none';
          uploadError.style.display = 'block';
          uploadError.textContent = `Upload failed: ${err.message || 'Server error. Please check your connection.'}`;
          uploadSubmitBtn.disabled = false;
          uploadSubmitBtn.innerHTML = `Retry Submission <i data-lucide="upload" style="width: 18px; height: 18px;"></i>`;
        }
      };

      reader.onerror = () => {
        progressContainer.style.display = 'none';
        uploadError.style.display = 'block';
        uploadError.textContent = 'Failed to read image file. Please select a valid JPG/PNG file.';
        uploadSubmitBtn.disabled = false;
        uploadSubmitBtn.innerHTML = `Submit Brand Assets`;
      };

      reader.readAsDataURL(files[0]);
    });
  }

  // 5. Dynamic Floating Bubbles Generator (Mockup Style)
  const createFloatingBubbles = () => {
    // Create Background Gradient Wrapper (z-index: -2)
    const bgWrapper = document.createElement('div');
    bgWrapper.style.position = 'fixed';
    bgWrapper.style.top = '0';
    bgWrapper.style.left = '0';
    bgWrapper.style.width = '100%';
    bgWrapper.style.height = '100%';
    bgWrapper.style.background = 'var(--bg-gradient)';
    bgWrapper.style.pointerEvents = 'none';
    bgWrapper.style.zIndex = '-2';
    document.body.appendChild(bgWrapper);

    // Create Bubbles Container (z-index: -1)
    const bubbleContainer = document.createElement('div');
    bubbleContainer.style.position = 'fixed';
    bubbleContainer.style.top = '0';
    bubbleContainer.style.left = '0';
    bubbleContainer.style.width = '100%';
    bubbleContainer.style.height = '100%';
    bubbleContainer.style.overflow = 'hidden';
    bubbleContainer.style.pointerEvents = 'none';
    bubbleContainer.style.zIndex = '-1';
    document.body.appendChild(bubbleContainer);

    const bubbleCount = 14;
    for (let i = 0; i < bubbleCount; i++) {
      const bubble = document.createElement('div');
      bubble.classList.add('floating-bubble');
      
      const size = Math.floor(Math.random() * 70) + 20;
      bubble.style.width = `${size}px`;
      bubble.style.height = `${size}px`;
      
      bubble.style.left = `${Math.random() * 100}%`;
      bubble.style.top = `${Math.random() * 100}%`;
      
      const duration = Math.floor(Math.random() * 15) + 15;
      const delay = Math.floor(Math.random() * 10) * -1;
      bubble.style.animationDuration = `${duration}s`;
      bubble.style.animationDelay = `${delay}s`;
      
      bubble.style.opacity = (Math.random() * 0.35 + 0.35).toFixed(2);
      
      bubbleContainer.appendChild(bubble);
    }
  };

  createFloatingBubbles();

  // 6. Dynamic Floating WhatsApp Button
  const createWhatsAppButton = () => {
    const waLink = document.createElement('a');
    waLink.href = 'https://wa.me/918707270409?text=Hello%20HathHunar%21%20I%20want%20to%20know%20more%20about%20your%20digital%20marketing%20services.';
    waLink.target = '_blank';
    waLink.rel = 'noopener noreferrer';
    waLink.className = 'whatsapp-floating-btn';
    waLink.setAttribute('aria-label', 'Contact HathHunar on WhatsApp');
    
    waLink.innerHTML = `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" fill="currentColor">
        <path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L3 496l133.9-35.1c32.7 17.4 69.4 26.5 106.9 26.5 122.4 0 222-99.6 222-222.2 0-59.3-25.2-115-67.1-157c-24.4-24.4-55.1-37.9-88.1-37.9zM223.9 453c-33.2 0-65.7-8.9-94-25.7l-6.7-4-79.8 20.9 21.3-77.8-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.7-186.6 184.7zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7 .9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z"/>
      </svg>
    `;
    
    document.body.appendChild(waLink);
  };
  createWhatsAppButton();

  // 12. Admin Dashboard & Business Management System Logic
  const adminLoginSection = document.getElementById('admin-login-section');
  const adminDashboardSection = document.getElementById('admin-dashboard-section');
  const adminLoginForm = document.getElementById('admin-login-form');
  const loginErrorMsg = document.getElementById('login-error-msg');
  const adminLogoutBtn = document.getElementById('admin-logout-btn');

  // Business Management Elements
  const bizFormModal = document.getElementById('biz-form-modal');
  const bizRegForm = document.getElementById('business-registration-form');
  const btnOpenAddModal = document.getElementById('btn-open-add-modal');
  const btnCloseForm = document.getElementById('btn-close-form');
  const btnCancelBiz = document.getElementById('btn-cancel-biz');
  const formModalTitle = document.getElementById('form-modal-title');
  const editingBizId = document.getElementById('editing-biz-id');

  const bizTableBody = document.getElementById('biz-table-body');
  const noBizFound = document.getElementById('no-biz-found');
  const metricTotalBiz = document.getElementById('metric-total-biz');
  const adminSearchInput = document.getElementById('admin-search-input');
  const adminFilterCategory = document.getElementById('admin-filter-category');
  const btnExportCsv = document.getElementById('btn-export-csv');

  // Initial Sample Businesses Dataset (Loaded if localStorage is empty)
  const initialBusinesses = [
    {
      id: 'biz_101',
      name: 'Sangam Craft & Handlooms',
      owner: 'Rajesh Kumar Gupta',
      type: 'Hand made item',
      email: 'sangam.crafts@gmail.com',
      phone: '+91 98390 12345',
      address: 'Shop 14, Katra Market, Prayagraj, UP'
    },
    {
      id: 'biz_102',
      name: 'Prayagraj Motors & Repair',
      owner: 'Amitabh Sharma',
      type: 'Moter Machanic',
      email: 'prayag.motors@yahoo.com',
      phone: '+91 94152 67890',
      address: 'Plot 45, GT Road, Naini, Prayagraj, UP'
    },
    {
      id: 'biz_103',
      name: 'Ganga Travels & Cab Services',
      owner: 'Virendra Singh',
      type: 'Rental/Hire Vehicle',
      email: 'ganga.cabs@gmail.com',
      phone: '+91 87072 99881',
      address: 'Civil Lines Bus Stand, Prayagraj, UP'
    }
  ];

  // Helper: Get Businesses from LocalStorage
  const getStoredBusinesses = () => {
    const data = localStorage.getItem('hathhunar_businesses');
    if (!data) {
      localStorage.setItem('hathhunar_businesses', JSON.stringify(initialBusinesses));
      return initialBusinesses;
    }
    try {
      return JSON.parse(data);
    } catch (e) {
      return initialBusinesses;
    }
  };

  // Helper: Save Businesses to LocalStorage
  const saveBusinesses = (businesses) => {
    localStorage.setItem('hathhunar_businesses', JSON.stringify(businesses));
  };

  // Admin Auth Status Check
  const checkAdminAuth = () => {
    if (!adminLoginSection || !adminDashboardSection) return;
    const isLoggedIn = sessionStorage.getItem('hathhunar_admin_logged_in') === 'true';

    if (isLoggedIn) {
      adminLoginSection.style.display = 'none';
      adminDashboardSection.style.display = 'block';
      renderBusinessTable();
    } else {
      adminLoginSection.style.display = 'block';
      adminDashboardSection.style.display = 'none';
    }
  };

  // Admin Login Event Listener
  if (adminLoginForm) {
    adminLoginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const adminId = document.getElementById('admin-id').value.trim();
      const adminPass = document.getElementById('admin-pass').value.trim();

      // Check Default Credentials (admin / admin123)
      if (adminId.toLowerCase() === 'admin' && adminPass === 'admin123') {
        sessionStorage.setItem('hathhunar_admin_logged_in', 'true');
        loginErrorMsg.style.display = 'none';
        adminLoginForm.reset();
        checkAdminAuth();
      } else {
        loginErrorMsg.style.display = 'block';
      }
    });
  }

  // Admin Logout Event Listener
  if (adminLogoutBtn) {
    adminLogoutBtn.addEventListener('click', () => {
      sessionStorage.removeItem('hathhunar_admin_logged_in');
      checkAdminAuth();
    });
  }

  // Render Business Table
  const renderBusinessTable = () => {
    if (!bizTableBody) return;
    const businesses = getStoredBusinesses();
    const searchTerm = adminSearchInput ? adminSearchInput.value.toLowerCase().trim() : '';
    const selectedCategory = adminFilterCategory ? adminFilterCategory.value : 'ALL';

    // Filter Businesses
    const filtered = businesses.filter(b => {
      const matchesSearch = b.name.toLowerCase().includes(searchTerm) ||
                            b.owner.toLowerCase().includes(searchTerm) ||
                            b.address.toLowerCase().includes(searchTerm) ||
                            b.phone.toLowerCase().includes(searchTerm);
      const matchesCategory = selectedCategory === 'ALL' || b.type === selectedCategory;
      return matchesSearch && matchesCategory;
    });

    // Update Metrics
    if (metricTotalBiz) {
      metricTotalBiz.textContent = businesses.length;
    }

    // Render Table Rows
    bizTableBody.innerHTML = '';

    if (filtered.length === 0) {
      if (noBizFound) noBizFound.style.display = 'block';
      return;
    }

    if (noBizFound) noBizFound.style.display = 'none';

    filtered.forEach((biz, idx) => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td style="padding: 16px 20px; color: var(--text-muted); font-weight: 600;">${idx + 1}</td>
        <td style="padding: 16px 20px;">
          <div style="font-weight: 600; color: #fff; font-size: 0.98rem;">${escapeHtml(biz.name)}</div>
          <div style="font-size: 0.82rem; color: var(--text-secondary);">Owner: ${escapeHtml(biz.owner)}</div>
        </td>
        <td style="padding: 16px 20px;">
          <span class="biz-cat-badge">
            <i data-lucide="tag" style="width: 12px; height: 12px;"></i>
            ${escapeHtml(biz.type)}
          </span>
        </td>
        <td style="padding: 16px 20px;">
          <div style="font-size: 0.88rem; color: #fff;">${escapeHtml(biz.phone)}</div>
          <div style="font-size: 0.8rem; color: var(--text-secondary);">${escapeHtml(biz.email)}</div>
        </td>
        <td style="padding: 16px 20px; font-size: 0.85rem; color: var(--text-secondary); max-width: 250px;">
          ${escapeHtml(biz.address)}
        </td>
        <td style="padding: 16px 20px; text-align: right;">
          <div style="display: flex; gap: 8px; justify-content: flex-end;">
            <button class="action-btn edit" data-id="${biz.id}" title="Edit Business">
              <i data-lucide="edit-3" style="width: 15px; height: 15px;"></i> Edit
            </button>
            <button class="action-btn delete" data-id="${biz.id}" title="Delete Business">
              <i data-lucide="trash-2" style="width: 15px; height: 15px;"></i> Delete
            </button>
          </div>
        </td>
      `;
      bizTableBody.appendChild(tr);
    });

    if (typeof lucide !== 'undefined') {
      lucide.createIcons();
    }

    // Attach Event Listeners to Edit and Delete buttons
    document.querySelectorAll('.action-btn.edit').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-id');
        openEditModal(id);
      });
    });

    document.querySelectorAll('.action-btn.delete').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-id');
        deleteBusiness(id);
      });
    });
  };

  // Escape HTML helper
  function escapeHtml(str) {
    if (!str) return '';
    return str.replace(/[&<>"']/g, function(m) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' }[m];
    });
  }

  // Open Registration Modal for Adding
  if (btnOpenAddModal) {
    btnOpenAddModal.addEventListener('click', () => {
      if (bizRegForm) bizRegForm.reset();
      if (editingBizId) editingBizId.value = '';
      if (formModalTitle) formModalTitle.innerHTML = `<i data-lucide="store" style="width: 22px; height: 22px;"></i> Register New Shop / Business`;
      if (bizFormModal) bizFormModal.style.display = 'block';
      if (typeof lucide !== 'undefined') lucide.createIcons();
    });
  }

  // Open Registration Modal for Editing
  const openEditModal = (id) => {
    const businesses = getStoredBusinesses();
    const target = businesses.find(b => b.id === id);
    if (!target) return;

    document.getElementById('biz-name').value = target.name;
    document.getElementById('biz-owner').value = target.owner;
    document.getElementById('biz-type').value = target.type;
    document.getElementById('biz-email').value = target.email;
    document.getElementById('biz-phone').value = target.phone;
    document.getElementById('biz-address').value = target.address;
    if (editingBizId) editingBizId.value = target.id;

    if (formModalTitle) formModalTitle.innerHTML = `<i data-lucide="edit" style="width: 22px; height: 22px;"></i> Edit Business Listing`;
    if (bizFormModal) bizFormModal.style.display = 'block';
    if (typeof lucide !== 'undefined') lucide.createIcons();
  };

  // Close Registration Modal
  const closeBizModal = () => {
    if (bizFormModal) bizFormModal.style.display = 'none';
    if (bizRegForm) bizRegForm.reset();
    if (editingBizId) editingBizId.value = '';
  };

  if (btnCloseForm) btnCloseForm.addEventListener('click', closeBizModal);
  if (btnCancelBiz) btnCancelBiz.addEventListener('click', closeBizModal);

  // Submit Business Form (Create or Update)
  if (bizRegForm) {
    bizRegForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('biz-name').value.trim();
      const owner = document.getElementById('biz-owner').value.trim();
      const type = document.getElementById('biz-type').value;
      const email = document.getElementById('biz-email').value.trim();
      const phone = document.getElementById('biz-phone').value.trim();
      const address = document.getElementById('biz-address').value.trim();
      const editId = editingBizId ? editingBizId.value : '';

      if (!name || !owner || !type || !email || !phone || !address) {
        alert('Please fill out all required fields.');
        return;
      }

      let businesses = getStoredBusinesses();

      if (editId) {
        // Update existing record
        businesses = businesses.map(b => {
          if (b.id === editId) {
            return { ...b, name, owner, type, email, phone, address };
          }
          return b;
        });
      } else {
        // Create new record
        const newBiz = {
          id: 'biz_' + Date.now(),
          name, owner, type, email, phone, address
        };
        businesses.unshift(newBiz);
      }

      saveBusinesses(businesses);
      closeBizModal();
      renderBusinessTable();
    });
  }

  // Delete Business Record
  const deleteBusiness = (id) => {
    if (confirm('Are you sure you want to remove this business from the HathHunar Directory?')) {
      let businesses = getStoredBusinesses();
      businesses = businesses.filter(b => b.id !== id);
      saveBusinesses(businesses);
      renderBusinessTable();
    }
  };

  // Search & Category Filter Listeners
  if (adminSearchInput) {
    adminSearchInput.addEventListener('input', renderBusinessTable);
  }
  if (adminFilterCategory) {
    adminFilterCategory.addEventListener('change', renderBusinessTable);
  }

  // Export CSV Data
  if (btnExportCsv) {
    btnExportCsv.addEventListener('click', () => {
      const businesses = getStoredBusinesses();
      if (businesses.length === 0) {
        alert('No business listings to export.');
        return;
      }

      let csvContent = "data:text/csv;charset=utf-8,ID,Business Name,Owner Name,Business Type,Email,Phone,Address\n";
      businesses.forEach(b => {
        const row = [
          `"${b.id}"`,
          `"${b.name.replace(/"/g, '""')}"`,
          `"${b.owner.replace(/"/g, '""')}"`,
          `"${b.type.replace(/"/g, '""')}"`,
          `"${b.email.replace(/"/g, '""')}"`,
          `"${b.phone.replace(/"/g, '""')}"`,
          `"${b.address.replace(/"/g, '""')}"`
        ].join(",");
        csvContent += row + "\n";
      });

      const encodedUri = encodeURI(csvContent);
      const link = document.createElement("a");
      link.setAttribute("href", encodedUri);
      link.setAttribute("download", `hathhunar_business_directory_${Date.now()}.csv`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    });
  }

  // Run Auth Check on page load
  checkAdminAuth();

  // 13. User Session & Mandatory Auth Gate
  const getUserSession = () => {
    try {
      const data = localStorage.getItem('hathhunar_user');
      return data ? JSON.parse(data) : null;
    } catch (e) {
      return null;
    }
  };

  const checkMandatoryAuth = () => {
    const currentPath = window.location.pathname.toLowerCase();
    const isLoginPage = currentPath.includes('login.html');
    if (!isLoginPage) {
      const user = getUserSession();
      if (!user || !user.email) {
        window.location.href = 'login.html';
      }
    }
  };

  checkMandatoryAuth();

  const renderNavbarUserStatus = () => {
    const navMenu = document.getElementById('nav-menu');
    if (!navMenu) return;

    const user = getUserSession();
    let authLi = document.getElementById('nav-auth-item');
    if (!authLi) {
      authLi = document.createElement('li');
      authLi.id = 'nav-auth-item';
      navMenu.appendChild(authLi);
    }

    if (user && user.name) {
      authLi.innerHTML = `
        <div style="display: flex; align-items: center; gap: 8px;">
          <span style="font-weight: 700; color: var(--primary); font-size: 0.9rem;">👤 ${escapeHtml(user.name)}</span>
          <button id="btn-user-logout" style="background: rgba(255,255,255,0.1); border: 1px solid rgba(255,255,255,0.2); color: #fff; padding: 4px 10px; border-radius: 12px; font-size: 0.78rem; cursor: pointer;">Logout</button>
        </div>
      `;
      const logoutBtn = document.getElementById('btn-user-logout');
      if (logoutBtn) {
        logoutBtn.addEventListener('click', () => {
          localStorage.removeItem('hathhunar_user');
          window.location.reload();
        });
      }
    } else {
      authLi.innerHTML = `<a href="login.html" class="nav-link" style="color: var(--primary); font-weight: 700;">Sign In / Join</a>`;
    }
  };

  renderNavbarUserStatus();

  // 14. MongoDB Atlas Social Feed Loader (Instagram & Facebook Style)
  const socialFeedContainer = document.getElementById('social-feed-container');

  const loadCommunityFeed = async () => {
    if (!socialFeedContainer) return;

    try {
      const response = await fetch('/api/posts');
      const result = await response.json();

      if (response.ok && result.success) {
        renderSocialFeed(result.data);
      } else {
        renderFallbackFeed();
      }
    } catch (err) {
      console.warn('MongoDB Atlas Feed Fetch Notice:', err.message);
      renderFallbackFeed();
    }
  };

  const renderSocialFeed = (posts) => {
    if (!socialFeedContainer) return;
    socialFeedContainer.innerHTML = '';

    if (!posts || posts.length === 0) {
      socialFeedContainer.innerHTML = `
        <div style="text-align: center; padding: 40px; background: rgba(15, 23, 42, 0.6); border-radius: 16px; border: 1px dashed rgba(255,255,255,0.15);">
          <i data-lucide="image" style="width: 48px; height: 48px; color: var(--primary); margin-bottom: 12px; display: inline-block;"></i>
          <h3 style="font-size: 1.2rem; color: #fff; margin-bottom: 6px;">No Active Brand Posts</h3>
          <p style="color: var(--text-secondary); font-size: 0.9rem; margin-bottom: 16px;">Be the first local Prayagraj brand to upload and showcase your assets!</p>
          <a href="upload.html" class="btn btn-primary" style="padding: 8px 20px; font-size: 0.88rem;">Upload Brand Asset</a>
        </div>
      `;
      if (typeof lucide !== 'undefined') lucide.createIcons();
      return;
    }

    posts.forEach(post => {
      const card = createPostCardElement(post);
      socialFeedContainer.appendChild(card);
    });

    if (typeof lucide !== 'undefined') {
      lucide.createIcons();
    }
  };

  const renderFallbackFeed = () => {
    const fallbackPosts = [
      {
        _id: 'sample_1',
        company: 'Sangam Handloom & Crafts',
        caption: 'Handcrafted festive textiles and traditional block-printed fabrics from Prayagraj artisans. ✨',
        imageUrl: 'images/slide1.jpg',
        likes: 34,
        likedBy: [],
        comments: [
          { author: 'Rajesh G.', text: 'Amazing quality! Love the craftsmanship.' },
          { author: 'Ananya S.', text: 'Best traditional collection in Katra Market.' }
        ],
        createdAt: new Date(Date.now() - 3600000 * 4)
      },
      {
        _id: 'sample_2',
        company: 'Prayagraj Digital Hub',
        caption: 'Boosting local business visibility with modern social media strategy & video campaigns. 🚀',
        imageUrl: 'images/slide3.jpg',
        likes: 18,
        likedBy: [],
        comments: [
          { author: 'Amit B.', text: 'Great ad creative for Prayagraj business!' }
        ],
        createdAt: new Date(Date.now() - 3600000 * 24)
      }
    ];
    renderSocialFeed(fallbackPosts);
  };

  const createPostCardElement = (post) => {
    const card = document.createElement('div');
    card.className = 'social-feed-card fade-in-up';
    card.setAttribute('data-post-id', post._id);

    const user = getUserSession();
    const userEmail = user ? user.email.toLowerCase() : '';
    const isLikedByUser = userEmail && post.likedBy && post.likedBy.includes(userEmail);

    const firstLetter = post.company ? post.company.charAt(0).toUpperCase() : 'H';
    const comments = post.comments || [];
    const commentsCount = comments.length;
    const likesCount = post.likes || 0;

    let timeAgoStr = 'Just now';
    if (post.createdAt) {
      const diffMs = Date.now() - new Date(post.createdAt).getTime();
      const diffMins = Math.floor(diffMs / 60000);
      if (diffMins < 60) timeAgoStr = `${Math.max(1, diffMins)}m ago`;
      else if (diffMins < 1440) timeAgoStr = `${Math.floor(diffMins / 60)}h ago`;
      else timeAgoStr = `${Math.floor(diffMins / 1440)}d ago`;
    }

    card.innerHTML = `
      <div class="social-card-header">
        <div style="display: flex; align-items: center; gap: 12px;">
          <div class="social-card-avatar">${firstLetter}</div>
          <div>
            <div style="font-weight: 700; color: #fff; font-size: 1rem; line-height: 1.2;">${escapeHtml(post.company)}</div>
            <div style="font-size: 0.78rem; color: var(--text-secondary);">Prayagraj • ${timeAgoStr}</div>
          </div>
        </div>
        <div style="color: var(--primary); font-size: 0.75rem; background: rgba(245, 158, 11, 0.1); padding: 4px 10px; border-radius: 12px; font-weight: 600;">Verified Brand</div>
      </div>

      <div class="social-card-image-wrapper">
        <img src="${escapeHtml(post.imageUrl)}" alt="${escapeHtml(post.company)} Post Image" loading="lazy">
      </div>

      <div class="social-card-actions">
        <button class="feed-action-btn like-btn ${isLikedByUser ? 'liked' : ''}" data-id="${post._id}">
          <i data-lucide="heart" style="width: 20px; height: 20px;"></i>
          <span class="like-count">${likesCount}</span> Likes
        </button>
        <button class="feed-action-btn comment-toggle-btn" data-id="${post._id}">
          <i data-lucide="message-circle" style="width: 20px; height: 20px;"></i>
          <span class="comment-count">${commentsCount}</span> Comments
        </button>
      </div>

      ${post.caption ? `<div class="social-card-caption"><strong>${escapeHtml(post.company)}</strong> ${escapeHtml(post.caption)}</div>` : ''}

      <div class="social-card-comments-section">
        <div class="comments-list" id="comments-list-${post._id}">
          <!-- Rendered dynamically -->
        </div>
        <form class="comment-input-box" data-id="${post._id}">
          <input type="text" class="comment-input" placeholder="${user ? 'Add a comment...' : 'Sign in to comment...'}" required>
          <button type="submit" class="comment-submit-btn">Post</button>
        </form>
      </div>
    `;

    // Render Initial Comments Thread with Instagram Collapsible Dropdown
    renderCardComments(card, post._id, comments);

    // Attach Event Handlers for Like and Comment
    const likeBtn = card.querySelector('.like-btn');
    likeBtn.addEventListener('click', () => handleLike(post._id, likeBtn));

    const commentForm = card.querySelector('.comment-input-box');
    commentForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = commentForm.querySelector('.comment-input');
      const text = input.value.trim();
      if (text) {
        handleComment(post._id, text, card);
        input.value = '';
      }
    });

    return card;
  };

  // Instagram Style Collapsible Comments Renderer
  const renderCardComments = (cardElem, postId, comments) => {
    const commentsList = cardElem.querySelector(`#comments-list-${postId}`);
    if (!commentsList) return;

    commentsList.innerHTML = '';
    const total = comments.length;
    if (total === 0) return;

    // Top 1 comment visible
    const topComment = comments[0];
    const topDiv = document.createElement('div');
    topDiv.className = 'comment-item';
    topDiv.innerHTML = `<span class="comment-author">${escapeHtml(topComment.author)}:</span> <span class="comment-text">${escapeHtml(topComment.text)}</span>`;
    commentsList.appendChild(topDiv);

    // Remaining comments inside dropdown toggle
    if (total > 1) {
      const toggleBtn = document.createElement('button');
      toggleBtn.className = 'view-more-comments-btn';
      toggleBtn.textContent = `View all ${total} comments`;

      const hiddenDiv = document.createElement('div');
      hiddenDiv.className = 'hidden-comments';
      hiddenDiv.id = `hidden-comments-${postId}`;

      hiddenDiv.innerHTML = comments.slice(1).map(c => `
        <div class="comment-item">
          <span class="comment-author">${escapeHtml(c.author)}:</span>
          <span class="comment-text">${escapeHtml(c.text)}</span>
        </div>
      `).join('');

      toggleBtn.addEventListener('click', () => {
        hiddenDiv.classList.toggle('expanded');
        toggleBtn.textContent = hiddenDiv.classList.contains('expanded')
          ? 'Hide comments'
          : `View all ${total} comments`;
      });

      commentsList.appendChild(toggleBtn);
      commentsList.appendChild(hiddenDiv);
    }
  };

  const handleLike = async (postId, buttonElem) => {
    const user = getUserSession();
    if (!user || !user.email) {
      if (confirm('Please sign in or create a free account to like and support brand posts! Go to Login?')) {
        window.location.href = 'login.html';
      }
      return;
    }

    const countElem = buttonElem.querySelector('.like-count');
    let currentLikes = parseInt(countElem.textContent, 10) || 0;
    const isCurrentlyLiked = buttonElem.classList.contains('liked');

    // Optimistic Single Like Toggle
    if (isCurrentlyLiked) {
      buttonElem.classList.remove('liked');
      countElem.textContent = Math.max(0, currentLikes - 1);
    } else {
      buttonElem.classList.add('liked');
      countElem.textContent = currentLikes + 1;
    }

    try {
      const res = await fetch(`/api/posts/${postId}/like`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userEmail: user.email })
      });
      const data = await res.json();
      if (data.success && data.likes !== undefined) {
        countElem.textContent = data.likes;
        if (data.liked) {
          buttonElem.classList.add('liked');
        } else {
          buttonElem.classList.remove('liked');
        }
      }
    } catch (e) {
      console.error('Like sync error:', e);
    }
  };

  const handleComment = async (postId, text, cardElem) => {
    const user = getUserSession();
    if (!user || !user.name) {
      if (confirm('Please sign in or create an account to post comments! Go to Login?')) {
        window.location.href = 'login.html';
      }
      return;
    }

    const commentCountElem = cardElem.querySelector('.comment-count');

    try {
      const res = await fetch(`/api/posts/${postId}/comment`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ author: user.name, text })
      });
      const data = await res.json();
      if (data.success && data.comments) {
        if (commentCountElem) {
          commentCountElem.textContent = data.comments.length;
        }
        renderCardComments(cardElem, postId, data.comments);
      }
    } catch (e) {
      console.error('Comment sync error:', e);
    }
  };

  // Run Feed Loader on Home Page
  loadCommunityFeed();
});


