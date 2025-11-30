let id = document.getElementById('element')

   var typed = new Typed("#element", {
    strings: ["A WEB DEVELOPER", "A FRONTEND DEVELOPER", "A UI/UX DESIGNER"],
    typeSpeed: 70,
    backSpeed: 50,
    backDelay: 1200,
    loop: true
});




  // Add animation to skill bars when page loads
        document.addEventListener('DOMContentLoaded', function() {
            const skillProgresses = document.querySelectorAll('.skill-progress');
            
            // Reset widths for animation
            skillProgresses.forEach(progress => {
                const width = progress.style.width;
                progress.style.width = '0';
                
                // Animate after a short delay
                setTimeout(() => {
                    progress.style.width = width;
                }, 300);
            });
        });














        // Scroll Animation Functionality
document.addEventListener('DOMContentLoaded', function() {
    const scrollElements = document.querySelectorAll('.scroll-element');
    
    // Function to check if element is in viewport
    const elementInView = (el, dividend = 1) => {
        const elementTop = el.getBoundingClientRect().top;
        return (
            elementTop <= (window.innerHeight || document.documentElement.clientHeight) / dividend
        );
    };
    
    // Function to handle scroll direction and animations
    const handleScrollAnimation = () => {
        scrollElements.forEach((el) => {
            if (elementInView(el, 1.2)) {
                // Scrolling down - show element
                el.classList.add('scroll-visible');
                el.classList.remove('scroll-up-fade');
            } else {
                // Scrolling up - fade element
                if (el.getBoundingClientRect().top > window.innerHeight) {
                    el.classList.remove('scroll-visible');
                    el.classList.add('scroll-up-fade');
                }
            }
        });
    };
    
    // Initialize animation on page load
    window.addEventListener('load', () => {
        handleScrollAnimation();
    });
    
    // Add scroll event listener with throttle for performance
    let scrollTimer;
    window.addEventListener('scroll', () => {
        if (!scrollTimer) {
            scrollTimer = setTimeout(() => {
                scrollTimer = null;
                handleScrollAnimation();
            }, 10);
        }
    });
    
    // Animate skill bars when they come into view
    const skillProgresses = document.querySelectorAll('.skill-progress');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const progress = entry.target;
                const width = progress.style.width;
                progress.style.width = '0';
                
                setTimeout(() => {
                    progress.style.width = width;
                }, 300);
                
                observer.unobserve(progress);
            }
        });
    }, { threshold: 0.5 });
    
    skillProgresses.forEach(progress => {
        observer.observe(progress);
    });
});




