#!/usr/bin/env node
const cdk = require('aws-cdk-lib');
const { RobotRaceStack } = require('../lib/robot-race-stack');

const app = new cdk.App();
new RobotRaceStack(app, 'RobotRaceStack', {
  env: {
    account: process.env.CDK_DEFAULT_ACCOUNT,
    region: process.env.CDK_DEFAULT_REGION || 'us-east-1'
  }
});
