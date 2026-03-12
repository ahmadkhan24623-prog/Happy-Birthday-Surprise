const timerDisplay = document.getElementById('countdown-number');
const overlay = document.getElementById('countdown-overlay');
const typingText = document.getElementById('birthday-title');
const song = document.getElementById('birthdaySong');
const startScreen = document.getElementById('start-screen');

let timeLeft = 5;

function beginExperience() {
    // 1. Mobile Fix: Force audio to play on user interaction
    if (song) {
        song.muted = false; // Ensure not muted
        song.currentTime = 0;
        song.play().catch(err => {
            console.log("Mobile Audio Playback blocked. Ensure you clicked the button.");
        });
    }

    // 2. Immediate UI Switch
    startScreen.style.display = 'none';
    overlay.style.display = 'flex';

    // 3. Start the bold count
    timerDisplay.innerText = timeLeft;
    timerDisplay.classList.add('number-change');

    const startTimer = setInterval(() => {
        timeLeft--;

        if (timeLeft >= 0) {
            timerDisplay.classList.remove('number-change');
            void timerDisplay.offsetWidth; 
            timerDisplay.innerText = timeLeft;
            timerDisplay.classList.add('number-change');
        }

        // THE GRAND FINALE (Exactly after 0)
        if (timeLeft === 0) {
            clearInterval(startTimer);
            
            // Trigger Massive Multi-Burst
            launchGrandFinale();

            setTimeout(() => {
                if(overlay) {
                    overlay.style.opacity = '0';
                    setTimeout(() => {
                        overlay.style.display = 'none';
                        if(typingText) {
                            typingText.classList.add('start-typing');
                        }
                    }, 1000);
                }
            }, 1800); 
        }
    }, 1000);
}

function launchGrandFinale() {
    // Burst positions optimized for mobile screens (Center and Corners)
    const spots = [
        {x: 50, y: 50}, 
        {x: 20, y: 30}, 
        {x: 80, y: 30}, 
        {x: 30, y: 70}, 
        {x: 70, y: 70}
    ];

    spots.forEach((spot, index) => {
        setTimeout(() => {
            createHighLevelBurst(spot.x, spot.y);
        }, index * 200); 
    });
}

function createHighLevelBurst(x, y) {
    const colors = ['#ff4d6d', '#ffb3c1', '#ffd700', '#ffffff', '#ff8fa3']; 
    const container = document.body;
    
    // 60 particles per burst is the "sweet spot" for mobile performance
    for (let i = 0; i < 60; i++) {
        const particle = document.createElement('div');
        particle.className = 'firework-particle-pro';
        
        const angle = Math.random() * Math.PI * 2;
        const velocity = Math.random() * 180 + 80; // Adjusted for smaller screens
        const tx = Math.cos(angle) * velocity;
        const ty = Math.sin(angle) * velocity;
        
        particle.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        particle.style.left = x + '%';
        particle.style.top = y + '%';
        particle.style.setProperty('--tx', `${tx}px`);
        particle.style.setProperty('--ty', `${ty}px`);
        
        container.appendChild(particle);
        setTimeout(() => particle.remove(), 2000);
    }
}

function revealEverything() {
    const gallery = document.getElementById('gallery-section');
    const message = document.getElementById('message-section');
    if (gallery) {
        gallery.style.display = "block";
        setTimeout(() => { gallery.style.opacity = "1"; }, 50);
        gallery.scrollIntoView({ behavior: 'smooth' });
    }
    if (message) {
        message.style.display = "flex";
        setTimeout(() => { message.style.opacity = "1"; }, 200);
    }
    initScrollAnimation();
}

function initScrollAnimation() {
    const cards = document.querySelectorAll(".photo-card");
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) entry.target.classList.add("show");
        });
    }, { threshold: 0.1 }); // Trigger earlier on mobile scroll
    cards.forEach(card => observer.observe(card));
}