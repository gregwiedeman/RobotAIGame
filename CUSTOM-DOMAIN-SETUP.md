# 🌐 Custom Domain Setup Guide

This guide walks you through setting up a custom domain (e.g., `game.yourdomain.com`) for your Robot Race Game.

## Prerequisites

- Deployed Robot Race Game stack
- Custom domain name
- Access to your DNS provider (Cloudflare, Route53, GoDaddy, etc.)
- AWS CLI configured

## Overview

To use a custom domain with CloudFront, you need:
1. SSL/TLS certificate from AWS Certificate Manager (ACM)
2. DNS validation of the certificate
3. Updated CDK stack with certificate and domain
4. CNAME record pointing to CloudFront

**Important**: The certificate **must** be in the `us-east-1` region for CloudFront, regardless of where your other resources are deployed.

---

## Step 1: Request SSL Certificate

### Using AWS CLI

```bash
aws acm request-certificate \
  --domain-name game.yourdomain.com \
  --validation-method DNS \
  --region us-east-1
```

**Save the Certificate ARN** from the output. It looks like:
```
arn:aws:acm:us-east-1:123456789012:certificate/abc-123-def-456
```

### Using AWS Console

1. Go to AWS Certificate Manager in **us-east-1** region
2. Click "Request a certificate"
3. Choose "Request a public certificate"
4. Enter your domain: `game.yourdomain.com`
5. Choose "DNS validation"
6. Click "Request"
7. Note the Certificate ARN

---

## Step 2: Validate Certificate via DNS

### Get Validation Record

```bash
aws acm describe-certificate \
  --certificate-arn YOUR-CERT-ARN \
  --region us-east-1 \
  --query 'Certificate.DomainValidationOptions[0].ResourceRecord'
```

This returns something like:
```json
{
    "Name": "_abc123.game.yourdomain.com.",
    "Type": "CNAME",
    "Value": "_xyz789.acm-validations.aws."
}
```

### Add DNS Record

Add this CNAME record to your DNS provider:

**For Cloudflare:**
- Type: `CNAME`
- Name: `_abc123.game` (or full: `_abc123.game.yourdomain.com`)
- Target: `_xyz789.acm-validations.aws.`
- Proxy status: **DNS only** (gray cloud, not orange)
- TTL: Auto

**For Route53:**
```bash
# Create a JSON file with the record
cat > change-batch.json << EOF
{
  "Changes": [{
    "Action": "CREATE",
    "ResourceRecordSet": {
      "Name": "_abc123.game.yourdomain.com",
      "Type": "CNAME",
      "TTL": 300,
      "ResourceRecords": [{"Value": "_xyz789.acm-validations.aws"}]
    }
  }]
}
EOF

# Apply the change
aws route53 change-resource-record-sets \
  --hosted-zone-id YOUR-ZONE-ID \
  --change-batch file://change-batch.json
```

**For Other DNS Providers:**
- Add a CNAME record with the Name and Value from AWS
- Ensure there's no proxy/CDN in front of it

### Wait for Validation

Check certificate status:
```bash
aws acm describe-certificate \
  --certificate-arn YOUR-CERT-ARN \
  --region us-east-1 \
  --query 'Certificate.Status' \
  --output text
```

Wait until it shows `ISSUED` (usually 5-30 minutes).

---

## Step 3: Update CDK Stack

Edit `infrastructure/lib/robot-race-stack.js`:

### 1. Add ACM Import

At the top of the file, add:
```javascript
const acm = require('aws-cdk-lib/aws-certificatemanager');
```

### 2. Import Certificate

Before the CloudFront distribution definition, add:
```javascript
// Import SSL certificate for custom domain
const certificate = acm.Certificate.fromCertificateArn(
  this,
  'Certificate',
  'arn:aws:acm:us-east-1:YOUR-ACCOUNT-ID:certificate/YOUR-CERT-ID'
);
```

Replace with your actual Certificate ARN.

### 3. Update CloudFront Distribution

Find the `Distribution` definition and update it:

```javascript
const distribution = new cloudfront.Distribution(this, 'Distribution', {
  defaultBehavior: {
    origin: new origins.S3Origin(websiteBucket, {
      originAccessIdentity: originAccessIdentity
    }),
    viewerProtocolPolicy: cloudfront.ViewerProtocolPolicy.REDIRECT_TO_HTTPS
  },
  defaultRootObject: 'index.html',
  domainNames: ['game.yourdomain.com'],  // ADD THIS LINE
  certificate: certificate,              // ADD THIS LINE
  errorResponses: [
    {
      httpStatus: 404,
      responseHttpStatus: 200,
      responsePagePath: '/index.html'
    }
  ]
});
```

### Complete Example

```javascript
const cdk = require('aws-cdk-lib');
const s3 = require('aws-cdk-lib/aws-s3');
const s3deploy = require('aws-cdk-lib/aws-s3-deployment');
const cloudfront = require('aws-cdk-lib/aws-cloudfront');
const origins = require('aws-cdk-lib/aws-cloudfront-origins');
const lambda = require('aws-cdk-lib/aws-lambda');
const apigateway = require('aws-cdk-lib/aws-apigateway');
const acm = require('aws-cdk-lib/aws-certificatemanager');  // ADD THIS
const { Construct } = require('constructs');

class RobotRaceStack extends cdk.Stack {
  constructor(scope, id, props) {
    super(scope, id, props);

    // ... existing S3 bucket code ...

    // Import certificate
    const certificate = acm.Certificate.fromCertificateArn(
      this,
      'Certificate',
      'arn:aws:acm:us-east-1:123456789012:certificate/abc-123'
    );

    // CloudFront with custom domain
    const distribution = new cloudfront.Distribution(this, 'Distribution', {
      defaultBehavior: {
        origin: new origins.S3Origin(websiteBucket, {
          originAccessIdentity: originAccessIdentity
        }),
        viewerProtocolPolicy: cloudfront.ViewerProtocolPolicy.REDIRECT_TO_HTTPS
      },
      defaultRootObject: 'index.html',
      domainNames: ['game.yourdomain.com'],
      certificate: certificate,
      errorResponses: [
        {
          httpStatus: 404,
          responseHttpStatus: 200,
          responsePagePath: '/index.html'
        }
      ]
    });

    // ... rest of stack ...
  }
}
```

