---
inclusion: manual
---

# Testing Guide

## Running Tests

### All Tests
```bash
chmod +x test-all.sh
./test-all.sh
```

### Individual Test Suites

**Lambda Tests**
```bash
cd lambda
npm install
npm test
```

**Frontend Tests**
```bash
cd frontend
npm install
npm test
```

**Infrastructure Tests**
```bash
cd infrastructure
npm install
npm test
```

**Security Audit**
```bash
node security-audit.js
```

## Test Coverage

Each component has minimum coverage requirements:
- Lambda: 80% coverage
- Frontend: 70% coverage
- Infrastructure: 70% coverage

## What We Test

### Lambda Function Tests
- Returns correct HTTP status codes
- Produces valid random winners
- Includes proper CORS headers
- Returns JSON responses
- Handles errors gracefully

### Frontend Security Tests
- XSS prevention (no script injection)
- Input validation (robot names)
- HTTPS enforcement
- API error handling
- DOM manipulation safety

### Infrastructure Tests
- S3 bucket configuration
- Lambda timeout settings
- API Gateway CORS setup
- CloudFront HTTPS redirect
- Resource outputs

### Security Audit
- No hardcoded credentials
- HTTPS enforcement
- CORS configuration
- Input validation
- No sensitive data exposure
- Appropriate timeouts

## Pre-Deployment Checklist

Before deploying, ensure:
1. ✅ All unit tests pass
2. ✅ Security audit passes
3. ✅ Code coverage meets thresholds
4. ✅ No console errors
5. ✅ Manual testing completed

## Continuous Integration

Consider setting up GitHub Actions or similar:
```yaml
name: Test
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
      - run: ./test-all.sh
```
