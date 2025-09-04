// Smooth scrolling for navigation links
document.addEventListener('DOMContentLoaded', function() {
    // Smooth scroll to sections
    const navLinks = document.querySelectorAll('a[href^="#"]');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Typewriter effect
    const typewriterElement = document.querySelector('.typewriter');
    if (typewriterElement) {
        const text = typewriterElement.textContent;
        typewriterElement.textContent = '';
        
        let index = 0;
        function typeWriter() {
            if (index < text.length) {
                typewriterElement.textContent += text.charAt(index);
                index++;
                setTimeout(typeWriter, 100);
            }
        }
        
        // Start typing after a delay
        setTimeout(typeWriter, 1000);
    }

    // Intersection Observer for scroll animations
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

    // Observe skill categories and project cards
    const animatedElements = document.querySelectorAll('.skill-category, .project-card');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    // Add hover effects to skill items
    const skillItems = document.querySelectorAll('.skill-item');
    skillItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.05) rotate(2deg)';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1) rotate(0deg)';
        });
    });

    // Dynamic background particles effect
    function createParticle() {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.cssText = `
            position: fixed;
            width: 4px;
            height: 4px;
            background: var(--accent-color);
            border-radius: 50%;
            pointer-events: none;
            opacity: 0.6;
            z-index: -1;
            animation: float 6s linear infinite;
        `;
        
        particle.style.left = Math.random() * window.innerWidth + 'px';
        particle.style.top = window.innerHeight + 'px';
        
        document.body.appendChild(particle);
        
        setTimeout(() => {
            particle.remove();
        }, 6000);
    }

    // Add CSS for particle animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes float {
            0% {
                transform: translateY(0) rotate(0deg);
                opacity: 0;
            }
            10% {
                opacity: 0.6;
            }
            90% {
                opacity: 0.6;
            }
            100% {
                transform: translateY(-100vh) rotate(360deg);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);

    // Create particles periodically
    setInterval(createParticle, 3000);

    // Add click effect to social links
    const socialLinks = document.querySelectorAll('.social-link');
    socialLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // Create ripple effect
            const ripple = document.createElement('span');
            ripple.style.cssText = `
                position: absolute;
                border-radius: 50%;
                background: rgba(0, 255, 136, 0.6);
                transform: scale(0);
                animation: ripple 0.6s linear;
                pointer-events: none;
            `;
            
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = (e.clientX - rect.left - size / 2) + 'px';
            ripple.style.top = (e.clientY - rect.top - size / 2) + 'px';
            
            this.style.position = 'relative';
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });

    // Add ripple animation CSS
    const rippleStyle = document.createElement('style');
    rippleStyle.textContent = `
        @keyframes ripple {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(rippleStyle);

    // Add scroll progress indicator
    const progressBar = document.createElement('div');
    progressBar.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 0%;
        height: 3px;
        background: linear-gradient(90deg, var(--accent-color), #667eea);
        z-index: 1000;
        transition: width 0.1s ease;
    `;
    document.body.appendChild(progressBar);

    window.addEventListener('scroll', () => {
        const scrollTop = window.pageYOffset;
        const docHeight = document.body.offsetHeight - window.innerHeight;
        const scrollPercent = (scrollTop / docHeight) * 100;
        progressBar.style.width = scrollPercent + '%';
    });

    // Add loading animation
    const loader = document.createElement('div');
    loader.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: var(--primary-color);
        display: flex;
        justify-content: center;
        align-items: center;
        z-index: 9999;
        transition: opacity 0.5s ease;
    `;
    
    loader.innerHTML = `
        <div style="
            width: 50px;
            height: 50px;
            border: 3px solid var(--border-color);
            border-top: 3px solid var(--accent-color);
            border-radius: 50%;
            animation: spin 1s linear infinite;
        "></div>
    `;
    
    const spinStyle = document.createElement('style');
    spinStyle.textContent = `
        @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
        }
    `;
    document.head.appendChild(spinStyle);
    
    document.body.appendChild(loader);
    
    // Hide loader after page loads
    window.addEventListener('load', () => {
        setTimeout(() => {
            loader.style.opacity = '0';
            setTimeout(() => {
                loader.remove();
            }, 500);
        }, 1000);
    });

    // Project Carousel Functionality
    const projectCarouselTrack = document.getElementById('projectCarouselTrack');
    const projectSlides = document.querySelectorAll('.project-slide');
    const projectPrevBtn = document.getElementById('projectPrevBtn');
    const projectNextBtn = document.getElementById('projectNextBtn');
    const projectIndicators = document.querySelectorAll('#projectCarouselIndicators .indicator');
    
    let currentProjectSlide = 0;
    const totalProjectSlides = projectSlides.length;
    
    // Function to update project carousel position
    function updateProjectCarousel() {
        const translateX = -currentProjectSlide * (100 / totalProjectSlides);
        projectCarouselTrack.style.transform = `translateX(${translateX}%)`;
        
        // Update active slide
        projectSlides.forEach((slide, index) => {
            slide.classList.toggle('active', index === currentProjectSlide);
        });
        
        // Update active indicator
        projectIndicators.forEach((indicator, index) => {
            indicator.classList.toggle('active', index === currentProjectSlide);
        });
    }
    
    // Next slide function
    function nextProjectSlide() {
        currentProjectSlide = (currentProjectSlide + 1) % totalProjectSlides;
        updateProjectCarousel();
    }
    
    // Previous slide function
    function prevProjectSlide() {
        currentProjectSlide = (currentProjectSlide - 1 + totalProjectSlides) % totalProjectSlides;
        updateProjectCarousel();
    }
    
    // Go to specific slide
    function goToProjectSlide(slideIndex) {
        currentProjectSlide = slideIndex;
        updateProjectCarousel();
    }
    
    // Event listeners for navigation buttons
    if (projectNextBtn && projectPrevBtn) {
        projectNextBtn.addEventListener('click', nextProjectSlide);
        projectPrevBtn.addEventListener('click', prevProjectSlide);
    }
    
    // Event listeners for indicators
    projectIndicators.forEach((indicator, index) => {
        indicator.addEventListener('click', () => goToProjectSlide(index));
    });
    
    // Auto-play project carousel
    let projectAutoPlayInterval = setInterval(nextProjectSlide, 6000);
    
    // Pause auto-play on hover
    const projectCarouselContainer = document.querySelector('.project-carousel .carousel-container');
    if (projectCarouselContainer) {
        projectCarouselContainer.addEventListener('mouseenter', () => {
            clearInterval(projectAutoPlayInterval);
        });
        
        projectCarouselContainer.addEventListener('mouseleave', () => {
            projectAutoPlayInterval = setInterval(nextProjectSlide, 6000);
        });
    }
    
    // Keyboard navigation for project carousel
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') {
            prevProjectSlide();
        } else if (e.key === 'ArrowRight') {
            nextProjectSlide();
        }
    });
    
    // Touch/Swipe support for mobile
    let startX = 0;
    let endX = 0;
    
    if (projectCarouselContainer) {
        projectCarouselContainer.addEventListener('touchstart', (e) => {
            startX = e.touches[0].clientX;
        });
        
        projectCarouselContainer.addEventListener('touchend', (e) => {
            endX = e.changedTouches[0].clientX;
            handleProjectSwipe();
        });
    }
    
    function handleProjectSwipe() {
        const swipeThreshold = 50;
        const swipeDistance = startX - endX;
        
        if (Math.abs(swipeDistance) > swipeThreshold) {
            if (swipeDistance > 0) {
                nextProjectSlide(); // Swipe left - next slide
            } else {
                prevProjectSlide(); // Swipe right - previous slide
            }
        }
    }
    
    // Initialize project carousel
    updateProjectCarousel();
    
    // Add project carousel slide animations with Intersection Observer
    const projectCarouselObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const slides = entry.target.querySelectorAll('.project-slide');
                slides.forEach((slide, index) => {
                    slide.style.animationDelay = `${index * 0.2}s`;
                    slide.classList.add('project-carousel-animate');
                });
            }
        });
    }, { threshold: 0.3 });
    
    if (projectCarouselContainer) {
        projectCarouselObserver.observe(projectCarouselContainer);
    }
    
    // Add CSS for project carousel animations
    const projectCarouselAnimationStyle = document.createElement('style');
    projectCarouselAnimationStyle.textContent = `
        .project-carousel-animate {
            animation: projectCarouselSlideIn 1s ease-out forwards;
        }
        
        @keyframes projectCarouselSlideIn {
            from {
                opacity: 0;
                transform: scale(0.9) rotateY(10deg);
            }
            to {
                opacity: 1;
                transform: scale(1) rotateY(0deg);
            }
        }
        
        .project-slide {
            transition: all 0.6s cubic-bezier(0.25, 0.1, 0.25, 1);
        }
        
        .project-slide:hover .project-carousel-image {
            filter: brightness(1.1) contrast(1.1);
        }
        
        .carousel-btn {
            backdrop-filter: blur(15px);
            box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
        }
        
        .carousel-indicators {
            backdrop-filter: blur(15px);
            box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);
        }
        
        .project-details {
            backdrop-filter: blur(5px);
        }
        
        /* Parallax effect for project images */
        .project-carousel-image {
            transform-origin: center center;
            will-change: transform;
        }
        
        /* Smooth transitions for project overlay */
        .project-overlay {
            backdrop-filter: blur(2px);
        }
        
        /* Loading animation for project slides */
        .project-slide.loading {
            opacity: 0.5;
            pointer-events: none;
        }
        
        /* Progress indicator */
        .project-progress {
            position: absolute;
            bottom: 0;
            left: 0;
            height: 4px;
            background: var(--accent-color);
            transition: width 6s linear;
            z-index: 101;
        }
    `;
    document.head.appendChild(projectCarouselAnimationStyle);
    
    // Add progress indicator
    const progressIndicator = document.createElement('div');
    progressIndicator.className = 'project-progress';
    progressIndicator.style.width = '0%';
    if (projectCarouselContainer) {
        projectCarouselContainer.appendChild(progressIndicator);
    }
    
    // Animate progress indicator
    function animateProgress() {
        progressIndicator.style.width = '0%';
        setTimeout(() => {
            progressIndicator.style.width = '100%';
        }, 100);
    }
    
    // Reset progress on slide change
    function resetProgress() {
        progressIndicator.style.transition = 'none';
        progressIndicator.style.width = '0%';
        setTimeout(() => {
            progressIndicator.style.transition = 'width 6s linear';
            animateProgress();
        }, 100);
    }
    
    // Start progress animation
    animateProgress();
    
    // Reset progress when slide changes
    const originalNextProjectSlide = nextProjectSlide;
    const originalPrevProjectSlide = prevProjectSlide;
    const originalGoToProjectSlide = goToProjectSlide;
    
    nextProjectSlide = function() {
        originalNextProjectSlide();
        resetProgress();
    };
    
    prevProjectSlide = function() {
        originalPrevProjectSlide();
        resetProgress();
    };
    
    goToProjectSlide = function(slideIndex) {
        originalGoToProjectSlide(slideIndex);
        resetProgress();
    };
    
    // Update event listeners with new functions
    if (projectNextBtn && projectPrevBtn) {
        projectNextBtn.removeEventListener('click', originalNextProjectSlide);
        projectPrevBtn.removeEventListener('click', originalPrevProjectSlide);
        projectNextBtn.addEventListener('click', nextProjectSlide);
        projectPrevBtn.addEventListener('click', prevProjectSlide);
    }
    
    projectIndicators.forEach((indicator, index) => {
        const newIndicator = indicator.cloneNode(true);
        indicator.parentNode.replaceChild(newIndicator, indicator);
        newIndicator.addEventListener('click', () => goToProjectSlide(index));
    });

    // Add mouse cursor trail effect
    let mouseTrail = [];
    const trailLength = 10;
    
    document.addEventListener('mousemove', (e) => {
        mouseTrail.push({ x: e.clientX, y: e.clientY });
        
        if (mouseTrail.length > trailLength) {
            mouseTrail.shift();
        }
        
        const existingTrails = document.querySelectorAll('.mouse-trail');
        existingTrails.forEach(trail => trail.remove());
        
        mouseTrail.forEach((point, index) => {
            const trail = document.createElement('div');
            trail.className = 'mouse-trail';
            trail.style.cssText = `
                position: fixed;
                pointer-events: none;
                width: ${6 - (index * 0.5)}px;
                height: ${6 - (index * 0.5)}px;
                background: var(--accent-color);
                border-radius: 50%;
                opacity: ${(index + 1) / trailLength * 0.5};
                transform: translate(-50%, -50%);
                z-index: 9998;
                transition: opacity 0.2s ease;
            `;
            trail.style.left = point.x + 'px';
            trail.style.top = point.y + 'px';
            
            document.body.appendChild(trail);
            
            setTimeout(() => {
                trail.remove();
            }, 200);
        });
    });

    console.log('Portfolio website with project carousel loaded successfully! 🚀');
});
