---
inclusion: manual
---

# Deployment Guide

## Prerequisites
- AWS CLI configured with default profile
- Node.js 18.x or later
- AWS CDK CLI installed (`npm install -g aws-cdk`)

## First-Time Setup

1. **Install Dependencies**
```bash
npm install
cd infrastructure && npm install && cd ..
cd lambda && npm install && cd ..
cd frontend && npm install && cd ..
```

2. **Bootstrap CDK** (first time only)
```bash
cd infrastructure
cdk bootstrap
```

3. **Run Tests**
```bash
# Test Lambda
cd lambda && npm test && cd ..

# Test Frontend
cd frontend && npm test && cd ..

# Test Infrastructure
cd infrastructure && npm test && cd ..

# Security Audit
node security-audit.js
```

## Deployment

1. **Deploy Infrastructure**
```bash
cd infrastructure
cdk deploy
```

2. **Update API Endpoint**
After deployment, copy the API Gateway URL from outputs and update `frontend/app.js`:
```javascript
const API_ENDPOINT = 'https://your-api-id.execute-api.us-east-1.amazonaws.com/prod/race';
```

3. **Redeploy Frontend** (if API endpoint changed)
```bash
cd infrastructure
cdk deploy
```

## Custom Domain Setup

1. **Create Certificate in ACM** (us-east-1 for CloudFront)
2. **Update CDK Stack** to include certificate
3. **Add CNAME** record pointing to CloudFront distribution

## Monitoring

- CloudWatch Logs: Lambda execution logs
- CloudFront Metrics: Request count, error rates
- API Gateway Metrics: Latency, 4xx/5xx errors

## Rollback

```bash
cd infrastructure
cdk destroy
```

## Troubleshooting

- **CORS errors**: Verify API Gateway CORS configuration
- **404 errors**: Check CloudFront distribution settings
- **Lambda timeout**: Increase timeout in stack definition
