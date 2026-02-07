exports.handler = async (event) => {
    const robots = ['chatgpt', 'claude', 'gemini', 'copilot', 'grok'];
    
    // Parse request body to get user's selected robot
    let selectedRobot = null;
    try {
        const body = JSON.parse(event.body || '{}');
        selectedRobot = body.selectedRobot;
    } catch (e) {
        // If no body or invalid JSON, use pure random
    }
    
    // Weighted random: 35% chance for user's robot, 16.25% for others
    let winner;
    if (selectedRobot && robots.includes(selectedRobot)) {
        const random = Math.random();
        if (random < 0.35) {
            // 35% chance: user's robot wins
            winner = selectedRobot;
        } else {
            // 65% chance: pick from other robots
            const otherRobots = robots.filter(r => r !== selectedRobot);
            winner = otherRobots[Math.floor(Math.random() * otherRobots.length)];
        }
    } else {
        // Fallback to pure random if no selection provided
        winner = robots[Math.floor(Math.random() * robots.length)];
    }
    
    return {
        statusCode: 200,
        headers: {
            'Content-Type': 'application/json',
            'Access-Control-Allow-Origin': '*',
            'Access-Control-Allow-Headers': 'Content-Type',
            'Access-Control-Allow-Methods': 'POST, OPTIONS'
        },
        body: JSON.stringify({ winner })
    };
};
