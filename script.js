document.addEventListener('DOMContentLoaded', () => {
    const flower = document.getElementById('flower');
    const instruction = document.getElementById('instruction');
    const message = document.getElementById('message');
    const starsContainer = document.getElementById('starsContainer');
    const bgMusic = document.getElementById('bgMusic');

    // Create Stars
    function createStars() {
        const starCount = 150;
        for (let i = 0; i < starCount; i++) {
            const star = document.createElement('div');
            star.className = 'star';
            
            const size = Math.random() * 3;
            star.style.width = `${size}px`;
            star.style.height = `${size}px`;
            
            star.style.left = `${Math.random() * 100}%`;
            star.style.top = `${Math.random() * 100}%`;
            
            const duration = 2 + Math.random() * 3;
            star.style.setProperty('--duration', `${duration}s`);
            star.style.animationDelay = `${Math.random() * 5}s`;
            
            starsContainer.appendChild(star);
        }
    }

    createStars();

    // Flower Click Interaction
    flower.addEventListener('click', () => {
        if (flower.classList.contains('open')) return;

        flower.classList.add('open');
        instruction.classList.add('hidden');
        
        // Try to play music (might be blocked by browser if no user interaction, but this is a click)
        bgMusic.play().catch(err => console.log("Music play blocked:", err));

        // Reveal message after flower starts opening
        setTimeout(() => {
            message.classList.remove('hidden');
            message.style.opacity = '1';
        }, 1000);

        // Start floating hearts
        startHearts();
    });

    function startHearts() {
        setInterval(() => {
            createHeart();
        }, 300);
    }

    function createHeart() {
        const heart = document.createElement('div');
        heart.className = 'heart';
        heart.innerHTML = '❤️';
        
        heart.style.left = `${Math.random() * 100}%`;
        
        const size = 15 + Math.random() * 20;
        heart.style.fontSize = `${size}px`;
        
        const duration = 4 + Math.random() * 4;
        heart.style.setProperty('--duration', `${duration}s`);
        
        document.body.appendChild(heart);

        // Remove heart after animation
        setTimeout(() => {
            heart.remove();
        }, duration * 1000);
    }
});