---

## Step 4: Deploy Updated Stack

```bash
cd infrastructure
cdk deploy
```

The deployment will update CloudFront with your custom domain and certificate.

---

## Step 5: Add DNS CNAME for Your Game

Now add a CNAME record pointing your domain to CloudFront:

### Get CloudFront Distribution URL

From the CDK deployment output, note the `WebsiteURL` (e.g., `d1234567890abc.cloudfront.net`).

Or get it via CLI:
```bash
aws cloudfront list-distributions \
  --query 'DistributionList.Items[0].DomainName' \
  --output text
```

### Add CNAME Record

**For Cloudflare:**
- Type: `CNAME`
- Name: `game` (or `game.yourdomain.com`)
- Target: `d1234567890abc.cloudfront.net`
- Proxy status: **DNS only** (gray cloud) - CloudFront handles SSL
- TTL: Auto

**For Route53:**
```bash
cat > game-cname.json << EOF
{
  "Changes": [{
    "Action": "CREATE",
    "ResourceRecordSet": {
      "Name": "game.yourdomain.com",
      "Type": "CNAME",
      "TTL": 300,
      "ResourceRecords": [{"Value": "d1234567890abc.cloudfront.net"}]
    }
  }]
}
EOF

aws route53 change-resource-record-sets \
  --hosted-zone-id YOUR-ZONE-ID \
  --change-batch file://game-cname.json
```

**For Other DNS Providers:**
- Add CNAME record: `game.yourdomain.com` → `d1234567890abc.cloudfront.net`

---

## Step 6: Test

Wait 5-10 minutes for DNS propagation, then test:

```bash
# Test DNS resolution
dig game.yourdomain.com

# Test HTTPS
curl -I https://game.yourdomain.com/

# Test in browser
open https://game.yourdomain.com/
```

You should see:
- ✅ Valid SSL certificate
- ✅ HTTPS connection
- ✅ Game loads correctly

---

## Troubleshooting

### Certificate Stuck in PENDING_VALIDATION

**Problem**: Certificate status doesn't change to ISSUED.

**Solutions**:
1. Verify DNS CNAME record is correct (check for typos)
2. Ensure no proxy/CDN is in front of validation record (Cloudflare: use gray cloud)
3. Wait up to 30 minutes
4. Check DNS propagation: `dig _abc123.game.yourdomain.com CNAME`

### SSL Certificate Error in Browser

**Problem**: Browser shows "Your connection is not private" or certificate error.

**Solutions**:
1. Verify certificate is in `us-east-1` region
2. Check `domainNames` in CDK stack matches your domain exactly
3. Ensure certificate status is `ISSUED`
4. Wait 10-15 minutes after deployment for CloudFront to update

### DNS Not Resolving

**Problem**: `game.yourdomain.com` doesn't resolve or shows wrong IP.

**Solutions**:
1. Verify CNAME record is correct
2. Check DNS propagation: `dig game.yourdomain.com`
3. Wait up to 48 hours for full DNS propagation (usually 5-10 minutes)
4. Clear DNS cache: `sudo dscacheutil -flushcache` (macOS)

### Cloudflare Proxy Issues

**Problem**: SSL errors or redirect loops with Cloudflare.

**Solution**: Set proxy status to **DNS only** (gray cloud) for both records:
- Validation CNAME: `_abc123.game`
- Game CNAME: `game`

CloudFront handles SSL and caching - Cloudflare proxy interferes.

### Multiple Domains

To add multiple domains (e.g., `game.yourdomain.com` and `www.game.yourdomain.com`):

1. Request certificate with both domains:
```bash
aws acm request-certificate \
  --domain-name game.yourdomain.com \
  --subject-alternative-names www.game.yourdomain.com \
  --validation-method DNS \
  --region us-east-1
```

2. Validate both domains (AWS provides 2 CNAME records)

3. Update CDK stack:
```javascript
domainNames: ['game.yourdomain.com', 'www.game.yourdomain.com'],
```

4. Add CNAME records for both domains

---

## Cost

Custom domain setup has **no additional cost**:
- ✅ ACM certificates: **FREE**
- ✅ CloudFront custom domain: **FREE** (included)
- ✅ DNS queries: Minimal (covered by DNS provider)

---

## Summary Checklist

- [ ] Request SSL certificate in us-east-1
- [ ] Add validation CNAME to DNS
- [ ] Wait for certificate status: ISSUED
- [ ] Update CDK stack with certificate ARN and domain
- [ ] Deploy updated stack
- [ ] Add game CNAME to DNS
- [ ] Test: https://game.yourdomain.com/

---

**Need help?** Check the [README.md](README.md) troubleshooting section or [QUICK-REFERENCE.md](QUICK-REFERENCE.md) for common commands.
