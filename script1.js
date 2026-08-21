// Ambient Matrix/Neural Falling Grid Animation
const canvas = document.getElementById('matrixCanvas');
const ctx = canvas.getContext('2d');

let columns;
let rainDrops = [];
const fontSize = 16;

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    columns = Math.floor(canvas.width / fontSize);
    rainDrops = [];
    for (let x = 0; x < columns; x++) {
        rainDrops[x] = Math.random() * -100; // Staggered entry points
    }
}

// Matrix Char dataset
const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789🧬🖲️⚙️🧠";

function drawMatrix() {
    // Semi-transparent overlay to create fading trailing effect
    ctx.fillStyle = 'rgba(3, 3, 12, 0.08)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.font = fontSize + 'px monospace';

    for (let i = 0; i < rainDrops.length; i++) {
        const text = alphabet.charAt(Math.floor(Math.random() * alphabet.length));
        
        // Dynamic coloring gradients based on placement
        if (Math.random() > 0.98) {
            ctx.fillStyle = '#00f2fe'; // Occasional flash cyan highlight
        } else {
            ctx.fillStyle = 'rgba(99, 102, 241, 0.25)'; // Deep indigo tech rain stream
        }

        ctx.fillText(text, i * fontSize, rainDrops[i] * fontSize);

        if (rainDrops[i] * fontSize > canvas.height && Math.random() > 0.975) {
            rainDrops[i] = 0;
        }
        rainDrops[i]++;
    }
}

// Initialize environment bounds
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

// Loop execution schedule
function runEngine() {
    drawMatrix();
    requestAnimationFrame(runEngine);
}
runEngine();

// UI Interactive Response Mechanics
document.querySelectorAll('.cyber-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        const route = this.querySelector('.btn-label').innerText;
        console.log(`Action requested: Initializing module -> ${route}`);
    });
});