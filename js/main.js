document.addEventListener('DOMContentLoaded', () => {
    // 1. Mobile Menu Toggle
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            hamburger.classList.toggle('toggle');
        });
    }

    // 2. Smooth Scrolling
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
                if (navLinks.classList.contains('active')) {
                    navLinks.classList.remove('active');
                    hamburger.classList.remove('toggle');
                }
            }
        });
    });

    // 3. Navbar Scroll Effect
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(5, 5, 5, 0.9)';
            navbar.style.padding = '15px 0';
        } else {
            navbar.style.background = 'transparent';
            navbar.style.padding = '30px 0';
        }
    });

    // 4. Intersection Observer for Animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('in-view');
                observer.unobserve(entry.target); // Only animate once
            }
        });
    }, observerOptions);

    document.querySelectorAll('[data-animate]').forEach(el => {
        observer.observe(el);
    });

    // 5. Custom Cursor (Desktop Only)
    if (window.matchMedia("(min-width: 992px)").matches) {
        const cursor = document.querySelector('.cursor-follower');

        document.addEventListener('mousemove', (e) => {
            cursor.style.left = e.clientX + 'px';
            cursor.style.top = e.clientY + 'px';
        });

        // Hover Effects
        document.querySelectorAll('a, button, .bento-card, .project-item').forEach(el => {
            el.addEventListener('mouseenter', () => {
                cursor.style.transform = 'translate(-50%, -50%) scale(2)';
                cursor.style.background = 'rgba(255, 215, 0, 0.1)';
            });
            el.addEventListener('mouseleave', () => {
                cursor.style.transform = 'translate(-50%, -50%) scale(1)';
                cursor.style.background = 'rgba(255, 215, 0, 0.3)';
            });
        });
    }

    // 6. Service Pre-selection from Articles
    document.querySelectorAll('.btn-architect[data-service]').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const service = btn.dataset.service;
            if (service && quoteWizard) {
                // Pre-set the state
                state.service = service;

                // Update UI: find the choice card and mark it active
                const choiceCards = quoteWizard.querySelectorAll('.choice-card');
                choiceCards.forEach(card => {
                    if (card.dataset.value === service) {
                        card.classList.add('active');
                    } else {
                        card.classList.remove('active');
                    }
                });

                // Move to step 2 (Size)
                setTimeout(() => moveStep(2), 300);
            }
        });
    });

    // 7. Architectural Redesign Special Effects
    // Parallax on Hero Image
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const heroBg = document.querySelector('.hero-layer-video');
        if (heroBg) {
            heroBg.style.transform = `translateY(${scrolled * 0.4}px)`;
        }
    });

    // Hover tilt on Service Panels
    const panels = document.querySelectorAll('.service-panel');
    panels.forEach(panel => {
        panel.addEventListener('mousemove', (e) => {
            const rect = panel.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = (y - centerY) / 15;
            const rotateY = (centerX - x) / 15;

            panel.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
        });

        panel.addEventListener('mouseleave', () => {
            panel.style.transform = `none`;
            if (panel.classList.contains('featured')) {
                panel.style.transform = `scale(1.02)`;
            }
        });
    });

    // 8. Interactive Quote Wizard
    const quoteWizard = document.getElementById('quoteWizard');
    const state = {
        service: 'Residential',
        size: '',
        location: 'Nairobi',
        finish: 'Standard',
        luxury: 'Standard'
    };

    if (quoteWizard) {
        let currentStep = 1;
        const totalSteps = 5;

        const updateProgress = () => {
            const progress = (currentStep / totalSteps) * 100;
            document.getElementById('wizardProgress').style.width = `${progress}%`;
        };

        const showStep = (step) => {
            document.querySelectorAll('.wizard-step').forEach(s => s.classList.remove('active'));
            document.querySelector(`.wizard-step[data-step="${step}"]`).classList.add('active');
            updateProgress();
        };

        // Choice Card Selection
        quoteWizard.querySelectorAll('.choice-card').forEach(card => {
            card.addEventListener('click', () => {
                const parent = card.closest('.choice-grid');
                parent.querySelectorAll('.choice-card').forEach(c => c.classList.remove('active'));
                card.classList.add('active');

                const step = card.closest('.wizard-step').dataset.step;
                if (step == "1") {
                    state.service = card.dataset.value;
                    setTimeout(() => moveStep(2), 300); // Auto-advance from service selection
                } else if (step == "3") {
                    state.location = card.dataset.value;
                    setTimeout(() => moveStep(4), 300); // Auto-advance from location
                }
            });
        });

        // Choice Pill Selection
        quoteWizard.querySelectorAll('.choice-pill').forEach(pill => {
            pill.addEventListener('click', () => {
                const row = pill.closest('.choice-row');
                row.querySelectorAll('.choice-pill').forEach(p => p.classList.remove('active'));
                pill.classList.add('active');

                const param = row.dataset.param;
                state[param] = pill.dataset.value;
            });
        });

        const moveStep = (step) => {
            if (step < 1 || step > totalSteps) return;
            currentStep = step;
            showStep(currentStep);
        };

        // Navigation Buttons
        quoteWizard.querySelectorAll('.btn-wizard.next').forEach(btn => {
            btn.addEventListener('click', () => {
                if (currentStep === 2) {
                    state.size = document.getElementById('projectSize').value;
                    if (!state.size || state.size < 100) {
                        alert('Please enter a valid size (min 100 sqft)');
                        return;
                    }
                }
                moveStep(currentStep + 1);
            });
        });

        quoteWizard.querySelectorAll('.btn-wizard.prev').forEach(btn => {
            btn.addEventListener('click', () => moveStep(currentStep - 1));
        });

        quoteWizard.querySelector('.btn-wizard.restart').addEventListener('click', () => {
            moveStep(1);
            // Reset state
            document.getElementById('projectSize').value = '';
            document.getElementById('estimateResult').classList.add('hidden');
            document.getElementById('quoteLoading').classList.remove('hidden');
        });

        // Calculate Logic
        quoteWizard.querySelector('.btn-wizard.calculate').addEventListener('click', async () => {
            moveStep(5);
            const loading = document.getElementById('quoteLoading');
            const result = document.getElementById('estimateResult');
            const valueDisplay = document.getElementById('quoteValue');

            loading.classList.remove('hidden');
            result.classList.add('hidden');

            try {
                // In a real scenario, this would be a production URL
                // For demonstration, we'll try to reach the local API or fallback to JS logic
                const response = await fetch('http://localhost:8080/calculate-quote', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(state)
                }).catch(() => null);

                let estimate;
                if (response && response.ok) {
                    const data = await response.json();
                    estimate = data.estimate;
                } else {
                    // Fallback logic if API is not reachable
                    console.warn('API not reachable, using fallback JS logic');
                    const baseRates = {
                        Commercial: 60,
                        Residential: 50,
                        Renovation: 35,
                        Electrical: 15,
                        Plumbing: 15,
                        Welding: 20,
                        Interior: 30,
                        Other: 40
                    };
                    const locMults = { Nairobi: 1.0, Coast: 1.15, 'Rift Valley': 1.1, Central: 1.05, Other: 1.2 };
                    const finMults = { Basic: 1.0, Standard: 1.5, Premium: 2.2 };
                    const luxMults = { Standard: 1.0, 'High-end': 1.4, 'Ultra-luxury': 2.0 };

                    estimate = (state.size || 0) * (baseRates[state.service] || 50) * (locMults[state.location] || 1.0) * (finMults[state.finish] || 1.0) * (luxMults[state.luxury] || 1.0);
                }

                // Animate value
                setTimeout(() => {
                    loading.classList.add('hidden');
                    result.classList.remove('hidden');
                    animateValue(valueDisplay, 0, Math.round(estimate), 1500);
                }, 1000);

            } catch (error) {
                console.error('Calculation error:', error);
                loading.innerHTML = '<p>Error calculating estimate. Please try again.</p>';
            }
        });

        function animateValue(obj, start, end, duration) {
            let startTimestamp = null;
            const step = (timestamp) => {
                if (!startTimestamp) startTimestamp = timestamp;
                const progress = Math.min((timestamp - startTimestamp) / duration, 1);
                obj.innerHTML = Math.floor(progress * (end - start) + start).toLocaleString();
                if (progress < 1) {
                    window.requestAnimationFrame(step);
                }
            };
            window.requestAnimationFrame(step);
        }
    }
});

