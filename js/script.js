document.addEventListener('DOMContentLoaded', () => {
    
    // --- Sticky Header Scroll Effect ---
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // --- Responsive Navigation Drawer ---
    const menuToggle = document.getElementById('menu-toggle');
    const mobileDrawer = document.getElementById('mobile-drawer');
    const drawerOverlay = document.getElementById('drawer-overlay');
    const drawerClose = document.getElementById('drawer-close');
    const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');
    const drawerCtaBtn = document.getElementById('drawer-cta-btn');

    function openDrawer() {
        mobileDrawer.classList.add('open');
        drawerOverlay.classList.add('active');
        document.body.style.overflow = 'hidden'; // Prevent background scrolling
    }

    function closeDrawer() {
        mobileDrawer.classList.remove('open');
        drawerOverlay.classList.remove('active');
        document.body.style.overflow = ''; // Restore background scrolling
    }

    menuToggle.addEventListener('click', openDrawer);
    drawerClose.addEventListener('click', closeDrawer);
    drawerOverlay.addEventListener('click', closeDrawer);
    drawerCtaBtn.addEventListener('click', closeDrawer);

    // Close mobile drawer when clicking any nav link
    mobileNavLinks.forEach(link => {
        link.addEventListener('click', closeDrawer);
    });

    // --- Smooth Scrolling for Navigation Links ---
    const allLinks = document.querySelectorAll('a[href^="#"]');
    allLinks.forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                const headerOffset = navbar.offsetHeight + 10;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // --- Date Picker: Set minimum date to today ---
    const dateInputs = [
        document.getElementById('form-date'),
        document.getElementById('c-date'),
        document.getElementById('m-date')
    ];
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const day = String(today.getDate()).padStart(2, '0');
    const minDateStr = `${year}-${month}-${day}`;
    
    dateInputs.forEach(input => {
        if (input) {
            input.min = minDateStr;
        }
    });

    // --- Lead Generation Form Interactive Validation ---
    const form = document.getElementById('hero-lead-form');
    const formFeedback = document.getElementById('form-feedback');

    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault(); // Prevent standard page refresh
            
            // Clean prior state
            formFeedback.className = 'form-message';
            formFeedback.style.display = 'none';
            formFeedback.textContent = '';

            // Fields retrieval
            const name = document.getElementById('form-name').value.trim();
            const phone = document.getElementById('form-phone').value.trim();
            const email = document.getElementById('form-email').value.trim();
            const travelDate = document.getElementById('form-date').value;
            const people = document.getElementById('form-people').value;

            // Form validation checks
            if (name.length < 3) {
                showFeedback('Please enter your full name (minimum 3 characters).', 'error');
                return;
            }

            // Simple 10-digit mobile check
            const phoneRegex = /^[6-9]\d{9}$/;
            if (!phoneRegex.test(phone)) {
                showFeedback('Please enter a valid 10-digit Indian mobile number (starting with 6-9).', 'error');
                return;
            }

            // Simple email validation regex
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                showFeedback('Please enter a valid email address.', 'error');
                return;
            }

            if (!travelDate) {
                showFeedback('Please select a preferred travel date.', 'error');
                return;
            }

            if (!people) {
                showFeedback('Please select the number of persons traveling.', 'error');
                return;
            }

            // If passes validation, execute real AJAX submission
            const submitBtn = document.getElementById('form-submit-btn');
            const originalBtnText = submitBtn.innerHTML;
            
            submitBtn.disabled = true;
            submitBtn.innerHTML = 'PROCESSING ENQUIRY...';

            const formData = new FormData(form);
            formData.append('ajax', '1');

            fetch('send-inquiry.php', {
                method: 'POST',
                body: formData
            })
            .then(response => response.json())
            .then(data => {
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalBtnText;

                if (data.status === 'success') {
                    form.reset();
                    showFeedback('🎉 Quote requested successfully! Redirecting...', 'success');
                    setTimeout(() => {
                        window.location.href = 'thank-you.html';
                    }, 1000);
                } else {
                    showFeedback(data.message || 'An error occurred. Please try again.', 'error');
                }
            })
            .catch(error => {
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalBtnText;
                showFeedback('Network error. Submitting request...', 'error');
                setTimeout(() => {
                    form.submit();
                }, 1500);
            });
        });
    }

    // --- Contact Section Overlay Form Interactive Validation ---
    const contactForm = document.getElementById('contact-section-lead-form');
    const contactFormFeedback = document.getElementById('contact-form-feedback');

    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Clean prior state
            contactFormFeedback.className = 'form-message';
            contactFormFeedback.style.display = 'none';
            contactFormFeedback.textContent = '';

            const name = document.getElementById('c-name').value.trim();
            const phone = document.getElementById('c-phone').value.trim();
            const email = document.getElementById('c-email').value.trim();
            const travelDate = document.getElementById('c-date').value;
            const people = document.getElementById('c-people').value;

            if (name.length < 3) {
                showContactFeedback('Please enter your full name (minimum 3 characters).', 'error');
                return;
            }

            const phoneRegex = /^[6-9]\d{9}$/;
            if (!phoneRegex.test(phone)) {
                showContactFeedback('Please enter a valid 10-digit Indian mobile number.', 'error');
                return;
            }

            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                showContactFeedback('Please enter a valid email address.', 'error');
                return;
            }

            if (!travelDate) {
                showContactFeedback('Please select a preferred travel date.', 'error');
                return;
            }

            if (!people) {
                showContactFeedback('Please select the number of persons traveling.', 'error');
                return;
            }

            const submitBtn = document.getElementById('c-submit-btn');
            const originalBtnText = submitBtn.innerHTML;
            
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<span>SENDING QUERY...</span>';

            const formData = new FormData(contactForm);
            formData.append('ajax', '1');

            fetch('send-inquiry.php', {
                method: 'POST',
                body: formData
            })
            .then(response => response.json())
            .then(data => {
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalBtnText;

                if (data.status === 'success') {
                    contactForm.reset();
                    showContactFeedback('🎉 Enquiry submitted successfully! Redirecting...', 'success');
                    setTimeout(() => {
                        window.location.href = 'thank-you.html';
                    }, 1000);
                } else {
                    showContactFeedback(data.message || 'An error occurred. Please try again.', 'error');
                }
            })
            .catch(error => {
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalBtnText;
                showContactFeedback('Network error. Submitting enquiry...', 'error');
                setTimeout(() => {
                    contactForm.submit();
                }, 1500);
            });
        });

        function showContactFeedback(message, type) {
            contactFormFeedback.textContent = message;
            contactFormFeedback.className = `form-message ${type}`;
            contactFormFeedback.style.display = 'block';
        }
    }

    // --- Scroll To Top Widget Functionality ---
    const scrollToTopBtn = document.getElementById('scroll-to-top');
    if (scrollToTopBtn) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 300) {
                scrollToTopBtn.classList.add('show');
            } else {
                scrollToTopBtn.classList.remove('show');
            }
        });

        scrollToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // --- Quick Enquiry Modal Interactive Controls ---
    const modal = document.getElementById('enquiry-modal');
    const modalCloseBtn = document.getElementById('modal-close-btn');
    const modalPackageName = document.getElementById('modal-package-name');
    const modalForm = document.getElementById('modal-enquiry-form');
    const modalFormFeedback = document.getElementById('modal-form-feedback');

    const enquireButtons = document.querySelectorAll('.btn-enquire, #nav-cta-btn, #drawer-cta-btn, .sticky-left-enquiry');
    enquireButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            
            // pre-populate package title dynamically
            let packageName = "your dream trip";
            const card = btn.closest('.package-card');
            if (card) {
                const titleEl = card.querySelector('.package-title');
                if (titleEl) {
                    packageName = titleEl.textContent.trim();
                }
            } else if (btn.id === 'nav-cta-btn' || btn.id === 'drawer-cta-btn' || btn.id === 'left-sticky-enquiry') {
                packageName = "Shimla & Manali Tour";
            }
            
            if (modalPackageName) {
                modalPackageName.textContent = packageName;
            }

            const modalPackageInput = document.getElementById('m-package');
            if (modalPackageInput) {
                modalPackageInput.value = packageName;
            }
            
            if (modal) {
                modal.classList.add('active');
                document.body.style.overflow = 'hidden'; // Lock background scrolling
            }
        });
    });

    function closeModal() {
        if (modal) {
            modal.classList.remove('active');
            document.body.style.overflow = ''; // Restore background scroll
        }
        if (modalForm) {
            modalForm.reset();
        }
        if (modalFormFeedback) {
            modalFormFeedback.style.display = 'none';
        }
    }

    if (modalCloseBtn) {
        modalCloseBtn.addEventListener('click', closeModal);
    }
    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                closeModal();
            }
        });
    }

    if (modalForm) {
        modalForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            if (modalFormFeedback) {
                modalFormFeedback.className = 'form-message';
                modalFormFeedback.style.display = 'none';
                modalFormFeedback.textContent = '';
            }
            
            const name = document.getElementById('m-name').value.trim();
            const phone = document.getElementById('m-phone').value.trim();
            const email = document.getElementById('m-email').value.trim();
            const travelDate = document.getElementById('m-date').value;
            const people = document.getElementById('m-people').value;
            
            if (name.length < 3) {
                showModalFeedback('Please enter your full name (minimum 3 characters).', 'error');
                return;
            }
            
            const phoneRegex = /^[6-9]\d{9}$/;
            if (!phoneRegex.test(phone)) {
                showModalFeedback('Please enter a valid 10-digit Indian mobile number.', 'error');
                return;
            }

            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                showModalFeedback('Please enter a valid email address.', 'error');
                return;
            }

            if (!travelDate) {
                showModalFeedback('Please select a preferred travel date.', 'error');
                return;
            }

            if (!people) {
                showModalFeedback('Please select the number of persons traveling.', 'error');
                return;
            }
            
            const submitBtn = document.getElementById('m-submit-btn');
            const originalText = submitBtn.innerHTML;
            submitBtn.disabled = true;
            submitBtn.innerHTML = 'PROCESSING...';

            const formData = new FormData(modalForm);
            formData.append('ajax', '1');

            fetch('send-inquiry.php', {
                method: 'POST',
                body: formData
            })
            .then(response => response.json())
            .then(data => {
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalText;

                if (data.status === 'success') {
                    modalForm.reset();
                    showModalFeedback('🎉 Quote requested successfully! Redirecting...', 'success');
                    setTimeout(() => {
                        closeModal();
                        window.location.href = 'thank-you.html';
                    }, 1000);
                } else {
                    showModalFeedback(data.message || 'An error occurred. Please try again.', 'error');
                }
            })
            .catch(error => {
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalText;
                showModalFeedback('Network error. Submitting request...', 'error');
                setTimeout(() => {
                    modalForm.submit();
                }, 1500);
            });
        });
    }

    function showModalFeedback(message, type) {
        if (modalFormFeedback) {
            modalFormFeedback.textContent = message;
            modalFormFeedback.className = `form-message ${type}`;
            modalFormFeedback.style.display = 'block';
        }
    }

    function showFeedback(message, type) {
        formFeedback.textContent = message;
        formFeedback.className = `form-message ${type}`;
        formFeedback.style.display = 'block';
    }

    // --- FAQ Accordion Interactive Toggle ---
    const faqTriggers = document.querySelectorAll('.faq-trigger');
    faqTriggers.forEach(trigger => {
        trigger.addEventListener('click', () => {
            const currentItem = trigger.closest('.faq-item');
            const isActive = currentItem.classList.contains('active');
            
            // Close all items
            document.querySelectorAll('.faq-item').forEach(item => {
                item.classList.remove('active');
                item.querySelector('.faq-trigger').setAttribute('aria-expanded', 'false');
            });
            
            // Toggle clicked item
            if (!isActive) {
                currentItem.classList.add('active');
                trigger.setAttribute('aria-expanded', 'true');
            }
        });
    });
});
