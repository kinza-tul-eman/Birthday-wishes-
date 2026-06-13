// 1. Carousel Arrow Logic (Total 6 Slides)
const slides = document.querySelectorAll('.slide');
const prevBtn = document.querySelector('.prev-btn');
const nextBtn = document.querySelector('.next-btn');
let currentSlide = 0;

function syncSlides(index) {
    slides.forEach(s => s.classList.remove('active'));
    if (index >= slides.length) currentSlide = 0;
    else if (index < 0) currentSlide = slides.length - 1;
    else currentSlide = index;
    slides[currentSlide].classList.add('active');
}

nextBtn.addEventListener('click', () => syncSlides(currentSlide + 1));
prevBtn.addEventListener('click', () => syncSlides(currentSlide - 1));

// 2. Read More Dynamic Single Paragraph Expansion Setup
document.querySelectorAll('.read-more-btn').forEach(button => {
    button.addEventListener('click', function() {
        const letterBox = this.parentElement;
        const scrollArea = letterBox.querySelector('.scroll-area');
        
        if (scrollArea.classList.contains('text-collapsed')) {
            scrollArea.classList.remove('text-collapsed');
            this.textContent = "Read Less";
        } else {
            scrollArea.classList.add('text-collapsed');
            scrollArea.scrollTop = 0; // Reset scroll position on collapse
            this.textContent = "Read More";
        }
    });
});

// 3. Page Router Transitions (Direct Screen Swaps)
const goToTreatBtn = document.getElementById('goToTreatBtn');
const screenSlider = document.getElementById('screen-slider');
const screenProposal = document.getElementById('screen-proposal');
const screenCelebration = document.getElementById('screen-celebration');

goToTreatBtn.addEventListener('click', () => {
    screenSlider.classList.add('hidden');       
    screenProposal.classList.remove('hidden');   
});

// 4. Running Dodging Physics for "No" Button
const noBtn = document.getElementById('noBtn');

function dodgeNoButton() {
    const padding = 60;
    const maxX = window.innerWidth - noBtn.offsetWidth - padding;
    const maxY = window.innerHeight - noBtn.offsetHeight - padding;
    
    const randomX = Math.floor(Math.random() * Math.max(0, maxX));
    const randomY = Math.floor(Math.random() * Math.max(0, maxY));
    
    noBtn.style.position = 'fixed';
    noBtn.style.left = randomX + 'px';
    noBtn.style.top = randomY + 'px';
}

noBtn.addEventListener('mouseover', dodgeNoButton);
noBtn.addEventListener('touchstart', (e) => {
    e.preventDefault(); 
    dodgeNoButton();
});

// 5. YES Button Route Transition to Celebration Screen
const yesBtn = document.getElementById('yesBtn');
const balloonContainer = document.getElementById('balloonContainer');

yesBtn.addEventListener('click', () => {
    screenProposal.classList.add('hidden');        
    screenCelebration.classList.remove('hidden');  
    spawnColorfulBalloons();
});

function spawnColorfulBalloons() {
    const palette = ['#ff4757', '#ff6b81', '#54a0ff', '#1dd1a1', '#feca57', '#ff9ff3'];
    
    for (let i = 0; i < 45; i++) {
        const balloon = document.createElement('div');
        balloon.classList.add('balloon');
        
        balloon.style.backgroundColor = palette[Math.floor(Math.random() * palette.length)];
        balloon.style.left = Math.random() * 100 + 'vw';
        balloon.style.animationDelay = Math.random() * 3 + 's';
        balloon.style.animationDuration = (Math.random() * 2.5 + 4) + 's';
        
        balloonContainer.appendChild(balloon);
    }
}
