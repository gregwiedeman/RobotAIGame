---
inclusion: manual
---

# Security Checklist

## Pre-Deployment Security Review

### Infrastructure Security
- [ ] HTTPS enforced on CloudFront (redirect-to-https)
- [ ] S3 bucket has appropriate public access settings
- [ ] Lambda has minimal IAM permissions
- [ ] API Gateway has rate limiting configured
- [ ] CloudWatch logging enabled for all services
- [ ] No hardcoded credentials in code
- [ ] Environment variables used for configuration

### Application Security
- [ ] CORS configured appropriately
- [ ] Input validation on all user inputs
- [ ] XSS prevention (using textContent, not innerHTML)
- [ ] No SQL injection vectors (not applicable - no database)
- [ ] Error messages don't expose sensitive info
- [ ] API endpoints use POST for state changes
- [ ] Content Security Policy headers configured

### Data Security
- [ ] No PII collected or stored
- [ ] No session data persisted
- [ ] No cookies used
- [ ] API responses don't leak sensitive data
- [ ] Logs don't contain sensitive information

### Testing
- [ ] Security audit script passes
- [ ] Unit tests cover security scenarios
- [ ] Manual penetration testing completed
- [ ] OWASP Top 10 vulnerabilities checked

### Monitoring
- [ ] CloudWatch alarms for unusual activity
- [ ] API Gateway throttling configured
- [ ] Lambda concurrent execution limits set
- [ ] Cost alerts configured

## Post-Deployment Verification
- [ ] HTTPS certificate valid
- [ ] API endpoints respond correctly
- [ ] CORS working from expected origins
- [ ] No console errors in browser
- [ ] CloudWatch logs showing expected traffic
- [ ] Cost within expected range

## Incident Response Plan
1. Monitor CloudWatch alarms
2. Check API Gateway metrics for anomalies
3. Review Lambda logs for errors
4. Disable API Gateway stage if needed
5. Roll back via CDK if necessary

## Regular Maintenance
- [ ] Review CloudWatch logs weekly
- [ ] Update dependencies monthly
- [ ] Review AWS costs monthly
- [ ] Test disaster recovery quarterly
- [ ] Security audit quarterly
