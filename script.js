// Scroll detection for navbar styling with dynamic color changes
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('nav');
    const navLinks = document.querySelectorAll('nav ul li a:not(.cta-btn)');
    
    // Add/remove scrolled class at 50px
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    
    // Add/remove scrolled-more class at 200px for enhanced styling
    if (window.scrollY > 200) {
        navbar.classList.add('scrolled-more');
    } else {
        navbar.classList.remove('scrolled-more');
    }
    
    // Dynamic color transition based on scroll percentage
    const scrollPercentage = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
    
    // Change accent colors dynamically as you scroll
    if (scrollPercentage > 50) {
        navLinks.forEach(link => {
            if (!link.classList.contains('active')) {
                link.style.color = 'rgba(236, 72, 153, 0.9)';
            }
        });
    } else {
        navLinks.forEach(link => {
            if (!link.classList.contains('active')) {
                link.style.color = 'var(--light-text)';
            }
        });
    }
});

// Enhanced hover effects for navigation links
const navLinks = document.querySelectorAll('nav ul li a');
navLinks.forEach(link => {
    // Add hover class for enhanced styling
    link.addEventListener('mouseenter', function() {
        this.style.transition = 'all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)';
        if (!this.classList.contains('cta-btn')) {
            this.style.letterSpacing = '0.5px';
        }
    });
    
    link.addEventListener('mouseleave', function() {
        this.style.letterSpacing = '0px';
    });
});


document.querySelector('.menu-toggle').addEventListener('click', function() {
    const navMenu = document.getElementById('navMenu');
    navMenu.classList.toggle('active');
    this.classList.toggle('active');
});

// Close mobile menu when a link is clicked
document.querySelectorAll('nav ul li a').forEach(link => {
    link.addEventListener('click', function() {
        const navMenu = document.getElementById('navMenu');
        const menuToggle = document.querySelector('.menu-toggle');
        navMenu.classList.remove('active');
        menuToggle.classList.remove('active');
    });
});

// Active link highlighting based on scroll position
window.addEventListener('scroll', function() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('nav ul li a');

    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});

// Contact Form Handling
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form values
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const phone = document.getElementById('phone').value.trim();
        const subject = document.getElementById('subject').value.trim();
        const message = document.getElementById('message').value.trim();
        
        // Basic validation
        if (!name || !email || !subject || !message) {
            alert('Please fill in all required fields');
            return;
        }
        
        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            alert('Please enter a valid email address');
            return;
        }
        
        // Show success message
        alert(`Thank you, ${name}! Your message has been sent successfully. We'll get back to you soon at ${email}`);
        
        // Reset form
        contactForm.reset();
        
        // Log form data (in a real application, this would be sent to a server)
        console.log('Contact Form Submitted:', {
            name,
            email,
            phone,
            subject,
            message,
            timestamp: new Date().toISOString()
        });
    });
}
