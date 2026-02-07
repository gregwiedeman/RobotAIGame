# 🤖 AI Robot Race Game

A serverless racing game where users bet on AI robots (ChatGPT, Claude, Gemini, Copilot, Grok). Built with AWS CDK, featuring a weighted random algorithm (35% win rate) for optimal user engagement.

**Cost**: ~$0.61/month for 300 users | **Deploy time**: ~5 minutes

![Architecture Diagram](generated-diagrams/robot-race-infrastructure.png)

## Features

- 5 AI robots with animated 3-second races
- Weighted algorithm: 35% win rate for selected robot (industry best practice)
- Serverless architecture: S3 + CloudFront + API Gateway + Lambda
- HTTPS with optional custom domain support
- Comprehensive test coverage and security scanning

## Quick Start

### Prerequisites

- AWS Account with CLI configured (`aws configure`)
- Node.js 18.x or later
- AWS CDK CLI: `npm install -g aws-cdk`

### Deploy in 5 Minutes

```bash
# 1. Clone and install
git clone <your-repo-url>
cd robot-race-game
npm install

# 2. Configure deployment
cd infrastructure
cp config.example.js config.js
# Edit config.js: set enabled: false for CloudFront-only deployment
# Or set enabled: true and add your domain/certificate for custom domain

# 3. Install dependencies
cd .. && ./pre-deploy-check.sh

# 4. Bootstrap CDK (first time only)
cd infrastructure && cdk bootstrap

# 5. Deploy
cdk deploy

# 6. Update API endpoint in frontend/app.js with output from step 5
# 7. Redeploy to update frontend
cdk deploy
```

Your game is now live! Visit the WebsiteURL from the deployment output.

### Configuration Options

**CloudFront-only (default)**:
```javascript
// infrastructure/config.js
module.exports = {
  customDomain: { enabled: false }
};
```

**Custom domain**:
```javascript
// infrastructure/config.js
module.exports = {
  customDomain: {
    enabled: true,
    domainName: 'game.yourdomain.com',
    certificateArn: 'arn:aws:acm:us-east-1:ACCOUNT:certificate/CERT-ID'
  }
};
```

See [CUSTOM-DOMAIN-SETUP.md](CUSTOM-DOMAIN-SETUP.md) for certificate setup.

## Custom Domain Setup (Optional)

Quick setup for custom domain (e.g., `game.yourdomain.com`):

```bash
# 1. Request certificate (must be in us-east-1)
aws acm request-certificate \
  --domain-name game.yourdomain.com \
  --validation-method DNS \
  --region us-east-1

# 2. Get validation CNAME and add to DNS
aws acm describe-certificate \
  --certificate-arn YOUR-CERT-ARN \
  --region us-east-1 \
  --query 'Certificate.DomainValidationOptions[0].ResourceRecord'

# 3. Wait for ISSUED status (5-30 min)
# 4. Update infrastructure/config.js with certificate ARN
# 5. Deploy: cdk deploy
# 6. Add CNAME: game.yourdomain.com -> CloudFront URL
```

**Detailed guide**: [CUSTOM-DOMAIN-SETUP.md](CUSTOM-DOMAIN-SETUP.md)

## Testing & Security

```bash
# Run all tests (Lambda, Frontend, Infrastructure)
./test-all.sh

# Security audit
node security-audit.js

# Individual test suites
cd lambda && npm test        # 80% coverage requirement
cd frontend && npm test      # XSS prevention tests
cd infrastructure && npm test # CDK assertions
```

**Security features**: 
- HTTPS enforced via CloudFront
- Private S3 bucket with Origin Access Identity (OAI) - no public access
- CORS configured on API Gateway
- XSS prevention in frontend
- Input validation on all requests
- No user data collection or storage

## Cost Estimate

**~$0.61/month** for 300 users playing ~10 games/day

| Service | Cost |
|---------|------|
| CloudFront | $0.50 |
| S3 | $0.10 |
| API Gateway | $0.01 |
| Lambda | Free tier |

*First 12 months may be cheaper with AWS Free Tier*

## 📁 Project Structure

```
.
├── frontend/              # Static website
│   ├── index.html        # Game interface
│   ├── style.css         # Styling & animations
│   ├── app.js            # Game logic
│   └── *.test.js         # Frontend tests
├── lambda/               # Backend
│   ├── race-handler.js   # Weighted random algorithm
│   └── *.test.js         # Lambda tests
├── infrastructure/       # AWS CDK
│   ├── lib/             # Stack definitions
│   │   └── robot-race-stack.js
│   ├── bin/             # CDK app
│   └── *.test.js        # Infrastructure tests
├── .kiro/               # Kiro AI steering files
│   └── steering/        # Project documentation
├── generated-diagrams/  # Architecture diagrams
├── security-audit.js    # Security scanner
├── pre-deploy-check.sh  # Pre-deployment verification
├── test-all.sh         # Run all tests
├── deploy.sh           # Quick deployment script
└── README.md           # This file
```

## Game Algorithm

Weighted random algorithm for optimal engagement:
- **Selected robot**: 35% win rate
- **Other robots**: 16.25% each

Industry best practice for casual games - users win ~1 in 3 games. See [GAME-ALGORITHM.md](GAME-ALGORITHM.md) for details.

## Customization

**Win rate**: Edit `lambda/race-handler.js` (change `0.35` to desired rate)  
**Add robots**: Update `lambda/race-handler.js` and `frontend/index.html`  
**Styling**: Modify `frontend/style.css`

No environment variables required - fully self-contained.

## 📚 Documentation

- **[README.md](README.md)** - Main documentation (this file)
- **[GAME-ALGORITHM.md](GAME-ALGORITHM.md)** - Technical details of win rate algorithm
- **[CUSTOM-DOMAIN-SETUP.md](CUSTOM-DOMAIN-SETUP.md)** - Detailed custom domain guide
- **[QUICK-REFERENCE.md](QUICK-REFERENCE.md)** - Common commands and troubleshooting
- **[.kiro/steering/](kiro/steering/)** - Kiro AI project documentation

## Troubleshooting

| Issue | Solution |
|-------|----------|
| CDK bootstrap error | Run `cdk bootstrap` in infrastructure directory |
| AWS credentials not found | Run `aws configure` |
| CORS error | Verify API Gateway CORS and Lambda headers |
| Certificate validation stuck | Check DNS CNAME, wait up to 30 min |

**Debug commands**:
```bash
# Lambda logs
aws logs tail /aws/lambda/RobotRaceStack-RaceFunction --follow

# Test API
curl -X POST https://YOUR-API.execute-api.us-east-1.amazonaws.com/prod/race \
  -H "Content-Type: application/json" -d '{"selectedRobot":"claude"}'
```

See [QUICK-REFERENCE.md](QUICK-REFERENCE.md) for more.

## Cleanup

```bash
cd infrastructure && cdk destroy
```

Removes all AWS resources. SSL certificates must be manually deleted from ACM.

## Contributing

1. Fork and create feature branch
2. Run `./test-all.sh` and `node security-audit.js`
3. Submit pull request

## License

MIT License

---

**Ready to deploy?** Run `./pre-deploy-check.sh` to get started!
