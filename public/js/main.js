document.addEventListener('DOMContentLoaded', function() {
    // Mobile Menu Toggle
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    
    if (mobileMenuBtn && navLinks) {
        mobileMenuBtn.addEventListener('click', function() {
            navLinks.classList.toggle('active');
            this.classList.toggle('active');
            document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
        });

        // Close menu when clicking a link
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                mobileMenuBtn.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
    }

    // Header Scroll Effect
    const header = document.querySelector('.header');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Smooth Scroll for Anchor Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // Contact Form Submission
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            const formSuccess = document.querySelector('.form-success');
            const formError = document.querySelector('.form-error');
            
            if (formSuccess) formSuccess.style.display = 'none';
            if (formError) formError.style.display = 'none';
            
            const formData = {
                name: document.getElementById('name').value,
                email: document.getElementById('email').value,
                phone: document.getElementById('phone').value,
                subject: document.getElementById('subject').value,
                message: document.getElementById('message').value
            };
            
            if (!formData.name || !formData.email || !formData.message) {
                if (formError) {
                    formError.textContent = 'Please fill in all required fields.';
                    formError.style.display = 'block';
                }
                return;
            }
            
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(formData.email)) {
                if (formError) {
                    formError.textContent = 'Please enter a valid email address.';
                    formError.style.display = 'block';
                }
                return;
            }
            
            try {
                const response = await fetch('/api/contact', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(formData)
                });
                
                const result = await response.json();
                
                if (response.ok) {
                    if (formSuccess) {
                        formSuccess.textContent = 'Thank you! Your message has been sent successfully.';
                        formSuccess.style.display = 'block';
                    }
                    contactForm.reset();
                } else {
                    throw new Error(result.message || 'Something went wrong.');
                }
            } catch (error) {
                if (formError) {
                    formError.textContent = error.message || 'Failed to send message. Please try again.';
                    formError.style.display = 'block';
                }
            }
        });
    }

    // Load Events from JSON
    const eventsContainer = document.getElementById('eventsContainer');
    
    if (eventsContainer) {
        loadEvents();
    }
    
    async function loadEvents() {
        try {
            const response = await fetch('/api/events');
            const events = await response.json();
            
            if (events && events.length > 0) {
                renderEvents(events);
            }
        } catch (error) {
            console.error('Failed to load events:', error);
        }
    }
    
    function renderEvents(events) {
        const eventsHTML = events.map(event => {
            const date = new Date(event.date);
            const day = date.getDate();
            const month = date.toLocaleString('default', { month: 'short' });
            
            return `
                <div class="event-card">
                    <div class="event-date">
                        <span class="day">${day}</span>
                        <span class="month">${month}</span>
                    </div>
                    <div class="event-info">
                        <h3>${event.title}</h3>
                        <p>${event.description || ''}</p>
                    </div>
                </div>
            `;
        }).join('');
        
        eventsContainer.innerHTML = eventsHTML;
    }

    // Load Service Times from JSON
    const serviceTimesList = document.getElementById('serviceTimesList');
    
    if (serviceTimesList) {
        loadServiceTimes();
    }
    
    async function loadServiceTimes() {
        try {
            const response = await fetch('/api/service-times');
            const serviceTimes = await response.json();
            
            if (serviceTimes && serviceTimes.length > 0) {
                renderServiceTimes(serviceTimes);
            }
        } catch (error) {
            console.error('Failed to load service times:', error);
        }
    }
    
    function renderServiceTimes(serviceTimes) {
        const serviceTimesHTML = serviceTimes.map(time => `
            <li><span>${time.service} (${time.day})</span><span>${time.time}</span></li>
        `).join('');
        
        serviceTimesList.innerHTML = serviceTimesHTML;
    }

    // Scroll Reveal Animation
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
            }
        });
    }, observerOptions);
    
    document.querySelectorAll('.pillar-card, .centre-card, .ministry-card, .event-card, .section-title, .about-preview, .contact-grid, .cestv-content').forEach(el => {
        el.classList.add('scroll-reveal');
        observer.observe(el);
    });

    // YouTube Button
    const youtubeBtn = document.querySelector('.youtube-btn');
    
    if (youtubeBtn) {
        youtubeBtn.addEventListener('click', function(e) {
            e.preventDefault();
            window.open('https://www.youtube.com/@christembassysanctuarychurchmt', '_blank');
        });
    }

    // Parallax effect for hero
    window.addEventListener('scroll', function() {
        const hero = document.querySelector('.hero');
        if (hero) {
            const scrolled = window.pageYOffset;
            hero.style.backgroundPositionY = scrolled * 0.5 + 'px';
        }
    });

    // Counter animation for stats
    function animateCounter(element, target) {
        let current = 0;
        const increment = target / 50;
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                element.textContent = target;
                clearInterval(timer);
            } else {
                element.textContent = Math.floor(current);
            }
        }, 30);
    }
});