#!/bin/bash

echo "🔍 Pre-Deployment Verification"
echo "=============================="
echo ""

ERRORS=0

# Check AWS CLI
echo "1. Checking AWS CLI..."
if command -v aws &> /dev/null; then
    echo "   ✅ AWS CLI installed"
    AWS_PROFILE=$(aws configure list | grep profile | awk '{print $2}')
    echo "   📋 Using profile: ${AWS_PROFILE:-default}"
else
    echo "   ❌ AWS CLI not found"
    ERRORS=$((ERRORS + 1))
fi
echo ""

# Check Node.js
echo "2. Checking Node.js..."
if command -v node &> /dev/null; then
    NODE_VERSION=$(node --version)
    echo "   ✅ Node.js installed: $NODE_VERSION"
else
    echo "   ❌ Node.js not found"
    ERRORS=$((ERRORS + 1))
fi
echo ""

# Check CDK
echo "3. Checking AWS CDK..."
if command -v cdk &> /dev/null; then
    CDK_VERSION=$(cdk --version)
    echo "   ✅ CDK installed: $CDK_VERSION"
else
    echo "   ⚠️  CDK not found - install with: npm install -g aws-cdk"
    ERRORS=$((ERRORS + 1))
fi
echo ""

# Run security audit
echo "4. Running security audit..."
node security-audit.js
if [ $? -eq 0 ]; then
    echo "   ✅ Security audit passed"
else
    echo "   ❌ Security audit failed"
    ERRORS=$((ERRORS + 1))
fi
echo ""

# Check file structure
echo "5. Verifying file structure..."
REQUIRED_FILES=(
    "frontend/index.html"
    "frontend/style.css"
    "frontend/app.js"
    "lambda/race-handler.js"
    "infrastructure/lib/robot-race-stack.js"
    "infrastructure/bin/app.js"
)

for file in "${REQUIRED_FILES[@]}"; do
    if [ -f "$file" ]; then
        echo "   ✅ $file"
    else
        echo "   ❌ Missing: $file"
        ERRORS=$((ERRORS + 1))
    fi
done
echo ""

# Summary
echo "=============================="
if [ $ERRORS -eq 0 ]; then
    echo "✅ All checks passed! Ready to deploy."
    echo ""
    echo "Next steps:"
    echo "  1. cd infrastructure"
    echo "  2. cdk bootstrap (first time only)"
    echo "  3. cdk deploy"
    exit 0
else
    echo "❌ $ERRORS check(s) failed. Please fix before deploying."
    exit 1
fi
