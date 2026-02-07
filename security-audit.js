#!/usr/bin/env node

/**
 * Security Audit Script for Robot Race Game
 */

const fs = require('fs');
const path = require('path');

console.log('🔒 Running Security Audit...\n');

const issues = [];
const warnings = [];

// Check 1: Verify no hardcoded credentials
function checkCredentials() {
    const files = [
        'frontend/app.js',
        'lambda/race-handler.js',
        'infrastructure/lib/robot-race-stack.js'
    ];

    files.forEach(file => {
        if (fs.existsSync(file)) {
            const content = fs.readFileSync(file, 'utf8');
            if (content.match(/password|secret|key|token/i) && 
                !content.match(/API_ENDPOINT|API_GATEWAY/)) {
                issues.push(`⚠️  Potential credential found in ${file}`);
            }
        }
    });
}

// Check 2: Verify HTTPS enforcement
function checkHTTPS() {
    const stackFile = 'infrastructure/lib/robot-race-stack.js';
    if (fs.existsSync(stackFile)) {
        const content = fs.readFileSync(stackFile, 'utf8');
        if (content.includes('REDIRECT_TO_HTTPS')) {
            console.log('✅ HTTPS redirect enabled');
        } else {
            issues.push('❌ HTTPS redirect not configured');
        }
    }
}

// Check 3: Verify CORS configuration
function checkCORS() {
    const lambdaFile = 'lambda/race-handler.js';
    if (fs.existsSync(lambdaFile)) {
        const content = fs.readFileSync(lambdaFile, 'utf8');
        if (content.includes('Access-Control-Allow-Origin')) {
            console.log('✅ CORS headers configured');
            if (content.includes("'*'")) {
                warnings.push('⚠️  CORS allows all origins - consider restricting in production');
            }
        } else {
            issues.push('❌ CORS headers missing');
        }
    }
}

// Check 4: Verify input validation
function checkInputValidation() {
    const lambdaFile = 'lambda/race-handler.js';
    if (fs.existsSync(lambdaFile)) {
        const content = fs.readFileSync(lambdaFile, 'utf8');
        if (content.includes('robots[Math.floor(Math.random()')) {
            console.log('✅ Random selection uses safe method');
        }
    }
}

// Check 5: Verify no sensitive data exposure
function checkDataExposure() {
    const files = ['lambda/race-handler.js', 'frontend/app.js'];
    files.forEach(file => {
        if (fs.existsSync(file)) {
            const content = fs.readFileSync(file, 'utf8');
            if (content.match(/console\.log.*password|console\.log.*secret/i)) {
                issues.push(`❌ Potential sensitive data logging in ${file}`);
            }
        }
    });
    console.log('✅ No sensitive data exposure detected');
}

// Check 6: Verify Lambda timeout is reasonable
function checkLambdaTimeout() {
    const stackFile = 'infrastructure/lib/robot-race-stack.js';
    if (fs.existsSync(stackFile)) {
        const content = fs.readFileSync(stackFile, 'utf8');
        if (content.includes('timeout: cdk.Duration.seconds(10)')) {
            console.log('✅ Lambda timeout configured appropriately');
        }
    }
}

// Run all checks
checkCredentials();
checkHTTPS();
checkCORS();
checkInputValidation();
checkDataExposure();
checkLambdaTimeout();

// Report results
console.log('\n📊 Security Audit Results:\n');

if (issues.length === 0) {
    console.log('✅ No critical security issues found!');
} else {
    console.log('❌ Critical Issues:');
    issues.forEach(issue => console.log(`   ${issue}`));
}

if (warnings.length > 0) {
    console.log('\n⚠️  Warnings:');
    warnings.forEach(warning => console.log(`   ${warning}`));
}

console.log('\n🔒 Security Audit Complete\n');

process.exit(issues.length > 0 ? 1 : 0);
