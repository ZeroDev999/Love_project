// Global variables
let currentPage = 0;
let partnerName = '';
let answers = {};

// Page elements
const pages = document.querySelectorAll('.page');
const nameInput = document.getElementById('partnerName');
const continueBtn = document.getElementById('continueBtn');
const nextBtn1 = document.getElementById('nextBtn1');
const nextBtn2 = document.getElementById('nextBtn2');
const notMuchBtn = document.getElementById('notMuchBtn');
const aLotBtn = document.getElementById('aLotBtn');
const reconciliationBtn = document.getElementById('reconciliationBtn');
const restartBtn = document.getElementById('restartBtn');
const backgroundMusic = document.getElementById('backgroundMusic');
const partnerNameDisplay = document.getElementById('partnerNameDisplay');

// Initialize the app
document.addEventListener('DOMContentLoaded', function() {
    setupEventListeners();
    createFloatingHearts();
});

// Event listeners
function setupEventListeners() {
    // Name input
    nameInput.addEventListener('input', function() {
        continueBtn.disabled = this.value.trim() === '';
    });

    nameInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter' && !continueBtn.disabled) {
            continueBtn.click();
        }
    });

    continueBtn.addEventListener('click', function() {
        partnerName = nameInput.value.trim();
        if (partnerName) {
            nextPage();
        }
    });

    // Question 1 rating buttons
    const ratingBtns1 = document.querySelectorAll('#question1Page .rating-btn');
    ratingBtns1.forEach(btn => {
        btn.addEventListener('click', function() {
            selectRating(this, ratingBtns1);
            answers.question1 = parseInt(this.dataset.value);
            nextBtn1.disabled = false;
        });
    });

    nextBtn1.addEventListener('click', function() {
        nextPage();
    });

    // Question 2 rating buttons
    const ratingBtns2 = document.querySelectorAll('#question2Page .rating-btn');
    ratingBtns2.forEach(btn => {
        btn.addEventListener('click', function() {
            selectRating(this, ratingBtns2);
            answers.question2 = parseInt(this.dataset.value);
            nextBtn2.disabled = false;
        });
    });

    nextBtn2.addEventListener('click', function() {
        nextPage();
    });

    // Special button behavior for question 3
    notMuchBtn.addEventListener('click', function() {
        shrinkButton(this);
    });

    aLotBtn.addEventListener('click', function() {
        answers.question3 = 'a lot';
        nextPage();
    });

    // Apology page
    reconciliationBtn.addEventListener('click', function() {
        nextPage();
    });

    // Restart button
    restartBtn.addEventListener('click', function() {
        resetApp();
    });
}

// Page navigation
function nextPage() {
    if (currentPage < pages.length - 1) {
        pages[currentPage].classList.remove('active');
        pages[currentPage].classList.add('prev');
        currentPage++;
        pages[currentPage].classList.add('active');
        
        // Special handling for different pages
        if (currentPage === 4) { // Apology page
            partnerNameDisplay.textContent = partnerName;
        } else if (currentPage === 5) { // Reconciliation page
            startReconciliationSequence();
        }
    }
}

// Rating selection
function selectRating(selectedBtn, allBtns) {
    allBtns.forEach(btn => btn.classList.remove('selected'));
    selectedBtn.classList.add('selected');
}

// Special button shrinking effect
function shrinkButton(button) {
    let scale = 1;
    const shrinkInterval = setInterval(() => {
        scale -= 0.1;
        button.style.transform = `scale(${scale})`;
        
        if (scale <= 0) {
            clearInterval(shrinkInterval);
            button.style.display = 'none';
            // Make the "A lot" button bigger
            aLotBtn.style.transform = 'scale(1.2)';
            aLotBtn.style.boxShadow = '0 8px 25px rgba(40, 167, 69, 0.5)';
        }
    }, 100);
}

// Reconciliation sequence
function startReconciliationSequence() {
    // Start background music
    backgroundMusic.play().catch(e => {
        console.log('Audio autoplay prevented:', e);
        // Show a play button or message to user
    });

    // Fade in images one by one
    const photos = document.querySelectorAll('.memory-photo');
    photos.forEach((photo, index) => {
        setTimeout(() => {
            photo.classList.add('fade-in');
        }, (index + 1) * 2000); // 2 seconds between each image
    });

    // Add floating hearts
    setTimeout(() => {
        createFloatingHearts();
    }, 1000);
}

// Create floating hearts animation
function createFloatingHearts() {
    const heartsContainer = document.createElement('div');
    heartsContainer.className = 'floating-hearts';
    document.body.appendChild(heartsContainer);

    setInterval(() => {
        createHeart(heartsContainer);
    }, 1000);
}

function createHeart(container) {
    const heart = document.createElement('div');
    heart.className = 'heart';
    heart.innerHTML = '💖';
    heart.style.left = Math.random() * 100 + '%';
    heart.style.animationDelay = Math.random() * 2 + 's';
    container.appendChild(heart);

    // Remove heart after animation
    setTimeout(() => {
        if (heart.parentNode) {
            heart.parentNode.removeChild(heart);
        }
    }, 6000);
}

// Reset app to beginning
function resetApp() {
    currentPage = 0;
    partnerName = '';
    answers = {};
    
    // Reset all pages
    pages.forEach((page, index) => {
        page.classList.remove('active', 'prev');
        if (index === 0) {
            page.classList.add('active');
        }
    });
    
    // Reset form elements
    nameInput.value = '';
    continueBtn.disabled = true;
    nextBtn1.disabled = true;
    nextBtn2.disabled = true;
    
    // Reset rating buttons
    document.querySelectorAll('.rating-btn').forEach(btn => {
        btn.classList.remove('selected');
    });
    
    // Reset special buttons
    notMuchBtn.style.display = 'block';
    notMuchBtn.style.transform = 'scale(1)';
    aLotBtn.style.transform = 'scale(1)';
    aLotBtn.style.boxShadow = '0 4px 15px rgba(40, 167, 69, 0.3)';
    
    // Reset images
    document.querySelectorAll('.memory-photo').forEach(photo => {
        photo.classList.remove('fade-in');
    });
    
    // Stop music
    backgroundMusic.pause();
    backgroundMusic.currentTime = 0;
    
    // Remove floating hearts
    const heartsContainer = document.querySelector('.floating-hearts');
    if (heartsContainer) {
        heartsContainer.remove();
    }
    
    // Scroll to top
    window.scrollTo(0, 0);
}

// Add some romantic particle effects
function createParticles() {
    const particleContainer = document.createElement('div');
    particleContainer.style.position = 'fixed';
    particleContainer.style.top = '0';
    particleContainer.style.left = '0';
    particleContainer.style.width = '100%';
    particleContainer.style.height = '100%';
    particleContainer.style.pointerEvents = 'none';
    particleContainer.style.zIndex = '999';
    document.body.appendChild(particleContainer);

    for (let i = 0; i < 50; i++) {
        createParticle(particleContainer);
    }
}

function createParticle(container) {
    const particle = document.createElement('div');
    particle.style.position = 'absolute';
    particle.style.width = '4px';
    particle.style.height = '4px';
    particle.style.background = 'rgba(255, 182, 193, 0.6)';
    particle.style.borderRadius = '50%';
    particle.style.left = Math.random() * 100 + '%';
    particle.style.top = Math.random() * 100 + '%';
    particle.style.animation = `float ${3 + Math.random() * 4}s ease-in-out infinite`;
    particle.style.animationDelay = Math.random() * 2 + 's';
    container.appendChild(particle);
}

// Initialize particles on page load
document.addEventListener('DOMContentLoaded', function() {
    createParticles();
});
