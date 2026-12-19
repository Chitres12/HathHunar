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
  const metricCategoriesCount = document.getElementById('metric-categories-count');
  const adminSearchInput = document.getElementById('admin-search-input');
  const adminFilterCategory = document.getElementById('admin-filter-category');
  const btnExportCsv = document.getElementById('btn-export-csv');

  const bizTypeSelect = document.getElementById('biz-type');
  const bizSubtypeGroup = document.getElementById('biz-subtype-group');
  const bizSubtypeCategoryLabel = document.getElementById('biz-subtype-category-label');
  const bizSubtypeRequiredStar = document.getElementById('biz-subtype-required-star');
  const bizSubtypeSelectedBadge = document.getElementById('biz-subtype-selected-badge');
  const bizSubtypeSearch = document.getElementById('biz-subtype-search');
  const bizSubtypeList = document.getElementById('biz-subtype-list');
  const bizSubtypeInput = document.getElementById('biz-subtype');

  // Master Business Categories & Sub-Categories
  const BUSINESS_CATEGORIES = {
    'Hand Made Items': [
      'Crafts', 'Woods works', 'Clay Works', 'Glass/Stone Works', 'Metal/Bone Works',
      'Jewelry & Accessories', 'Clothings', 'Leathers Works', 'Hand Embroidery',
      'Unique Recipes', 'Home made Foods', 'Handlooms', 'Taylor'
    ],
    'Building & Constructions': [
      'Labor', 'General Labor', 'Rajmistry', 'Painting', 'Carpenter', 'Welders',
      'Shuttering', 'Plumbers', 'Jall binding', 'POP mistry', 'Tiles Mistry',
      'Marble mistry', 'Glass Works', 'Cement Mixer machine', 'Fabrication Works',
      'Interior design', 'Marbles and building material', 'Real Estate',
      'Paint & Hardware', 'Furniture Shop'
    ],
    'Labor Industry': [
      'Factory Skilled Labor', 'Leather Industry', 'Plastic Industry', 'Iron Industry General Labor'
    ],
    'Cleaning services': [
      'Midwives', 'Domestic Workers', 'House Maid', 'Water Tank Clealing',
      'Laundry & Dry Cleaning', 'Kaam wali Bai', 'Gully Cleaning',
      'Pest Control services', 'Bathroom Cleaning Services', 'Gardner'
    ],
    'Electrical & Electrician services': [
      'General electrician', 'House wiring/Wiring man', 'Line Man', 'Cable TV Operators',
      'TV Repair & Service', 'TV Showroom', 'CCTV Installation & Repair',
      'Washing Machine Repair', 'Washing Machine Showroom', 'AC Repair & Service', 'AC Showroom',
      'Computer/Laptop Repair', 'Computer/Laptop Showroom', 'Audio/Video Editor Mobile',
      'Mobile Repair & Showroom', 'Electric Motor Repair', 'Refrigerator Repair',
      'Refrigerator Showroom', 'Inverter & Battery Repair', 'Inverter & Battery Showroom',
      'Geysers Repair & Installation'
    ],
    'Motor Mechanic': [
      'Bike Repair', 'Bike Showroom', 'Car Repair', 'Car Showroom',
      'Bus Repair', 'Bus Showroom', 'Truck Repair', 'Truck Showroom',
      'Tractor Repair', 'Tractor Showroom', 'JCB Repair', 'JCB Showroom',
      'Heavy Vehicles Repair', 'Heavy Vehicles Showroom', 'Fitters'
    ],
    'Drivers/ Machine Operators': [
      'Personal Drivers', 'Car Drivers', 'Bus Drivers', 'Tractor Drivers', 'Truck Drivers',
      'Heavy Vehicles Drivers', 'Machine Operators', 'Ambulance Drivers'
    ],
    'Farmers': [
      'Farmer labor', 'Seeds', 'Fertilizer', 'Pesticide', 'Fishing', 'Poultry Farm',
      'Animal Feeds', 'Harvester', 'Combine Harvester', 'Paddy Transplanter machine',
      'Potato Planter Machine', 'Tractor Rice Mill', 'Mushroom farming', 'Weavers',
      'Plant Nurseries', 'Dairy Farms'
    ],
    'Security Services': [
      'Security Guards', 'Watchman', 'Care Taker', 'Body Guards', 'Bouncer Job',
      'Women Escort', 'Armed Guards', 'Security Guards with Personal Weapons'
    ],
    'Beauticians': [
      'Makeup Artists', 'Bridal Makeup Artist', 'Hair cutting', 'Barbers',
      'Dress Making', 'Spa', 'Massager', 'Tattoo Artists', 'Gym Trainer', 'Personal Gym Trainer',
      'Salon', 'Readymade Garments', 'Jewellery Shop', 'Watch Shop',
      'Cosmetics Shop', 'Footwear Shop', 'Cloth Shop'
    ],
    'Education': [
      'Home Tutors', 'Coaching Teacher', 'Women Teacher', 'Coaching services',
      'Chartered Accountants Short and Experts', 'Type writers Experts', 'Authers',
      'Writers', 'Sketch Artists', 'Sports Teachers', 'Architect',
      'School', 'College', 'Institute', 'Book store', 'Cyber Cafe', 'Library', 'Stationary Shop'
    ],
    'Cultural & Entertainment': [
      'Akhand Ramayan Mandali', 'Sundarkand Mandali', 'Bhagwat Path Jagran Mandali',
      'Bhajan & Kirtan Madali', 'Ramleela Machan Mandali', 'Nautanchi Manchan Mandali',
      'Biraha Gayak', 'Orkestra Team', 'Magician', 'Lok Gayak', 'Radio Jockey',
      'Light & Sound Company'
    ],
    'Food Industry': [
      'Tiffin Services', 'halwai', 'chefs', 'Waiter', 'Waitress', 'Baar Tenders',
      'Kitchens Staff', 'Cooks', 'Ladies Cooks', 'House keeping', 'Tandoor Experts',
      'Delivery Boy', 'Bekery Works', 'Catering', 'Pickle',
      'Sweet Shop', 'Bakery & Cake Shop', 'Restaurant', 'Tea Stall', 'Fruit Corner',
      'Dairy Shop', 'Meat & Chicken Shop', 'Cafe', 'Vegetable Shop', 'Kirana Wholesale'
    ],
    'marriages & Party': [
      'Paan Wala', 'Photografers', 'Stage Decorators', 'Panditji', 'Nai', 'Banjo Group',
      'Wedding Brass Party', 'Casio Music Band Group Dhol Tasha', 'Panjabi Bhangda',
      'D.J./Roadlights', 'Ice cream', 'Balloon', 'Cotton Candy', 'Sakaura Wala',
      'Chaat/ Golgappe wala', 'Cilla/Dosa', 'Popcorn', 'Biryani', 'Chinese Food',
      'Tandoor', 'Michey Mouse Bouncy', 'Fruits', 'Paneer Tikka', 'Mehandi Desiners/Artists'
    ],
    'Advocates': [
      'Civil', 'Criminal', 'Family', 'Court Marriage', 'L.I.C. Agents', 'Insurance Agents'
    ],
    'Medical services': [
      'Massage Therapists', 'Nutritionist', 'Yoga Classes', 'Health Services',
      'Hospital', 'Clinic centre', 'Dental Clinic', 'Physiotherapy Centre',
      'Panchkarma Centre', 'Medical store', 'Pathology lab', 'Optical Shop', 'Herbal Store'
    ],
    'Rental Services': [
      'Vehicles', 'Books', 'Tent House'
    ],
    'Makaan Malik ka contact Number': [
      'Family Rooms', 'boys Student Room', 'Girls Student Rooms', 'Hostel for Boys',
      'Hostel for Girls', 'Apparments/Flats Rooms', 'Paying Guest', 'Commercials Rooms/Shops'
    ],
    'NGO/TRUST/Samaj Sewak/CSC': [],
    'Small Business Advertisements': [
      'Party Planners', 'Packers & Movers', 'Event Manager', 'Street Vendors', 'Courier Services',
      'Digital marketing Agency', 'Advertising Agency', 'Flex Printing', 'Consultancy', 'Insurance Agency'
    ],
    'Vehicles for Party': [
      'Buses Ac/Non Ac', 'Cars AC/NonAC', 'Bolero', 'Scorpio', 'Suv', 'Tavera', 'Innova',
      'Fortuner', 'Honda City', 'Aura', 'Traveller', 'D-sire', 'Ertiga', 'Safari',
      'Verna', 'Creta', 'Maxi Pickup', 'Mini Truck', 'Magic', 'Chhota Haathi',
      'Goods/Commercials Vehicles', 'Wedding cars'
    ],
    'Shops': [
      'all shop,etc'
    ]
  };

  // Populate Major Business Categories in Form & Filter Dropdowns
  const populateCategoryDropdowns = () => {
    const categories = Object.keys(BUSINESS_CATEGORIES);
    if (metricCategoriesCount) {
      metricCategoriesCount.textContent = categories.length;
    }
    if (bizTypeSelect) {
      bizTypeSelect.innerHTML = '<option value="" disabled selected>-- Select Business Type --</option>';
      categories.forEach((cat, idx) => {
        const opt = document.createElement('option');
        opt.value = cat;
        opt.textContent = `${idx + 1}. ${cat}`;
        bizTypeSelect.appendChild(opt);
      });
    }
    if (adminFilterCategory) {
      adminFilterCategory.innerHTML = `<option value="ALL">All Categories (${categories.length} Types)</option>`;
      categories.forEach((cat, idx) => {
        const opt = document.createElement('option');
        opt.value = cat;
        opt.textContent = `${idx + 1}. ${cat}`;
        adminFilterCategory.appendChild(opt);
      });
    }
  };
  populateCategoryDropdowns();

  // Sub-Category Picker Helpers (Supports Multiple Sub-Categories)
  let selectedAdminSubTypes = [];

  const getBusinessSubTypesList = (biz) => {
    if (!biz) return [];
    if (Array.isArray(biz.subTypes) && biz.subTypes.length > 0) {
      return biz.subTypes.map(s => String(s).trim()).filter(Boolean);
    }
    if (biz.subType && typeof biz.subType === 'string') {
      return biz.subType.split(',').map(s => s.trim()).filter(Boolean);
    }
    return [];
  };

  const updateSelectedSubtypeBadge = (subTypesArr) => {
    if (!bizSubtypeSelectedBadge) return;
    if (Array.isArray(subTypesArr) && subTypesArr.length > 0) {
      bizSubtypeSelectedBadge.textContent = `Selected (${subTypesArr.length}): ${subTypesArr.join(', ')}`;
      bizSubtypeSelectedBadge.style.display = 'inline-flex';
    } else {
      bizSubtypeSelectedBadge.textContent = '';
      bizSubtypeSelectedBadge.style.display = 'none';
    }
  };

  const renderSubtypeItems = (majorCategory, filterText = '') => {
    if (!bizSubtypeList) return;
    const subItems = BUSINESS_CATEGORIES[majorCategory] || [];
    const query = filterText.toLowerCase().trim();

    bizSubtypeList.innerHTML = '';

    if (subItems.length === 0) {
      bizSubtypeList.innerHTML = '<div class="subtype-empty">No sub-categories under this category — you can save directly.</div>';
      return;
    }

    const filtered = subItems.filter(item => item.toLowerCase().includes(query));
    if (filtered.length === 0) {
      bizSubtypeList.innerHTML = '<div class="subtype-empty">No matching sub-category found.</div>';
      return;
    }

    filtered.forEach(item => {
      const btn = document.createElement('button');
      btn.type = 'button';
      const isSelected = selectedAdminSubTypes.includes(item);
      btn.className = 'subtype-item' + (isSelected ? ' active' : '');
      btn.textContent = item;
      btn.addEventListener('click', () => {
        if (selectedAdminSubTypes.includes(item)) {
          selectedAdminSubTypes = selectedAdminSubTypes.filter(s => s !== item);
        } else {
          selectedAdminSubTypes.push(item);
        }
        if (bizSubtypeInput) bizSubtypeInput.value = selectedAdminSubTypes.join(', ');
        updateSelectedSubtypeBadge(selectedAdminSubTypes);
        renderSubtypeItems(majorCategory, bizSubtypeSearch ? bizSubtypeSearch.value : '');
      });
      bizSubtypeList.appendChild(btn);
    });
  };

  const openSubtypePicker = (majorCategory, preselectedSubTypes = []) => {
    if (!bizSubtypeGroup) return;
    if (!majorCategory || !Object.prototype.hasOwnProperty.call(BUSINESS_CATEGORIES, majorCategory)) {
      resetSubtypePicker();
      return;
    }

    const subItems = BUSINESS_CATEGORIES[majorCategory] || [];
    selectedAdminSubTypes = Array.isArray(preselectedSubTypes)
      ? [...preselectedSubTypes]
      : (preselectedSubTypes ? String(preselectedSubTypes).split(',').map(s => s.trim()).filter(Boolean) : []);

    if (bizSubtypeCategoryLabel) bizSubtypeCategoryLabel.textContent = `${majorCategory} (Select one or more)`;
    if (bizSubtypeRequiredStar) bizSubtypeRequiredStar.style.display = subItems.length > 0 ? 'inline' : 'none';
    if (bizSubtypeInput) bizSubtypeInput.value = selectedAdminSubTypes.join(', ');
    if (bizSubtypeSearch) {
      bizSubtypeSearch.value = '';
      bizSubtypeSearch.placeholder = `Search in ${majorCategory}...`;
    }
    updateSelectedSubtypeBadge(selectedAdminSubTypes);
    bizSubtypeGroup.style.display = 'block';
    renderSubtypeItems(majorCategory, '');
    if (typeof lucide !== 'undefined') lucide.createIcons();
  };

  const resetSubtypePicker = () => {
    selectedAdminSubTypes = [];
    if (bizSubtypeGroup) bizSubtypeGroup.style.display = 'none';
    if (bizSubtypeInput) bizSubtypeInput.value = '';
    if (bizSubtypeSearch) bizSubtypeSearch.value = '';
    if (bizSubtypeList) bizSubtypeList.innerHTML = '';
    updateSelectedSubtypeBadge([]);
  };

  if (bizTypeSelect) {
    bizTypeSelect.addEventListener('change', () => {
      openSubtypePicker(bizTypeSelect.value, '');
    });
  }

  if (bizSubtypeSearch) {
    bizSubtypeSearch.addEventListener('input', () => {
      if (bizTypeSelect && bizTypeSelect.value) {
        renderSubtypeItems(bizTypeSelect.value, bizSubtypeSearch.value);
      }
    });
  }

  // Initial Sample Businesses Dataset (Loaded if localStorage is empty)
  const initialBusinesses = [
    {
      id: 'biz_101',
      name: 'Sangam Craft & Handlooms',
      owner: 'Rajesh Kumar Gupta',
      type: 'Hand Made Items',
      subType: 'Handlooms',
      email: 'sangam.crafts@gmail.com',
      phone: '+91 98390 12345',
      address: 'Shop 14, Katra Market, Prayagraj, UP'
    },
    {
      id: 'biz_102',
      name: 'Prayagraj Motors & Repair',
      owner: 'Amitabh Sharma',
      type: 'Motor Mechanic',
      subType: 'Car Repair',
      email: 'prayag.motors@yahoo.com',
      phone: '+91 94152 67890',
      address: 'Plot 45, GT Road, Naini, Prayagraj, UP'
    },
    {
      id: 'biz_103',
      name: 'Ganga Travels & Cab Services',
      owner: 'Virendra Singh',
      type: 'Rental Services',
      subType: 'Vehicles',
      email: 'ganga.cabs@gmail.com',
      phone: '+91 87072 99881',
      address: 'Civil Lines Bus Stand, Prayagraj, UP'
    }
  ];

  // Normalize legacy category names stored in localStorage
  const LEGACY_CATEGORY_MAP = {
    'Hand made item': { type: 'Hand Made Items', defaultSubType: 'Handlooms' },
    'Moter Machanic': { type: 'Motor Mechanic', defaultSubType: 'Car Repair' },
    'Rental/Hire Vehicle': { type: 'Rental Services', defaultSubType: 'Vehicles' },
    'Beautician': { type: 'Beauticians' },
    'Building & Construction': { type: 'Building & Constructions' },
    'Cleaning Services': { type: 'Cleaning services' },
    "Cultural & Entertainment's": { type: 'Cultural & Entertainment' },
    'Drivers': { type: 'Drivers/ Machine Operators' },
    'Electrical & Electrician': { type: 'Electrical & Electrician services' },
    'labor Industry': { type: 'Labor Industry' },
    'Makan malik Number': { type: 'Makaan Malik ka contact Number' },
    'Marriage': { type: 'marriages & Party' },
    'Medical Services': { type: 'Medical services' },
    'Business Advertisements': { type: 'Small Business Advertisements' },
    'Swayam Sewi Sansthan NGO- Trust': { type: 'NGO/TRUST/Samaj Sewak/CSC' }
  };

  const normalizeBusinessRecord = (b) => {
    if (!b || !b.type) return b;
    const mapped = LEGACY_CATEGORY_MAP[b.type];
    if (!mapped) return b;
    return {
      ...b,
      type: mapped.type,
      subType: b.subType || mapped.defaultSubType || ''
    };
  };

  let cachedBusinesses = null;

  const mapAndNormalizeBiz = (b) => {
    const normalized = normalizeBusinessRecord(b);
    return {
      ...normalized,
      id: normalized.id || normalized._id || ('biz_' + Date.now())
    };
  };

  // Helper: Fetch Businesses from MongoDB Atlas API
  const fetchBusinessesFromAPI = async () => {
    try {
      const res = await fetch('/api/businesses');
      const result = await res.json();
      if (res.ok && result.success && Array.isArray(result.data)) {
        cachedBusinesses = result.data.map(mapAndNormalizeBiz);
        try {
          localStorage.setItem('hathhunar_businesses', JSON.stringify(cachedBusinesses));
        } catch (e) {}
        return cachedBusinesses;
      }
    } catch (e) {
      console.warn('Business Directory API fetch notice:', e.message);
    }
    return getStoredBusinesses();
  };

  // Helper: Get Businesses (from API cache or LocalStorage fallback)
  const getStoredBusinesses = () => {
    if (Array.isArray(cachedBusinesses)) {
      return cachedBusinesses;
    }
    const data = localStorage.getItem('hathhunar_businesses');
    if (!data) {
      return [];
    }
    try {
      const parsed = JSON.parse(data);
      if (!Array.isArray(parsed)) return [];
      return parsed.map(mapAndNormalizeBiz);
    } catch (e) {
      return [];
    }
  };

  // Helper: Save Businesses to LocalStorage cache
  const saveBusinesses = (businesses) => {
    cachedBusinesses = businesses;
    try {
      localStorage.setItem('hathhunar_businesses', JSON.stringify(businesses));
    } catch (e) {}
  };

  // Admin Auth Status Check (Verified server-side via /api/auth/verify-admin)
  const checkAdminAuth = async () => {
    if (!adminDashboardSection) return;
    const token = sessionStorage.getItem('hathhunar_admin_token');

    if (!token) {
      window.location.href = 'index.html';
      return;
    }

    try {
      const res = await fetch('/api/auth/verify-admin', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token })
      });
      const data = await res.json();

      if (res.ok && data.success && data.isAdmin) {
        adminDashboardSection.style.display = 'block';
        await fetchBusinessesFromAPI();
        renderBusinessTable();
      } else {
        sessionStorage.removeItem('hathhunar_admin_token');
        sessionStorage.removeItem('hathhunar_admin_logged_in');
        window.location.href = 'index.html';
      }
    } catch (e) {
      window.location.href = 'index.html';
    }
  };

  // Admin Logout Event Listener
  if (adminLogoutBtn) {
    adminLogoutBtn.addEventListener('click', () => {
      sessionStorage.removeItem('hathhunar_admin_token');
      sessionStorage.removeItem('hathhunar_admin_logged_in');
      try {
        const u = JSON.parse(localStorage.getItem('hathhunar_user') || 'null');
        if (u && u.role === 'admin') {
          localStorage.removeItem('hathhunar_user');
        }
      } catch (e) {}
      window.location.href = 'index.html';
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
                            b.phone.toLowerCase().includes(searchTerm) ||
                            (b.type && b.type.toLowerCase().includes(searchTerm)) ||
                            (b.subType && b.subType.toLowerCase().includes(searchTerm));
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
      const cleanTel = (biz.phone || '').replace(/[^+\d]/g, '');
      const subTypesArr = getBusinessSubTypesList(biz);
      tr.innerHTML = `
        <td style="padding: 16px 20px; color: var(--text-muted); font-weight: 600;">${idx + 1}</td>
        <td style="padding: 16px 20px;">
          <div style="display: flex; align-items: center; gap: 10px;">
            ${biz.image ? `<img src="${biz.image}" alt="${escapeHtml(biz.name)}" style="width: 40px; height: 40px; border-radius: 8px; object-fit: cover; border: 1px solid #cbd5e1; flex-shrink: 0;">` : ''}
            <div>
              <div style="font-weight: 600; color: var(--text-primary); font-size: 0.98rem;">${escapeHtml(biz.name)}</div>
              <div style="font-size: 0.82rem; color: var(--text-secondary);">Owner: ${escapeHtml(biz.owner)}</div>
            </div>
          </div>
        </td>
        <td style="padding: 16px 20px;">
          <span class="biz-cat-badge">
            <i data-lucide="tag" style="width: 12px; height: 12px;"></i>
            ${escapeHtml(biz.type)}
          </span>
          ${subTypesArr.length > 0 ? `<div class="biz-subcat-pills">${subTypesArr.map(st => `<span class="biz-subcat-pill">${escapeHtml(st)}</span>`).join('')}</div>` : ''}
        </td>
        <td style="padding: 16px 20px;">
          <div class="biz-phone-row" style="font-size: 0.88rem; color: var(--text-primary);">
            <span>${escapeHtml(biz.phone)}</span>
            ${cleanTel ? `<a href="tel:${cleanTel}" class="biz-call-btn" title="Call ${escapeHtml(biz.phone)}"><i data-lucide="phone-call" style="width: 13px; height: 13px;"></i></a>` : ''}
          </div>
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

  // Admin Business Image Upload & Compression Helper
  const bizImageFile = document.getElementById('biz-image-file');
  const bizImagePreview = document.getElementById('biz-image-preview');
  const bizImageClear = document.getElementById('biz-image-clear');
  const bizImageData = document.getElementById('biz-image-data');

  const setBizImagePreview = (dataUrl) => {
    if (bizImageData) bizImageData.value = dataUrl || '';
    if (bizImagePreview) {
      if (dataUrl) {
        bizImagePreview.src = dataUrl;
        bizImagePreview.style.display = 'block';
      } else {
        bizImagePreview.src = '';
        bizImagePreview.style.display = 'none';
      }
    }
    if (bizImageClear) {
      bizImageClear.style.display = dataUrl ? 'inline-flex' : 'none';
    }
    if (!dataUrl && bizImageFile) {
      bizImageFile.value = '';
    }
  };

  if (bizImageFile) {
    bizImageFile.addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (ev) => {
        const img = new Image();
        img.onload = () => {
          const maxDim = 420;
          let width = img.width;
          let height = img.height;
          if (width > maxDim || height > maxDim) {
            if (width > height) {
              height = Math.round((height * maxDim) / width);
              width = maxDim;
            } else {
              width = Math.round((width * maxDim) / height);
              height = maxDim;
            }
          }
          const canvas = document.createElement('canvas');
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, width, height);
          const compressed = canvas.toDataURL('image/jpeg', 0.8);
          setBizImagePreview(compressed);
        };
        img.src = ev.target.result;
      };
      reader.readAsDataURL(file);
    });
  }

  if (bizImageClear) {
    bizImageClear.addEventListener('click', () => setBizImagePreview(''));
  }

  // Open Registration Modal for Adding
  if (btnOpenAddModal) {
    btnOpenAddModal.addEventListener('click', () => {
      if (bizRegForm) bizRegForm.reset();
      resetSubtypePicker();
      setBizImagePreview('');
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
    if (bizTypeSelect) bizTypeSelect.value = target.type;
    openSubtypePicker(target.type, getBusinessSubTypesList(target));
    document.getElementById('biz-email').value = target.email;
    document.getElementById('biz-phone').value = target.phone;
    document.getElementById('biz-address').value = target.address;
    setBizImagePreview(target.image || '');
    if (editingBizId) editingBizId.value = target.id;

    if (formModalTitle) formModalTitle.innerHTML = `<i data-lucide="edit" style="width: 22px; height: 22px;"></i> Edit Business Listing`;
    if (bizFormModal) bizFormModal.style.display = 'block';
    if (typeof lucide !== 'undefined') lucide.createIcons();
  };

  // Close Registration Modal
  const closeBizModal = () => {
    if (bizFormModal) bizFormModal.style.display = 'none';
    if (bizRegForm) bizRegForm.reset();
    resetSubtypePicker();
    setBizImagePreview('');
    if (editingBizId) editingBizId.value = '';
  };

  if (btnCloseForm) btnCloseForm.addEventListener('click', closeBizModal);
  if (btnCancelBiz) btnCancelBiz.addEventListener('click', closeBizModal);

  // Submit Business Form (Create or Update in MongoDB Atlas)
  if (bizRegForm) {
    bizRegForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      const name = document.getElementById('biz-name').value.trim();
      const owner = document.getElementById('biz-owner').value.trim();
      const type = bizTypeSelect ? bizTypeSelect.value : '';
      const subTypes = [...selectedAdminSubTypes];
      const subType = subTypes.join(', ');
      const email = document.getElementById('biz-email').value.trim();
      const phone = document.getElementById('biz-phone').value.trim();
      const address = document.getElementById('biz-address').value.trim();
      const image = bizImageData ? bizImageData.value : '';
      const editId = editingBizId ? editingBizId.value : '';

      if (!name || !owner || !type || !email || !phone || !address) {
        alert('Please fill out all required fields.');
        return;
      }

      const subItems = BUSINESS_CATEGORIES[type] || [];
      if (subItems.length > 0 && subTypes.length === 0) {
        alert(`Please select at least one sub-category under "${type}".`);
        if (bizSubtypeSearch) bizSubtypeSearch.focus();
        return;
      }

      const saveBtn = document.getElementById('btn-save-biz');
      const originalSaveText = saveBtn ? saveBtn.innerHTML : '';
      if (saveBtn) {
        saveBtn.disabled = true;
        saveBtn.textContent = 'Saving...';
      }

      try {
        const adminToken = sessionStorage.getItem('hathhunar_admin_token') || '';
        const url = editId ? `/api/businesses/${editId}` : '/api/businesses';
        const method = editId ? 'PUT' : 'POST';

        const res = await fetch(url, {
          method,
          headers: {
            'Content-Type': 'application/json',
            'x-admin-token': adminToken
          },
          body: JSON.stringify({ name, owner, type, subType, subTypes, email, phone, address, image })
        });
        const data = await res.json();

        if (!res.ok || !data.success) {
          throw new Error(data.error || 'Failed to save business listing.');
        }

        await fetchBusinessesFromAPI();
        closeBizModal();
        renderBusinessTable();
      } catch (err) {
        alert(err.message || 'Failed to save business listing.');
      } finally {
        if (saveBtn) {
          saveBtn.disabled = false;
          saveBtn.innerHTML = originalSaveText;
        }
      }
    });
  }

  // Delete Business Record (from MongoDB Atlas)
  const deleteBusiness = async (id) => {
    if (!confirm('Are you sure you want to remove this business from the HathHunar Directory?')) return;
    try {
      const adminToken = sessionStorage.getItem('hathhunar_admin_token') || '';
      const res = await fetch(`/api/businesses/${id}`, {
        method: 'DELETE',
        headers: { 'x-admin-token': adminToken }
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Failed to delete business.');
      }
      await fetchBusinessesFromAPI();
      renderBusinessTable();
    } catch (err) {
      alert(err.message || 'Failed to delete business.');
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

      let csvContent = "data:text/csv;charset=utf-8,ID,Business Name,Owner Name,Business Type,Sub-Category,Email,Phone,Address\n";
      businesses.forEach(b => {
        const row = [
          `"${b.id}"`,
          `"${b.name.replace(/"/g, '""')}"`,
          `"${b.owner.replace(/"/g, '""')}"`,
          `"${b.type.replace(/"/g, '""')}"`,
          `"${(b.subType || '').replace(/"/g, '""')}"`,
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

  // 12b. Home Page Business Directory Dashboard
  const homeDashBtn = document.getElementById('home-dashboard-btn');
  const homeDashModal = document.getElementById('home-dashboard-modal');
  const homeDashClose = document.getElementById('home-dash-close');
  const homeDashSearch = document.getElementById('home-dash-search');
  const homeDashCategories = document.getElementById('home-dash-categories');
  const homeDashSubtypeSection = document.getElementById('home-dash-subtype-section');
  const homeDashActiveCatName = document.getElementById('home-dash-active-cat-name');
  const homeDashAllSubBtn = document.getElementById('home-dash-all-sub-btn');
  const homeDashSubSearch = document.getElementById('home-dash-sub-search');
  const homeDashSubtypes = document.getElementById('home-dash-subtypes');
  const homeDashResults = document.getElementById('home-dash-results');
  const homeDashResultCount = document.getElementById('home-dash-result-count');
  const homeDashFilterSummary = document.getElementById('home-dash-filter-summary');

  if (homeDashBtn && homeDashModal) {
    let selectedHomeCategory = 'ALL';
    let selectedHomeSubType = '';

    const renderHomeDashResults = () => {
      if (!homeDashResults) return;
      const businesses = getStoredBusinesses();
      const query = homeDashSearch ? homeDashSearch.value.toLowerCase().trim() : '';

      const filtered = businesses.filter(b => {
        const bType = (b.type || '').trim().toLowerCase();
        const bSubList = getBusinessSubTypesList(b).map(s => s.toLowerCase());
        const bSubJoined = bSubList.join(', ');
        const matchesCategory = selectedHomeCategory === 'ALL' || bType === selectedHomeCategory.trim().toLowerCase();
        const matchesSubType = !selectedHomeSubType || bSubList.includes(selectedHomeSubType.trim().toLowerCase());
        const matchesSearch = !query ||
          (b.name && b.name.toLowerCase().includes(query)) ||
          (b.owner && b.owner.toLowerCase().includes(query)) ||
          bType.includes(query) ||
          bSubJoined.includes(query) ||
          (b.phone && b.phone.toLowerCase().includes(query)) ||
          (b.email && b.email.toLowerCase().includes(query)) ||
          (b.address && b.address.toLowerCase().includes(query));
        return matchesCategory && matchesSubType && matchesSearch;
      });

      if (homeDashResultCount) homeDashResultCount.textContent = filtered.length;
      if (homeDashFilterSummary) {
        if (selectedHomeCategory === 'ALL') {
          homeDashFilterSummary.textContent = 'All Categories';
        } else if (selectedHomeSubType) {
          homeDashFilterSummary.textContent = `${selectedHomeCategory} → ${selectedHomeSubType}`;
        } else {
          homeDashFilterSummary.textContent = `${selectedHomeCategory} (All Sub-Categories)`;
        }
      }

      homeDashResults.innerHTML = '';

      if (filtered.length === 0) {
        homeDashResults.innerHTML = `
          <div style="grid-column: 1 / -1; text-align: center; padding: 36px 16px; color: var(--text-muted); background: #f8fafc; border-radius: 12px; border: 1px dashed #cbd5e1;">
            <p style="color: var(--text-primary); font-weight: 600; margin-bottom: 4px;">No registered businesses found</p>
            <p style="font-size: 0.84rem;">Try selecting another category/sub-category or clearing the search bar.</p>
          </div>
        `;
        return;
      }

      const bizLightbox = document.getElementById('biz-image-lightbox');
      const bizLightboxImg = document.getElementById('biz-lightbox-img');
      const bizLightboxCaption = document.getElementById('biz-lightbox-caption');
      const bizLightboxClose = document.getElementById('biz-lightbox-close');

      const openBizLightbox = (src, title) => {
        if (!bizLightbox || !bizLightboxImg) return;
        bizLightboxImg.src = src;
        if (bizLightboxCaption) bizLightboxCaption.textContent = title || '';
        bizLightbox.style.display = 'flex';
        if (typeof lucide !== 'undefined') lucide.createIcons();
      };

      if (bizLightboxClose && bizLightbox) {
        bizLightboxClose.addEventListener('click', () => { bizLightbox.style.display = 'none'; });
        bizLightbox.addEventListener('click', (e) => {
          if (e.target === bizLightbox) bizLightbox.style.display = 'none';
        });
      }

      filtered.forEach(biz => {
        const card = document.createElement('div');
        card.className = 'home-dash-biz-card';
        const cleanTel = (biz.phone || '').replace(/[^+\d]/g, '');
        const subTypesArr = getBusinessSubTypesList(biz);
        card.innerHTML = `
          <div class="home-dash-biz-top">
            <div style="min-width: 0;">
              <div class="home-dash-biz-name">${escapeHtml(biz.name)}</div>
              <div class="home-dash-biz-owner">Owner: ${escapeHtml(biz.owner)}</div>
            </div>
            ${biz.image ? `<img src="${biz.image}" class="home-dash-biz-thumb" alt="${escapeHtml(biz.name)}" title="Click to view full photo">` : ''}
          </div>
          <div>
            <span class="biz-cat-badge">
              <i data-lucide="tag" style="width: 12px; height: 12px;"></i>
              ${escapeHtml(biz.type)}
            </span>
            ${subTypesArr.length > 0 ? `<div class="biz-subcat-pills">${subTypesArr.map(st => `<span class="biz-subcat-pill">${escapeHtml(st)}</span>`).join('')}</div>` : ''}
          </div>
          <div class="home-dash-biz-meta">
            <div class="biz-phone-row">
              <span><strong style="color: var(--text-primary);">Phone:</strong> ${escapeHtml(biz.phone)}</span>
              ${cleanTel ? `<a href="tel:${cleanTel}" class="biz-call-btn" title="Call ${escapeHtml(biz.phone)}"><i data-lucide="phone-call" style="width: 13px; height: 13px;"></i></a>` : ''}
            </div>
            <div><strong style="color: var(--text-primary);">Email:</strong> ${escapeHtml(biz.email)}</div>
            <div><strong style="color: var(--text-primary);">Address:</strong> ${escapeHtml(biz.address)}</div>
          </div>
        `;
        const thumb = card.querySelector('.home-dash-biz-thumb');
        if (thumb) {
          thumb.addEventListener('click', () => openBizLightbox(biz.image, `${biz.name} — ${biz.owner}`));
        }
        homeDashResults.appendChild(card);
      });

      if (typeof lucide !== 'undefined') lucide.createIcons();
    };

    const renderHomeDashSubtypes = () => {
      if (!homeDashSubtypeSection || !homeDashSubtypes) return;
      if (selectedHomeCategory === 'ALL') {
        homeDashSubtypeSection.style.display = 'none';
        return;
      }

      homeDashSubtypeSection.style.display = 'block';
      if (homeDashActiveCatName) homeDashActiveCatName.textContent = selectedHomeCategory;
      if (homeDashAllSubBtn) {
        homeDashAllSubBtn.classList.toggle('active', !selectedHomeSubType);
      }

      const subItems = BUSINESS_CATEGORIES[selectedHomeCategory] || [];
      const subQuery = homeDashSubSearch ? homeDashSubSearch.value.toLowerCase().trim() : '';
      homeDashSubtypes.innerHTML = '';

      if (subItems.length === 0) {
        homeDashSubtypes.innerHTML = '<div class="subtype-empty">No sub-categories under this category. Showing all listings in this category.</div>';
        return;
      }

      const filteredSubs = subItems.filter(item => item.toLowerCase().includes(subQuery));
      if (filteredSubs.length === 0) {
        homeDashSubtypes.innerHTML = '<div class="subtype-empty">No matching sub-category found.</div>';
        return;
      }

      const catIconMap = {
        'Hand Made Items': 'palette',
        'Building & Constructions': 'hard-hat',
        'Labor Industry': 'factory',
        'Cleaning services': 'sparkles',
        'Electrical & Electrician services': 'zap',
        'Motor Mechanic': 'wrench',
        'Drivers/ Machine Operators': 'car',
        'Farmers': 'sprout',
        'Security Services': 'shield-check',
        'Beauticians': 'scissors',
        'Education': 'graduation-cap',
        'Cultural & Entertainment': 'music',
        'Food Industry': 'utensils',
        'marriages & Party': 'heart',
        'Advocates': 'scale',
        'Medical services': 'heart-pulse',
        'Rental Services': 'key',
        'Makaan Malik ka contact Number': 'home',
        'NGO/TRUST/Samaj Sewak/CSC': 'heart-handshake',
        'Small Business Advertisements': 'megaphone',
        'Vehicles for Party': 'bus',
        'Shops': 'store'
      };
      const catIcon = catIconMap[selectedHomeCategory] || 'tag';

      filteredSubs.forEach(item => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'subtype-item' + (selectedHomeSubType === item ? ' active' : '');
        btn.innerHTML = `<i data-lucide="${catIcon}" style="width: 14px; height: 14px; flex-shrink: 0;"></i><span>${escapeHtml(item)}</span>`;
        btn.addEventListener('click', () => {
          selectedHomeSubType = item;
          renderHomeDashSubtypes();
          renderHomeDashResults();
        });
        homeDashSubtypes.appendChild(btn);
      });
      if (typeof lucide !== 'undefined') lucide.createIcons();
    };

    const renderHomeDashCategories = () => {
      if (!homeDashCategories) return;
      const categories = Object.keys(BUSINESS_CATEGORIES);
      homeDashCategories.innerHTML = '';

      const catIconMap = {
        'Hand Made Items': 'palette',
        'Building & Constructions': 'hard-hat',
        'Labor Industry': 'factory',
        'Cleaning services': 'sparkles',
        'Electrical & Electrician services': 'zap',
        'Motor Mechanic': 'wrench',
        'Drivers/ Machine Operators': 'car',
        'Farmers': 'sprout',
        'Security Services': 'shield-check',
        'Beauticians': 'scissors',
        'Education': 'graduation-cap',
        'Cultural & Entertainment': 'music',
        'Food Industry': 'utensils',
        'marriages & Party': 'heart',
        'Advocates': 'scale',
        'Medical services': 'heart-pulse',
        'Rental Services': 'key',
        'Makaan Malik ka contact Number': 'home',
        'NGO/TRUST/Samaj Sewak/CSC': 'heart-handshake',
        'Small Business Advertisements': 'megaphone',
        'Vehicles for Party': 'bus',
        'Shops': 'store'
      };

      const allBtn = document.createElement('button');
      allBtn.type = 'button';
      allBtn.className = 'home-dash-cat-btn' + (selectedHomeCategory === 'ALL' ? ' active' : '');
      allBtn.innerHTML = `<span class="home-dash-cat-icon"><i data-lucide="layout-grid" style="width: 16px; height: 16px;"></i></span><span>All Categories (${categories.length})</span>`;
      allBtn.addEventListener('click', () => {
        selectedHomeCategory = 'ALL';
        selectedHomeSubType = '';
        if (homeDashSubSearch) homeDashSubSearch.value = '';
        renderHomeDashCategories();
        renderHomeDashSubtypes();
        renderHomeDashResults();
      });
      homeDashCategories.appendChild(allBtn);

      categories.forEach((cat, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'home-dash-cat-btn' + (selectedHomeCategory === cat ? ' active' : '');
        const iconName = catIconMap[cat] || 'briefcase';
        btn.innerHTML = `<span class="home-dash-cat-icon"><i data-lucide="${iconName}" style="width: 16px; height: 16px;"></i></span><span>${idx + 1}. ${escapeHtml(cat)}</span>`;
        btn.addEventListener('click', () => {
          selectedHomeCategory = cat;
          selectedHomeSubType = '';
          if (homeDashSubSearch) {
            homeDashSubSearch.value = '';
            homeDashSubSearch.placeholder = `Search in ${cat}...`;
          }
          renderHomeDashCategories();
          renderHomeDashSubtypes();
          renderHomeDashResults();
          if (homeDashSubtypeSection) {
            homeDashSubtypeSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
          }
        });
        homeDashCategories.appendChild(btn);
      });
      if (typeof lucide !== 'undefined') lucide.createIcons();
    };

    const openHomeDashboard = async () => {
      homeDashModal.style.display = 'flex';
      document.body.style.overflow = 'hidden';
      renderHomeDashCategories();
      renderHomeDashSubtypes();
      renderHomeDashResults();
      if (typeof lucide !== 'undefined') lucide.createIcons();
      await fetchBusinessesFromAPI();
      renderHomeDashResults();
    };

    const closeHomeDashboard = () => {
      homeDashModal.style.display = 'none';
      document.body.style.overflow = '';
    };

    homeDashBtn.addEventListener('click', openHomeDashboard);
    if (homeDashClose) homeDashClose.addEventListener('click', closeHomeDashboard);
    homeDashModal.addEventListener('click', (e) => {
      if (e.target === homeDashModal) closeHomeDashboard();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && homeDashModal.style.display === 'flex') {
        closeHomeDashboard();
      }
    });

    if (homeDashAllSubBtn) {
      homeDashAllSubBtn.addEventListener('click', () => {
        selectedHomeSubType = '';
        renderHomeDashSubtypes();
        renderHomeDashResults();
      });
    }

    if (homeDashSearch) {
      homeDashSearch.addEventListener('input', renderHomeDashResults);
    }
    if (homeDashSubSearch) {
      homeDashSubSearch.addEventListener('input', renderHomeDashSubtypes);
    }

    window.addEventListener('storage', (e) => {
      if (e.key === 'hathhunar_businesses' && homeDashModal.style.display === 'flex') {
        renderHomeDashResults();
      }
    });
  }

  // 13. User Session (Optional Login - All public features open to visitors)
  const getUserSession = () => {
    try {
      const data = localStorage.getItem('hathhunar_user');
      return data ? JSON.parse(data) : null;
    } catch (e) {
      return null;
    }
  };

  const getGuestOrUserId = () => {
    const user = getUserSession();
    if (user && user.email) return user.email.toLowerCase().trim();
    let guestId = localStorage.getItem('hathhunar_guest_id');
    if (!guestId) {
      guestId = 'guest_' + Date.now() + '_' + Math.random().toString(36).slice(2, 8);
      localStorage.setItem('hathhunar_guest_id', guestId);
    }
    return guestId;
  };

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
          <span style="font-weight: 700; color: #ffffff; font-size: 0.9rem; text-shadow: 0 1px 2px rgba(0,0,0,0.2);">👤 ${escapeHtml(user.name)}</span>
          <button id="btn-user-logout" style="background: rgba(255,255,255,0.16); border: 1px solid rgba(255,255,255,0.45); color: #ffffff; padding: 4px 10px; border-radius: 12px; font-size: 0.78rem; font-weight: 600; cursor: pointer;">Logout</button>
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
      authLi.innerHTML = `<a href="login.html" class="nav-link" style="color: #ffffff; font-weight: 700;">Sign In / Join</a>`;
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
          <h3 style="font-size: 1.2rem; color: var(--text-primary); margin-bottom: 6px;">No Active Brand Posts</h3>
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

    const actorId = getGuestOrUserId();
    const isLikedByUser = actorId && post.likedBy && post.likedBy.includes(actorId);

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
            <div style="font-weight: 700; color: var(--text-primary); font-size: 1rem; line-height: 1.2;">${escapeHtml(post.company)}</div>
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
          <input type="text" class="comment-input" placeholder="Add a comment..." required>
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
    const commentInput = commentForm.querySelector('.comment-input');
    commentForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const text = commentInput.value.trim();
      if (text) {
        handleComment(post._id, text, card);
        commentInput.value = '';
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
    const actorId = getGuestOrUserId();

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
        body: JSON.stringify({ userEmail: actorId })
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
    const authorName = (user && user.name) ? user.name : 'Community Visitor';

    const commentCountElem = cardElem.querySelector('.comment-count');

    try {
      const res = await fetch(`/api/posts/${postId}/comment`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ author: authorName, text })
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

  // 15. Social Media Management & Organic Advertising Packages Modal (services.html)
  const smmCard = document.getElementById('service-card-smm');
  const smmModal = document.getElementById('smm-packages-modal');
  const smmCloseBtn = document.getElementById('smm-modal-close');

  if (smmCard && smmModal) {
    const openSmmModal = () => {
      smmModal.style.display = 'flex';
      document.body.style.overflow = 'hidden';
      if (typeof lucide !== 'undefined') lucide.createIcons();
    };

    const closeSmmModal = () => {
      smmModal.style.display = 'none';
      document.body.style.overflow = '';
    };

    smmCard.addEventListener('click', openSmmModal);
    smmCard.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openSmmModal();
      }
    });

    if (smmCloseBtn) smmCloseBtn.addEventListener('click', closeSmmModal);
    smmModal.addEventListener('click', (e) => {
      if (e.target === smmModal) closeSmmModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && smmModal.style.display === 'flex') {
        closeSmmModal();
      }
    });

    // Three-Option Tab Switching
    const tabBtns = smmModal.querySelectorAll('.smm-tab-btn');
    const panelMgmt = document.getElementById('smm-tab-management');
    const panelOrganic = document.getElementById('smm-tab-organic');
    const panelMeta = document.getElementById('smm-tab-meta');

    tabBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const targetTab = btn.getAttribute('data-smm-tab');
        tabBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        if (panelMgmt) panelMgmt.style.display = targetTab === 'management' ? 'block' : 'none';
        if (panelOrganic) panelOrganic.style.display = targetTab === 'organic' ? 'block' : 'none';
        if (panelMeta) panelMeta.style.display = targetTab === 'meta' ? 'block' : 'none';
      });
    });

    // Clicking anywhere on a package card opens WhatsApp with pre-filled message
    smmModal.querySelectorAll('[data-wa-msg]').forEach(cardEl => {
      cardEl.addEventListener('click', (e) => {
        if (e.target.closest('a')) return; // Let anchor tag handle its own click
        const msg = cardEl.getAttribute('data-wa-msg') || 'Hello HathHunar!';
        window.open(`https://wa.me/918707270409?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
      });
    });
  }

  // 16. Digital Marketing Campaigns (Ad Campaign Setup) Modal (services.html)
  const dmcCard = document.getElementById('service-card-dmc');
  const dmcModal = document.getElementById('dmc-packages-modal');
  const dmcCloseBtn = document.getElementById('dmc-modal-close');

  if (dmcCard && dmcModal) {
    const openDmcModal = () => {
      dmcModal.style.display = 'flex';
      document.body.style.overflow = 'hidden';
      if (typeof lucide !== 'undefined') lucide.createIcons();
    };

    const closeDmcModal = () => {
      dmcModal.style.display = 'none';
      document.body.style.overflow = '';
    };

    dmcCard.addEventListener('click', openDmcModal);
    dmcCard.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openDmcModal();
      }
    });

    if (dmcCloseBtn) dmcCloseBtn.addEventListener('click', closeDmcModal);
    dmcModal.addEventListener('click', (e) => {
      if (e.target === dmcModal) closeDmcModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && dmcModal.style.display === 'flex') {
        closeDmcModal();
      }
    });

    dmcModal.querySelectorAll('[data-wa-msg]').forEach(cardEl => {
      cardEl.addEventListener('click', (e) => {
        if (e.target.closest('a')) return;
        const msg = cardEl.getAttribute('data-wa-msg') || 'Hello HathHunar!';
        window.open(`https://wa.me/918707270409?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
      });
    });
  }

  // 17. Creative Graphic Designing Rate Card Modal (services.html)
  const gdCard = document.getElementById('service-card-gd');
  const gdModal = document.getElementById('gd-packages-modal');
  const gdCloseBtn = document.getElementById('gd-modal-close');

  if (gdCard && gdModal) {
    const openGdModal = () => {
      gdModal.style.display = 'flex';
      document.body.style.overflow = 'hidden';
      if (typeof lucide !== 'undefined') lucide.createIcons();
    };

    const closeGdModal = () => {
      gdModal.style.display = 'none';
      document.body.style.overflow = '';
    };

    gdCard.addEventListener('click', openGdModal);
    gdCard.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openGdModal();
      }
    });

    if (gdCloseBtn) gdCloseBtn.addEventListener('click', closeGdModal);
    gdModal.addEventListener('click', (e) => {
      if (e.target === gdModal) closeGdModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && gdModal.style.display === 'flex') {
        closeGdModal();
      }
    });

    gdModal.querySelectorAll('[data-wa-msg]').forEach(itemEl => {
      itemEl.addEventListener('click', (e) => {
        if (e.target.closest('a')) return;
        const msg = itemEl.getAttribute('data-wa-msg') || 'Hello HathHunar!';
        window.open(`https://wa.me/918707270409?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
      });
    });
  }

  // 18. New Startup Business Package Modal (services.html)
  const startupCard = document.getElementById('service-card-startup');
  const startupModal = document.getElementById('startup-packages-modal');
  const startupCloseBtn = document.getElementById('startup-modal-close');

  if (startupCard && startupModal) {
    const openStartupModal = () => {
      startupModal.style.display = 'flex';
      document.body.style.overflow = 'hidden';
      if (typeof lucide !== 'undefined') lucide.createIcons();
    };

    const closeStartupModal = () => {
      startupModal.style.display = 'none';
      document.body.style.overflow = '';
    };

    startupCard.addEventListener('click', openStartupModal);
    startupCard.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openStartupModal();
      }
    });

    if (startupCloseBtn) startupCloseBtn.addEventListener('click', closeStartupModal);
    startupModal.addEventListener('click', (e) => {
      if (e.target === startupModal) closeStartupModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && startupModal.style.display === 'flex') {
        closeStartupModal();
      }
    });

    startupModal.querySelectorAll('[data-wa-msg]').forEach(itemEl => {
      itemEl.addEventListener('click', (e) => {
        if (e.target.closest('a')) return;
        const msg = itemEl.getAttribute('data-wa-msg') || 'Hello HathHunar!';
        window.open(`https://wa.me/918707270409?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
      });
    });
  }

  // 19. Video Editing Packages Modal (services.html)
  const videoCard = document.getElementById('service-card-video');
  const videoModal = document.getElementById('video-packages-modal');
  const videoCloseBtn = document.getElementById('video-modal-close');

  if (videoCard && videoModal) {
    const openVideoModal = () => {
      videoModal.style.display = 'flex';
      document.body.style.overflow = 'hidden';
      if (typeof lucide !== 'undefined') lucide.createIcons();
    };

    const closeVideoModal = () => {
      videoModal.style.display = 'none';
      document.body.style.overflow = '';
    };

    videoCard.addEventListener('click', openVideoModal);
    videoCard.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openVideoModal();
      }
    });

    if (videoCloseBtn) videoCloseBtn.addEventListener('click', closeVideoModal);
    videoModal.addEventListener('click', (e) => {
      if (e.target === videoModal) closeVideoModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && videoModal.style.display === 'flex') {
        closeVideoModal();
      }
    });

    videoModal.querySelectorAll('[data-wa-msg]').forEach(itemEl => {
      itemEl.addEventListener('click', (e) => {
        if (e.target.closest('a')) return;
        const msg = itemEl.getAttribute('data-wa-msg') || 'Hello HathHunar!';
        window.open(`https://wa.me/918707270409?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
      });
    });
  }

  // 20. GBP Setup & Management (Google My Business Review Services) Modal (services.html)
  const gbpCard = document.getElementById('service-card-gbp');
  const gbpModal = document.getElementById('gbp-packages-modal');
  const gbpCloseBtn = document.getElementById('gbp-modal-close');

  if (gbpCard && gbpModal) {
    const openGbpModal = () => {
      gbpModal.style.display = 'flex';
      document.body.style.overflow = 'hidden';
      if (typeof lucide !== 'undefined') lucide.createIcons();
    };

    const closeGbpModal = () => {
      gbpModal.style.display = 'none';
      document.body.style.overflow = '';
    };

    gbpCard.addEventListener('click', openGbpModal);
    gbpCard.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openGbpModal();
      }
    });

    if (gbpCloseBtn) gbpCloseBtn.addEventListener('click', closeGbpModal);
    gbpModal.addEventListener('click', (e) => {
      if (e.target === gbpModal) closeGbpModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && gbpModal.style.display === 'flex') {
        closeGbpModal();
      }
    });

    gbpModal.querySelectorAll('[data-wa-msg]').forEach(itemEl => {
      itemEl.addEventListener('click', (e) => {
        if (e.target.closest('a')) return;
        const msg = itemEl.getAttribute('data-wa-msg') || 'Hello HathHunar!';
        window.open(`https://wa.me/918707270409?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
      });
    });
  }

  // 21. Website Development Plans Modal (services.html)
  const webCard = document.getElementById('service-card-web');
  const webModal = document.getElementById('web-packages-modal');
  const webCloseBtn = document.getElementById('web-modal-close');

  if (webCard && webModal) {
    const openWebModal = () => {
      webModal.style.display = 'flex';
      document.body.style.overflow = 'hidden';
      if (typeof lucide !== 'undefined') lucide.createIcons();
    };

    const closeWebModal = () => {
      webModal.style.display = 'none';
      document.body.style.overflow = '';
    };

    webCard.addEventListener('click', openWebModal);
    webCard.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openWebModal();
      }
    });

    if (webCloseBtn) webCloseBtn.addEventListener('click', closeWebModal);
    webModal.addEventListener('click', (e) => {
      if (e.target === webModal) closeWebModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && webModal.style.display === 'flex') {
        closeWebModal();
      }
    });

    webModal.querySelectorAll('[data-wa-msg]').forEach(itemEl => {
      itemEl.addEventListener('click', (e) => {
        if (e.target.closest('a')) return;
        const msg = itemEl.getAttribute('data-wa-msg') || 'Hello HathHunar!';
        window.open(`https://wa.me/918707270409?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
      });
    });
  }

  // 22. Logo & Poster Design Modal (services.html)
  const logoCard = document.getElementById('service-card-logo');
  const logoModal = document.getElementById('logo-packages-modal');
  const logoCloseBtn = document.getElementById('logo-modal-close');

  if (logoCard && logoModal) {
    const openLogoModal = () => {
      logoModal.style.display = 'flex';
      document.body.style.overflow = 'hidden';
      if (typeof lucide !== 'undefined') lucide.createIcons();
    };

    const closeLogoModal = () => {
      logoModal.style.display = 'none';
      document.body.style.overflow = '';
    };

    logoCard.addEventListener('click', openLogoModal);
    logoCard.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openLogoModal();
      }
    });

    if (logoCloseBtn) logoCloseBtn.addEventListener('click', closeLogoModal);
    logoModal.addEventListener('click', (e) => {
      if (e.target === logoModal) closeLogoModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && logoModal.style.display === 'flex') {
        closeLogoModal();
      }
    });

    logoModal.querySelectorAll('[data-wa-msg]').forEach(itemEl => {
      itemEl.addEventListener('click', (e) => {
        if (e.target.closest('a')) return;
        const msg = itemEl.getAttribute('data-wa-msg') || 'Hello HathHunar!';
        window.open(`https://wa.me/918707270409?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
      });
    });
  }
});


