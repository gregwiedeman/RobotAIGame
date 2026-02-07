#!/bin/bash

echo "🧪 Running All Tests..."
echo ""

# Colors
GREEN='\033[0;32m'
RED='\033[0;31m'
NC='\033[0m' # No Color

FAILED=0

# Test Lambda
echo "📦 Testing Lambda..."
cd lambda
npm install --silent
npm test
if [ $? -eq 0 ]; then
    echo -e "${GREEN}✅ Lambda tests passed${NC}"
else
    echo -e "${RED}❌ Lambda tests failed${NC}"
    FAILED=1
fi
cd ..
echo ""

# Test Frontend
echo "🎨 Testing Frontend..."
cd frontend
npm install --silent
npm test
if [ $? -eq 0 ]; then
    echo -e "${GREEN}✅ Frontend tests passed${NC}"
else
    echo -e "${RED}❌ Frontend tests failed${NC}"
    FAILED=1
fi
cd ..
echo ""

# Test Infrastructure
echo "🏗️  Testing Infrastructure..."
cd infrastructure
npm install --silent
npm test
if [ $? -eq 0 ]; then
    echo -e "${GREEN}✅ Infrastructure tests passed${NC}"
else
    echo -e "${RED}❌ Infrastructure tests failed${NC}"
    FAILED=1
fi
cd ..
echo ""

# Security Audit
echo "🔒 Running Security Audit..."
node security-audit.js
if [ $? -eq 0 ]; then
    echo -e "${GREEN}✅ Security audit passed${NC}"
else
    echo -e "${RED}❌ Security audit failed${NC}"
    FAILED=1
fi
echo ""

# Summary
if [ $FAILED -eq 0 ]; then
    echo -e "${GREEN}🎉 All tests passed! Ready to deploy.${NC}"
    exit 0
else
    echo -e "${RED}❌ Some tests failed. Please fix before deploying.${NC}"
    exit 1
fi
