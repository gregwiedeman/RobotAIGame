#!/bin/bash

echo "🤖 Deploying Robot Race Game..."

# Install dependencies
echo "📦 Installing dependencies..."
npm install
cd infrastructure && npm install && cd ..

# Deploy infrastructure
echo "🚀 Deploying to AWS..."
cd infrastructure
cdk deploy --require-approval never

echo "✅ Deployment complete!"
echo "Check the outputs above for your CloudFront URL and API endpoint"
