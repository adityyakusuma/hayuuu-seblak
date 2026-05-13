const noBtn = document.getElementById('noBtn');
const yesBtn = document.getElementById('yesBtn');
const mainGif = document.getElementById('mainGif');

function pindahTombol() {
    noBtn.style.position = 'fixed';

    const padding = 50;
    const maxX = window.innerWidth - noBtn.offsetWidth - padding;
    const maxY = window.innerHeight - noBtn.offsetHeight - padding;

    const randomX = Math.floor(Math.random() * (maxX - padding) + padding);
    const randomY = Math.floor(Math.random() * (maxY - padding) + padding);

    noBtn.style.left = randomX + 'px';
    noBtn.style.top = randomY + 'px';
}

noBtn.addEventListener('mouseover', pindahTombol);

noBtn.addEventListener('touchstart', (e) => {
    e.preventDefault();
    pindahTombol();
});

yesBtn.addEventListener('click', () => {
    mainGif.src = 'images/bd2.gif';

    document.querySelector('h1').textContent = 'Yeyyy, otw nyeblak! 🌶️🛵';

    const duration = 5 * 1000;
    const end = Date.now() + duration;

    (function frame() {
        confetti({
            particleCount: 15,
            spread: 120,
            startVelocity: 55,
            ticks: 300,
            origin: {
                x: Math.random(),
                y: Math.random() * 0.8
            },
            colors: [
                '#ff0000',
                '#ff7675',
                '#f1c40f',
                '#2ecc71',
                '#0984e3',
                '#a29bfe',
                '#fd79a8'
            ]
        });

        confetti({
            particleCount: 10,
            angle: 60,
            spread: 100,
            startVelocity: 45,
            origin: {
                x: 0,
                y: 0.9
            }
        });

        confetti({
            particleCount: 10,
            angle: 120,
            spread: 100,
            startVelocity: 45,
            origin: {
                x: 1,
                y: 0.9
            }
        });

        confetti({
            particleCount: 20,
            spread: 360,
            startVelocity: 35,
            origin: {
                x: 0.5,
                y: 0.5
            }
        });

        if (Date.now() < end) {
            requestAnimationFrame(frame);
        }
    }());

    setTimeout(() => {
        alert('OOOOOTTTTTTTTTWWWWWWWWWWWWW! 🛵🌶️');
    }, 1000);
});