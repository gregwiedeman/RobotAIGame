const { handler } = require('./race-handler');

describe('Race Handler Lambda', () => {
    test('should return 200 status code', async () => {
        const result = await handler({});
        expect(result.statusCode).toBe(200);
    });

    test('should return valid winner from robot list', async () => {
        const result = await handler({});
        const body = JSON.parse(result.body);
        const validRobots = ['chatgpt', 'claude', 'gemini', 'copilot', 'grok'];
        expect(validRobots).toContain(body.winner);
    });

    test('should include CORS headers', async () => {
        const result = await handler({});
        expect(result.headers['Access-Control-Allow-Origin']).toBe('*');
        expect(result.headers['Access-Control-Allow-Methods']).toContain('POST');
    });

    test('should return JSON content type', async () => {
        const result = await handler({});
        expect(result.headers['Content-Type']).toBe('application/json');
    });

    test('should return winner in response body', async () => {
        const result = await handler({});
        const body = JSON.parse(result.body);
        expect(body).toHaveProperty('winner');
        expect(typeof body.winner).toBe('string');
    });

    test('should produce random results over multiple calls', async () => {
        const results = new Set();
        for (let i = 0; i < 20; i++) {
            const result = await handler({});
            const body = JSON.parse(result.body);
            results.add(body.winner);
        }
        // With 20 calls, we should get at least 2 different winners
        expect(results.size).toBeGreaterThan(1);
    });

    test('should favor selected robot with weighted probability', async () => {
        const selectedRobot = 'claude';
        const wins = { claude: 0, others: 0 };
        const iterations = 1000;
        
        for (let i = 0; i < iterations; i++) {
            const event = {
                body: JSON.stringify({ selectedRobot: selectedRobot })
            };
            const result = await handler(event);
            const body = JSON.parse(result.body);
            
            if (body.winner === selectedRobot) {
                wins.claude++;
            } else {
                wins.others++;
            }
        }
        
        const winRate = wins.claude / iterations;
        // Should be around 35% (allow 30-40% range for randomness)
        expect(winRate).toBeGreaterThan(0.30);
        expect(winRate).toBeLessThan(0.40);
    });

    test('should handle missing selectedRobot gracefully', async () => {
        const event = { body: JSON.stringify({}) };
        const result = await handler(event);
        const body = JSON.parse(result.body);
        const validRobots = ['chatgpt', 'claude', 'gemini', 'copilot', 'grok'];
        expect(validRobots).toContain(body.winner);
    });
});
