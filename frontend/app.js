const API_ENDPOINT = 'https://vepi5iuzb6.execute-api.us-east-1.amazonaws.com/prod/race';

let selectedRobot = null;
const robots = ['chatgpt', 'claude', 'gemini', 'copilot', 'grok'];

// Screen management
function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById(screenId).classList.add('active');
}

// Robot selection
document.querySelectorAll('.robot-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        selectedRobot = btn.dataset.robot;
        startRace();
    });
});

// Start race
async function startRace() {
    showScreen('race-screen');
    
    // Reset positions
    document.querySelectorAll('.robot').forEach(robot => {
        robot.style.left = '0px';
    });
    
    // Get winner from API
    const winner = await getWinner();
    
    // Animate race
    await animateRace(winner);
    
    // Show result
    if (winner === selectedRobot) {
        document.getElementById('winner-message').textContent = 
            `Your robot ${selectedRobot.toUpperCase()} won! 🎉`;
        showScreen('winner-screen');
    } else {
        document.getElementById('loser-message').textContent = 
            `${winner.toUpperCase()} won. Better luck next time!`;
        showScreen('loser-screen');
    }
}

// Get winner from API
async function getWinner() {
    try {
        const response = await fetch(API_ENDPOINT, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ 
                selectedRobot: selectedRobot,
                robots: robots 
            })
        });
        const data = await response.json();
        return data.winner;
    } catch (error) {
        console.error('Error fetching winner:', error);
        // Fallback to local random
        return robots[Math.floor(Math.random() * robots.length)];
    }
}

// Animate race
function animateRace(winner) {
    return new Promise(resolve => {
        const duration = 3000; // 3 seconds
        const startTime = Date.now();
        const trackWidth = document.getElementById('race-track').offsetWidth - 150;
        
        function animate() {
            const elapsed = Date.now() - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            robots.forEach(robot => {
                const lane = document.querySelector(`.lane[data-robot="${robot}"]`);
                const robotEl = lane.querySelector('.robot');
                
                // Winner goes faster, others have random speeds
                let speed = robot === winner ? 1 : 0.7 + Math.random() * 0.25;
                let position = trackWidth * progress * speed;
                
                // Ensure winner finishes first
                if (robot === winner && progress === 1) {
                    position = trackWidth;
                } else if (robot !== winner && progress === 1) {
                    position = Math.min(position, trackWidth - 50);
                }
                
                robotEl.style.left = position + 'px';
            });
            
            if (progress < 1) {
                requestAnimationFrame(animate);
            } else {
                setTimeout(resolve, 500);
            }
        }
        
        animate();
    });
}

// Play again buttons
document.getElementById('play-again-win').addEventListener('click', () => {
    showScreen('selection-screen');
});

document.getElementById('play-again-lose').addEventListener('click', () => {
    showScreen('selection-screen');
});
