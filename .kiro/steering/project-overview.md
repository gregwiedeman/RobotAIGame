---
inclusion: auto
---

# Robot Race Game - Project Overview

## Project Description
A serverless AI robot racing game where users bet on which AI assistant (ChatGPT, Claude, Gemini, Copilot, Grok) will win a race. The game uses a weighted random algorithm (35% win rate for user's selection) following gaming industry best practices for optimal engagement.

## Architecture
- **Frontend**: Static HTML/CSS/JS (S3 + CloudFront)
- **Backend**: API Gateway + Lambda (Node.js 18.x)
- **Infrastructure**: AWS CDK (JavaScript)
- **Cost**: ~$0.50-1/month for typical usage

## Key Components

### Frontend (`/frontend`)
- `index.html` - Main game interface with 5 robot selection
- `style.css` - Styling and animations
- `app.js` - Game logic and API integration

### Backend (`/lambda`)
- `race-handler.js` - Lambda function with weighted random algorithm (35% win rate)
- Returns JSON with winner robot name

### Infrastructure (`/infrastructure`)
- `lib/robot-race-stack.js` - CDK stack definition
- `bin/app.js` - CDK app entry point

## Game Algorithm

The game uses a **weighted random algorithm** for optimal user engagement:
- User's selected robot: **35% win rate**
- Other robots: 16.25% each

This follows industry best practices for casual games, providing a balance between challenge and reward. Users win approximately 1 out of 3 games, which maintains excitement while preventing frustration.

See [GAME-ALGORITHM.md](GAME-ALGORITHM.md) for complete technical details.

## Security Considerations
- HTTPS enforced via CloudFront
- CORS configured for API Gateway
- No user data collection or storage
- Input validation on robot selection
- XSS prevention via textContent usage
- Private S3 bucket with Origin Access Identity

## Cost Optimization
- Static hosting on S3 (pennies per month)
- Lambda free tier covers typical usage
- CloudFront free tier for first 12 months
- Estimated: $0.50-1/month for 300 users

## Testing
- Unit tests for Lambda function
- Security tests for frontend
- Infrastructure tests with CDK assertions
- Run `npm test` in each directory
- Security audit: `node security-audit.js`

## Deployment
1. Install dependencies: `npm install` in root, infrastructure, lambda, frontend
2. Bootstrap CDK: `cd infrastructure && cdk bootstrap`
3. Deploy: `cdk deploy`
4. Update API endpoint in `frontend/app.js`
5. Redeploy: `cdk deploy`

See [README.md](../../README.md) for detailed deployment instructions.
