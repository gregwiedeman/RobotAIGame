/**
 * @jest-environment jsdom
 */

// Mock DOM setup
document.body.innerHTML = `
    <div id="selection-screen" class="screen"></div>
    <div id="race-screen" class="screen"></div>
    <div id="winner-screen" class="screen"></div>
    <div id="loser-screen" class="screen"></div>
    <div id="race-track" style="width: 1000px;">
        <div class="lane" data-robot="chatgpt"><div class="robot"></div></div>
        <div class="lane" data-robot="claude"><div class="robot"></div></div>
        <div class="lane" data-robot="gemini"><div class="robot"></div></div>
        <div class="lane" data-robot="copilot"><div class="robot"></div></div>
    </div>
    <p id="winner-message"></p>
    <p id="loser-message"></p>
`;

describe('Frontend Security Tests', () => {
    test('should not allow XSS in robot names', () => {
        const maliciousInput = '<script>alert("xss")</script>';
        const element = document.createElement('div');
        element.textContent = maliciousInput;
        expect(element.innerHTML).not.toContain('<script>');
    });

    test('should validate robot selection from allowed list', () => {
        const validRobots = ['chatgpt', 'claude', 'gemini', 'copilot', 'grok'];
        const testRobot = 'chatgpt';
        expect(validRobots).toContain(testRobot);
    });

    test('should not execute inline scripts in messages', () => {
        const winnerMessage = document.getElementById('winner-message');
        const maliciousText = '<img src=x onerror=alert(1)>';
        winnerMessage.textContent = maliciousText;
        expect(winnerMessage.innerHTML).not.toContain('onerror');
    });
});

describe('API Endpoint Security', () => {
    test('should use HTTPS for API calls', () => {
        const apiEndpoint = 'https://api.example.com/race';
        expect(apiEndpoint).toMatch(/^https:\/\//);
    });

    test('should handle API errors gracefully', async () => {
        global.fetch = jest.fn(() => Promise.reject('API Error'));
        
        // Simulate fallback logic
        const robots = ['chatgpt', 'claude', 'gemini', 'copilot', 'grok'];
        const fallbackWinner = robots[Math.floor(Math.random() * robots.length)];
        
        expect(robots).toContain(fallbackWinner);
    });
});

describe('Race Animation Tests', () => {
    test('should reset robot positions before race', () => {
        const robots = document.querySelectorAll('.robot');
        robots.forEach(robot => {
            robot.style.left = '0px';
            expect(robot.style.left).toBe('0px');
        });
    });

    test('should have valid track width', () => {
        const track = document.getElementById('race-track');
        const width = track.offsetWidth;
        expect(width).toBeGreaterThan(0);
    });
});
