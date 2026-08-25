document.addEventListener("DOMContentLoaded", () => {
    
    // ==========================================================================
    // INITIALIZATION & CONSTANTS
    // ==========================================================================
    const htmlElement = document.documentElement;
    const bodyElement = document.body;
    
    // ==========================================================================
    // THEME FIXED TO DARK
    // ==========================================================================
    htmlElement.setAttribute("data-theme", "dark");
    localStorage.setItem("theme", "dark");
    if (typeof updateCanvasColors !== "undefined" && updateCanvasColors) {
        updateCanvasColors("dark");
    }

    // ==========================================================================
    // SCROLL PROGRESS BAR
    // ==========================================================================
    const scrollProgress = document.getElementById("scroll-progress");
    
    const updateScrollProgress = () => {
        const totalHeight = bodyElement.scrollHeight - window.innerHeight;
        if (totalHeight > 0) {
            const percentage = (window.scrollY / totalHeight) * 100;
            scrollProgress.style.width = `${percentage}%`;
        }
    };
    
    window.addEventListener("scroll", updateScrollProgress);

    // ==========================================================================
    // CUSTOM CURSOR (Premium Experience)
    // ==========================================================================
    const cursorOutline = document.querySelector(".custom-cursor");
    const cursorDot = document.querySelector(".custom-cursor-dot");
    
    let mouseX = 0, mouseY = 0; // Mouse position
    let outlineX = 0, outlineY = 0; // Circle position with ease
    
    window.addEventListener("mousemove", (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        
        // Immediate update for the tiny center dot
        if (cursorDot) {
            cursorDot.style.left = `${mouseX}px`;
            cursorDot.style.top = `${mouseY}px`;
        }
    });
    
    // Elastic lag animation for outer circle using RequestAnimationFrame
    const animateCursor = () => {
        // Linear interpolation formula: current + (target - current) * easeFactor
        outlineX += (mouseX - outlineX) * 0.15;
        outlineY += (mouseY - outlineY) * 0.15;
        
        if (cursorOutline) {
            cursorOutline.style.left = `${outlineX}px`;
            cursorOutline.style.top = `${outlineY}px`;
        }
        
        requestAnimationFrame(animateCursor);
    };
    animateCursor();

    // Hover effect class switches
    const interactiveElements = document.querySelectorAll("a, button, input, textarea, .project-card, .filter-btn, .social-icon");
    interactiveElements.forEach(el => {
        el.addEventListener("mouseenter", () => {
            cursorOutline.classList.add("hover");
        });
        el.addEventListener("mouseleave", () => {
            cursorOutline.classList.remove("hover");
        });
    });

    // Click effect
    window.addEventListener("mousedown", () => {
        cursorOutline.classList.add("click");
    });
    window.addEventListener("mouseup", () => {
        cursorOutline.classList.remove("click");
    });

    // Hide custom cursor on mouse leave window
    document.addEventListener("mouseleave", () => {
        if (cursorOutline && cursorDot) {
            cursorOutline.style.opacity = "0";
            cursorDot.style.opacity = "0";
        }
    });
    document.addEventListener("mouseenter", () => {
        if (cursorOutline && cursorDot) {
            cursorOutline.style.opacity = "1";
            cursorDot.style.opacity = "1";
        }
    });

    // ==========================================================================
    // HERO TYPING ANIMATION
    // ==========================================================================
    const typedTextSpan = document.getElementById("typed-text");
    const phrases = ["Modern Web Apps", "Creative Interfaces", "Clean Solutions", "Interactive UIs"];
    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;
    
    const typePhrase = () => {
        const currentPhrase = phrases[phraseIndex];
        
        if (isDeleting) {
            typedTextSpan.textContent = currentPhrase.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 50; // Faster deleting
        } else {
            typedTextSpan.textContent = currentPhrase.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 120; // Natural typing speed
        }
        
        // Handling transition points
        if (!isDeleting && charIndex === currentPhrase.length) {
            isDeleting = true;
            typingSpeed = 1500; // Pause at full phrase
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            phraseIndex = (phraseIndex + 1) % phrases.length;
            typingSpeed = 500; // Small pause before writing next
        }
        
        setTimeout(typePhrase, typingSpeed);
    };
    
    if (typedTextSpan) {
        setTimeout(typePhrase, 1000);
    }

    // ==========================================================================
    // BACKGROUND PARTICLES CANVAS
    // ==========================================================================
    const canvas = document.getElementById("particles-canvas");
    const ctx = canvas.getContext("2d");
    let particlesArray = [];
    let particleColor = "rgba(99, 102, 241, 0.15)";
    let particleConnectionColor = "rgba(99, 102, 241, 0.04)";
    
    updateCanvasColors = (theme) => {
        if (theme === "dark") {
            particleColor = "rgba(99, 102, 241, 0.18)";
            particleConnectionColor = "rgba(99, 102, 241, 0.04)";
        } else {
            particleColor = "rgba(79, 70, 229, 0.12)";
            particleConnectionColor = "rgba(79, 70, 229, 0.03)";
        }
    };
    updateCanvasColors(htmlElement.getAttribute("data-theme"));

    // Resize canvas
    const resizeCanvas = () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        initParticles();
    };

    // Particle constructor
    class Particle {
        constructor(x, y, directionX, directionY, size, color) {
            this.x = x;
            this.y = y;
            this.directionX = directionX;
            this.directionY = directionY;
            this.size = size;
            this.color = color;
        }
        // Draw particle
        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2, false);
            ctx.fillStyle = this.color;
            ctx.fill();
        }
        // Update particle physics
        update() {
            // Bounce off boundaries
            if (this.x > canvas.width || this.x < 0) {
                this.directionX = -this.directionX;
            }
            if (this.y > canvas.height || this.y < 0) {
                this.directionY = -this.directionY;
            }

            // Mouse interact repel (optional light dynamic)
            let dx = mouseX - this.x;
            let dy = mouseY - this.y;
            let distance = Math.sqrt(dx * dx + dy * dy);
            if (distance < 120) {
                if (mouseX < this.x && this.x < canvas.width - this.size * 10) {
                    this.x += 2;
                }
                if (mouseX > this.x && this.x > this.size * 10) {
                    this.x -= 2;
                }
                if (mouseY < this.y && this.y < canvas.height - this.size * 10) {
                    this.y += 2;
                }
                if (mouseY > this.y && this.y > this.size * 10) {
                    this.y -= 2;
                }
            }

            this.x += this.directionX * 0.7;
            this.y += this.directionY * 0.7;
            this.draw();
        }
    }

    const initParticles = () => {
        particlesArray = [];
        let numberOfParticles = Math.min((canvas.width * canvas.height) / 9000, 100);
        for (let i = 0; i < numberOfParticles; i++) {
            let size = Math.random() * 3 + 1.5;
            let x = Math.random() * (innerWidth - size * 2) + size;
            let y = Math.random() * (innerHeight - size * 2) + size;
            let directionX = Math.random() * 2 - 1;
            let directionY = Math.random() * 2 - 1;
            
            particlesArray.push(new Particle(x, y, directionX, directionY, size, particleColor));
        }
    };

    // Draw lines between close particles
    const connectParticles = () => {
        let opacityValue = 1;
        for (let a = 0; a < particlesArray.length; a++) {
            for (let b = a; b < particlesArray.length; b++) {
                let dx = particlesArray[a].x - particlesArray[b].x;
                let dy = particlesArray[a].y - particlesArray[b].y;
                let distance = Math.sqrt(dx * dx + dy * dy);
                
                if (distance < 130) {
                    ctx.strokeStyle = particleConnectionColor;
                    ctx.lineWidth = 1;
                    ctx.beginPath();
                    ctx.moveTo(particlesArray[a].x, particlesArray[a].y);
                    ctx.lineTo(particlesArray[b].x, particlesArray[b].y);
                    ctx.stroke();
                }
            }
        }
    };

    // Render loop
    const animateParticles = () => {
        ctx.clearRect(0, 0, innerWidth, innerHeight);
        for (let i = 0; i < particlesArray.length; i++) {
            particlesArray[i].color = particleColor; // keep theme dynamic
            particlesArray[i].update();
        }
        connectParticles();
        requestAnimationFrame(animateParticles);
    };

    window.addEventListener("resize", () => {
        resizeCanvas();
    });

    if (canvas) {
        resizeCanvas();
        animateParticles();
    }

    // ==========================================================================
    // STICKY HEADER & ACTIVE SECTION NAV TRACKER
    // ==========================================================================
    const header = document.querySelector(".header");
    const sections = document.querySelectorAll("section");
    const navLinks = document.querySelectorAll(".nav-link");
    
    const handleScrollEffects = () => {
        // Sticky Header scroll add class
        if (window.scrollY > 50) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }
        
        // Highlight menu links matching viewport
        let currentSectionId = "";
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120; // header height offset
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute("id");
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove("active");
            if (link.getAttribute("href") === `#${currentSectionId}`) {
                link.classList.add("active");
            }
        });
    };
    
    window.addEventListener("scroll", handleScrollEffects);
    handleScrollEffects(); // run initially

    // ==========================================================================
    // MOBILE NAVIGATION TOGGLE
    // ==========================================================================
    const mobileToggle = document.getElementById("mobile-toggle");
    const navMenu = document.getElementById("nav-menu");
    
    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener("click", () => {
            mobileToggle.classList.toggle("open");
            navMenu.classList.toggle("open");
        });
        
        // Close menu on navigation link clicks
        navLinks.forEach(link => {
            link.addEventListener("click", () => {
                mobileToggle.classList.remove("open");
                navMenu.classList.remove("open");
            });
        });
    }

    // ==========================================================================
    // PROJECTS GRID FILTERING
    // ==========================================================================
    const filterButtons = document.querySelectorAll(".filter-btn");
    const projectCards = document.querySelectorAll(".project-card");
    
    filterButtons.forEach(button => {
        button.addEventListener("click", () => {
            // Remove active classes
            filterButtons.forEach(btn => btn.classList.remove("active"));
            button.classList.add("active");
            
            const filterValue = button.getAttribute("data-filter");
            
            projectCards.forEach(card => {
                const category = card.getAttribute("data-category");
                
                // Add animate fade-out
                card.style.opacity = "0";
                card.style.transform = "scale(0.9) translateY(15px)";
                
                setTimeout(() => {
                    if (filterValue === "all" || category === filterValue) {
                        card.classList.remove("hide");
                        // Animate fade-in
                        setTimeout(() => {
                            card.style.opacity = "1";
                            card.style.transform = "scale(1) translateY(0)";
                        }, 50);
                    } else {
                        card.classList.add("hide");
                    }
                }, 300);
            });
        });
    });

    // ==========================================================================
    // SCROLL REVEAL INTERSECTION OBSERVER
    // ==========================================================================
    const revealElements = document.querySelectorAll(".reveal-up, .reveal-left, .reveal-right");
    const skillsProgressBars = document.querySelectorAll(".skill-progress-bar");
    
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("reveal-active");
                observer.unobserve(entry.target); // Trigger once
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: "0px 0px -40px 0px"
    });
    
    revealElements.forEach(el => revealObserver.observe(el));

    // Special observer for skill progress bars to fill on view
    const skillsObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const bar = entry.target;
                const targetWidth = bar.style.width; // Grab specified style percentage
                bar.style.width = "0%"; // Reset to zero initially
                
                // Triggers visual slide filling
                setTimeout(() => {
                    bar.style.width = targetWidth;
                }, 100);
                
                observer.unobserve(bar);
            }
        });
    }, { threshold: 0.5 });

    skillsProgressBars.forEach(bar => skillsObserver.observe(bar));

    // ==========================================================================
    // GSAP HERO TRANSITIONS (Micro Interaction Polish)
    // ==========================================================================
    if (typeof gsap !== "undefined") {
        // Initial pageload sequence
        const tl = gsap.timeline({ defaults: { ease: "power3.out", duration: 1 } });
        
        tl.from(".header", { y: -80, opacity: 0, duration: 0.8 })
          .from(".hero-content .badge", { opacity: 0, scale: 0.8, duration: 0.5 })
          .from(".hero-title", { y: 30, opacity: 0 }, "-=0.3")
          .from(".hero-subtitle", { y: 20, opacity: 0 }, "-=0.4")
          .from(".hero-description", { y: 20, opacity: 0 }, "-=0.4")
          .from(".hero-cta", { y: 20, opacity: 0 }, "-=0.4")
          .from(".hero-socials .social-icon", { y: 15, opacity: 0, stagger: 0.1 }, "-=0.4")
          .from(".hero-visual", { scale: 0.9, opacity: 0, duration: 1.2 }, "-=1")
          .from(".floating-card", { y: 30, opacity: 0, stagger: 0.2 }, "-=0.6");
    }

    // ==========================================================================
    // CONTACT FORM VALIDATION & CONFETTI TRIGGER
    // ==========================================================================
    const contactForm = document.getElementById("contact-form");
    const nameInput = document.getElementById("form-name");
    const emailInput = document.getElementById("form-email");
    const subjectInput = document.getElementById("form-subject");
    const messageInput = document.getElementById("form-message");
    const submitBtn = document.getElementById("btn-submit");
    const successCard = document.getElementById("form-success-card");
    const resetFormBtn = document.getElementById("btn-reset-form");
    
    // Check validation on field inputs
    const validateField = (inputElement) => {
        const formGroup = inputElement.parentElement;
        let isValid = true;
        
        if (inputElement.type === "email") {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            isValid = emailRegex.test(inputElement.value.trim());
        } else {
            isValid = inputElement.value.trim() !== "";
        }
        
        if (isValid) {
            formGroup.classList.remove("invalid");
        } else {
            formGroup.classList.add("invalid");
        }
        
        return isValid;
    };
    
    // Add real-time change triggers for errors
    [nameInput, emailInput, subjectInput, messageInput].forEach(input => {
        input.addEventListener("input", () => {
            if (input.parentElement.classList.contains("invalid")) {
                validateField(input);
            }
        });
        input.addEventListener("blur", () => {
            if (input.value.trim() !== "") {
                validateField(input);
            }
        });
    });

    if (contactForm) {
        contactForm.addEventListener("submit", (e) => {
            e.preventDefault();
            
            const isNameValid = validateField(nameInput);
            const isEmailValid = validateField(emailInput);
            const isSubjectValid = validateField(subjectInput);
            const isMessageValid = validateField(messageInput);
            
            if (isNameValid && isEmailValid && isSubjectValid && isMessageValid) {
                submitBtn.disabled = true;
                submitBtn.querySelector(".btn-text").style.opacity = "0.9";
                submitBtn.querySelector(".send-icon").style.opacity = "1";
                
                setTimeout(() => {
                    submitBtn.disabled = false;
                    submitBtn.querySelector(".btn-text").style.opacity = "1";
                    submitBtn.querySelector(".send-icon").style.opacity = "1";
                    
                    contactForm.classList.add("hide");
                    successCard.classList.remove("hide");
                    
                    triggerConfetti();
                }, 1500);
            }
        });
    }

    if (resetFormBtn) {
        resetFormBtn.addEventListener("click", () => {
            // Reset input values
            contactForm.reset();
            // Clear floating labels style states by removing populated inputs status
            [nameInput, emailInput, subjectInput, messageInput].forEach(input => {
                input.parentElement.classList.remove("invalid");
            });
            // Show form, hide card
            successCard.classList.add("hide");
            contactForm.classList.remove("hide");
        });
    }
    
    // Confetti generator function using Canvas Confetti Library
    const triggerConfetti = () => {
        if (typeof confetti !== "undefined") {
            const duration = 3 * 1000;
            const end = Date.now() + duration;

            (function frame() {
                // Confetti particles launched from both sides
                confetti({
                    particleCount: 3,
                    angle: 60,
                    spread: 55,
                    origin: { x: 0, y: 0.8 },
                    colors: ["#6366f1", "#a855f7", "#818cf8"]
                });
                confetti({
                    particleCount: 3,
                    angle: 120,
                    spread: 55,
                    origin: { x: 1, y: 0.8 },
                    colors: ["#6366f1", "#a855f7", "#818cf8"]
                });

                if (Date.now() < end) {
                    requestAnimationFrame(frame);
                }
            }());
        }
    };
});
