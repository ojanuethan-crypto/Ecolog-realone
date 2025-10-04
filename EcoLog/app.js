// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
}));

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// File upload functionality
const uploadArea = document.getElementById('uploadArea');
const photoInput = document.getElementById('photoInput');
const uploadButton = document.querySelector('.upload-button');

uploadArea.addEventListener('click', () => {
    photoInput.click();
});

uploadArea.addEventListener('dragover', (e) => {
    e.preventDefault();
    uploadArea.style.borderColor = '#cef17b';
    uploadArea.style.background = '#e9e9e9';
});

uploadArea.addEventListener('dragleave', (e) => {
    e.preventDefault();
    uploadArea.style.borderColor = '#999';
    uploadArea.style.background = '#d9d9d9';
});

uploadArea.addEventListener('drop', (e) => {
    e.preventDefault();
    uploadArea.style.borderColor = '#999';
    uploadArea.style.background = '#d9d9d9';
    
    const files = e.dataTransfer.files;
    if (files.length > 0) {
        handleFileUpload(files[0]);
    }
});

photoInput.addEventListener('change', (e) => {
    if (e.target.files.length > 0) {
        handleFileUpload(e.target.files[0]);
    }
});

function handleFileUpload(file) {
    if (file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onload = (e) => {
            uploadArea.innerHTML = `
                <img src="${e.target.result}" alt="Uploaded image" style="width: 100%; height: 100%; object-fit: cover; border-radius: 26px;">
            `;
        };
        reader.readAsDataURL(file);
    } else {
        alert('Please upload an image file.');
    }
}

// Form submission
const submitButton = document.querySelector('.submit-button');
const descriptionInput = document.querySelector('.description-input');
const pseudoInput = document.querySelector('.pseudo-input');

submitButton.addEventListener('click', (e) => {
    e.preventDefault();
    
    const description = descriptionInput.value.trim();
    const pseudo = pseudoInput.value.trim();
    
    if (!description || !pseudo) {
        alert('Please fill in all fields and upload a photo.');
        return;
    }
    
    // Animate button
    submitButton.style.transform = 'scale(0.95)';
    submitButton.textContent = 'Adding Your Action...';
    
    setTimeout(() => {
        submitButton.style.transform = 'scale(1)';
        submitButton.textContent = 'Action Added! 🌱';
        submitButton.style.background = '#0a9613';
        
        // Reset form after 3 seconds
        setTimeout(() => {
            descriptionInput.value = '';
            pseudoInput.value = '';
            uploadArea.innerHTML = `
                <div class="upload-icon">📷</div>
                <div class="upload-text">Click to upload photo</div>
                <div class="upload-subtext">or drag and drop</div>
            `;
            submitButton.textContent = 'Add Your Action';
            submitButton.style.background = '#cef17b';
        }, 3000);
    }, 1500);
});

// Navbar background change on scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(205, 237, 179, 0.98)';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.background = 'rgba(205, 237, 179, 0.95)';
        navbar.style.boxShadow = 'none';
    }
});

// Intersection Observer for animations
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

// Observe elements for animation
document.querySelectorAll('.photo-item, .post-item, .form-step').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'all 0.6s ease';
    observer.observe(el);
});

// Counter animation for community tracker
function animateCounters() {
    const counters = document.querySelectorAll('.tracker-number');
    const targets = [1247, 892, 15];
    
    counters.forEach((counter, index) => {
        const target = targets[index];
        const increment = target / 100;
        let current = 0;
        
        const updateCounter = () => {
            if (current < target) {
                current += increment;
                counter.textContent = Math.floor(current).toLocaleString();
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target.toLocaleString();
            }
        };
        
        updateCounter();
    });
}

// Trigger counter animation when tracker comes into view
const trackerObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateCounters();
            trackerObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

const tracker = document.querySelector('.community-tracker');
if (tracker) {
    trackerObserver.observe(tracker);
}

// Add loading animation to loading more section
const loadingMore = document.querySelector('.loading-more');
if (loadingMore) {
    const loadingIcon = loadingMore.querySelector('.loading-icon');
    setInterval(() => {
        loadingIcon.style.transform = 'rotate(360deg)';
        setTimeout(() => {
            loadingIcon.style.transform = 'rotate(0deg)';
        }, 500);
    }, 2000);
}