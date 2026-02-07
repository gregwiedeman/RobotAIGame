# Quick Reference Card

## 🚀 Common Commands

### Deploy
```bash
./deploy.sh
# or
cd infrastructure && cdk deploy
```

### Test
```bash
./test-all.sh
# or individually:
cd lambda && npm test
cd frontend && npm test
cd infrastructure && npm test
```

### Security Check
```bash
node security-audit.js
```

### Pre-Deployment Verification
```bash
./pre-deploy-check.sh
```

### Destroy/Cleanup
```bash
cd infrastructure && cdk destroy
```

## 📁 Key Files

| File | Purpose |
|------|---------|
| `frontend/app.js` | Update API_ENDPOINT here after deployment |
| `lambda/race-handler.js` | Winner selection logic (35% win rate) |
| `infrastructure/lib/robot-race-stack.js` | AWS resources definition |
| `security-audit.js` | Security scanning |
| `.kiro/steering/` | Project documentation for Kiro |

## 🔧 Troubleshooting

| Issue | Solution |
|-------|----------|
| CDK not found | `npm install -g aws-cdk` |
| AWS credentials error | `aws configure` |
| CORS error | Check API Gateway CORS config |
| 404 on CloudFront | Wait 5-10 min for distribution |
| Tests failing | `npm install` in each directory |
| Certificate validation stuck | Verify DNS CNAME record |

## 💰 Cost Breakdown

| Service | Monthly Cost |
|---------|--------------|
| CloudFront | $0.50 |
| API Gateway | $0.01 |
| Lambda | Free tier |
| S3 | $0.10 |
| **Total** | **~$0.61/month** |

## 🎮 Game Flow

1. User selects robot (ChatGPT, Claude, Gemini, Copilot, Grok)
2. Race animation plays (3 seconds)
3. Lambda returns winner (35% chance for user's robot)
4. Win: "Winner winner chicken dinner" 🎉
5. Lose: "If you ain't first you're last" 😅
6. Play again button

## 📊 Architecture

```
User Browser
    ↓
DNS (CNAME)
    ↓
CloudFront (HTTPS + SSL)
    ↓
S3 (Static Files) + API Gateway
    ↓
Lambda (Random Winner with 35% bias)
```

## 🔒 Security Features

- ✅ HTTPS enforced
- ✅ CORS configured
- ✅ XSS prevention
- ✅ Input validation
- ✅ No data storage
- ✅ No credentials in code
- ✅ Private S3 bucket with OAI

## 📞 Useful AWS Commands

### Check Lambda Logs
```bash
aws logs tail /aws/lambda/RobotRaceStack-RaceFunction --follow
```

### Test API Endpoint
```bash
curl -X POST https://YOUR-API-ID.execute-api.REGION.amazonaws.com/prod/race \
  -H "Content-Type: application/json" \
  -d '{"selectedRobot":"claude"}'
```

### List CloudFront Distributions
```bash
aws cloudfront list-distributions
```

### Check Certificate Status
```bash
aws acm describe-certificate \
  --certificate-arn YOUR-CERT-ARN \
  --region us-east-1 \
  --query 'Certificate.Status'
```

### Get Stack Outputs
```bash
aws cloudformation describe-stacks \
  --stack-name RobotRaceStack \
  --query 'Stacks[0].Outputs'
```

## ⚡ Quick Deploy (First Time)

```bash
# 1. Verify setup
./pre-deploy-check.sh

# 2. Install dependencies
npm install
cd infrastructure && npm install && cd ..

# 3. Bootstrap CDK (first time only)
cd infrastructure && cdk bootstrap

# 4. Deploy
cdk deploy

# 5. Update API endpoint in frontend/app.js
# 6. Redeploy
cdk deploy
```

## 🔄 Update Workflow

```bash
# 1. Make changes
# 2. Run tests
./test-all.sh

# 3. Security check
node security-audit.js

# 4. Deploy
cd infrastructure && cdk deploy
```

## 🌐 Custom Domain Setup

```bash
# 1. Request certificate (us-east-1)
aws acm request-certificate \
  --domain-name game.yourdomain.com \
  --validation-method DNS \
  --region us-east-1

# 2. Get validation record
aws acm describe-certificate \
  --certificate-arn YOUR-CERT-ARN \
  --region us-east-1

# 3. Add DNS CNAME for validation
# 4. Wait for ISSUED status
# 5. Update CDK stack with certificate
# 6. Deploy
# 7. Add DNS CNAME for game
```

See [CUSTOM-DOMAIN-SETUP.md](CUSTOM-DOMAIN-SETUP.md) for detailed steps.

## 🎯 Win Rate Algorithm

- **User's robot**: 35% win rate
- **Other robots**: 16.25% each
- **Industry standard**: Casual gaming best practice
- **User experience**: Wins ~1 out of 3 games

See [GAME-ALGORITHM.md](GAME-ALGORITHM.md) for details.

## 📚 Documentation Files

- `README.md` - Main documentation
- `GAME-ALGORITHM.md` - Win rate technical details
- `CUSTOM-DOMAIN-SETUP.md` - Domain setup guide
- `QUICK-REFERENCE.md` - This file
- `.kiro/steering/` - Kiro AI documentation

## 🧹 Cleanup

```bash
# Remove all AWS resources
cd infrastructure && cdk destroy

# Manually delete (if needed):
# - ACM certificate (if no longer used)
# - DNS records
```

## 🐛 Common Errors

**"Stack uses assets, toolkit must be deployed"**
```bash
cd infrastructure && cdk bootstrap
```

**"Unable to locate credentials"**
```bash
aws configure
```

**"Other CLIs are reading from cdk.out"**
```bash
# Wait for other deployment to finish, then retry
```

**"Certificate validation pending"**
```bash
# Verify DNS CNAME record is correct
# Wait up to 30 minutes
```
