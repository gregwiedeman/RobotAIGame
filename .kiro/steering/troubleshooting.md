---
inclusion: manual
---

# Troubleshooting Guide

## Common Issues

### Deployment Issues

**CDK Bootstrap Error**
```
Error: This stack uses assets, so the toolkit stack must be deployed
```
Solution:
```bash
cd infrastructure
cdk bootstrap
```

**AWS Credentials Not Found**
```
Error: Unable to locate credentials
```
Solution:
```bash
aws configure
# Enter your AWS Access Key ID and Secret Access Key
```

**Stack Already Exists**
```
Error: Stack [RobotRaceStack] already exists
```
Solution:
```bash
cd infrastructure
cdk destroy
cdk deploy
```

### Runtime Issues

**CORS Error in Browser**
```
Access to fetch at '...' has been blocked by CORS policy
```
Solution:
- Verify API Gateway CORS configuration
- Check Lambda response headers include CORS
- Ensure frontend uses correct API endpoint

**404 Error on CloudFront**
```
404 Not Found
```
Solution:
- Wait 5-10 minutes for CloudFront distribution
- Check S3 bucket has files deployed
- Verify CloudFront default root object is 'index.html'

**API Gateway 502 Error**
```
502 Bad Gateway
```
Solution:
- Check Lambda function logs in CloudWatch
- Verify Lambda has correct permissions
- Check Lambda timeout isn't being exceeded

### Testing Issues

**Tests Failing**
```
npm test fails
```
Solution:
```bash
# Install dependencies
cd lambda && npm install && cd ..
cd frontend && npm install && cd ..
cd infrastructure && npm install && cd ..

# Run tests individually to identify issue
cd lambda && npm test
```

**Security Audit Fails**
```
Security audit returns errors
```
Solution:
- Review security-audit.js output
- Check for hardcoded credentials
- Verify HTTPS configuration
- Ensure CORS headers present

### Performance Issues

**Slow Page Load**
```
Page takes long to load
```
Solution:
- Check CloudFront cache hit ratio
- Verify assets are compressed
- Check Lambda cold start times
- Consider CloudFront edge locations

**High AWS Costs**
```
Unexpected charges
```
Solution:
- Check CloudWatch metrics for unusual traffic
- Verify API Gateway throttling is configured
- Review Lambda concurrent executions
- Check for DDoS or bot traffic

## Debug Mode

Enable detailed logging:

**Lambda**
```javascript
console.log('Event:', JSON.stringify(event));
console.log('Winner selected:', winner);
```

**Frontend**
```javascript
console.log('API Response:', data);
console.log('Selected robot:', selectedRobot);
```

## Getting Help

1. Check CloudWatch Logs for Lambda errors
2. Check browser console for frontend errors
3. Review CDK deployment output
4. Check AWS Service Health Dashboard
5. Review this troubleshooting guide

## Rollback Procedure

If deployment fails or issues occur:

```bash
cd infrastructure
cdk destroy
# Fix issues
cdk deploy
```

## Health Check Commands

```bash
# Check Lambda function
aws lambda invoke --function-name RobotRaceStack-RaceFunction response.json

# Check API Gateway
curl -X POST https://your-api-id.execute-api.us-east-1.amazonaws.com/prod/race

# Check CloudFront distribution
curl -I https://your-distribution.cloudfront.net
```
