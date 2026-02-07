// Configuration template
// Copy this file to config.js and update with your values

module.exports = {
  customDomain: {
    // Set to true to use a custom domain with your deployment
    enabled: false,
    
    // Your custom domain name (e.g., game.yourdomain.com)
    domainName: 'game.yourdomain.com',
    
    // Your ACM certificate ARN (must be in us-east-1 region for CloudFront)
    // Get this from: aws acm list-certificates --region us-east-1
    certificateArn: 'arn:aws:acm:us-east-1:YOUR-ACCOUNT-ID:certificate/YOUR-CERT-ID'
  }
};
