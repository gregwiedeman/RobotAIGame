const cdk = require('aws-cdk-lib');
const s3 = require('aws-cdk-lib/aws-s3');
const s3deploy = require('aws-cdk-lib/aws-s3-deployment');
const cloudfront = require('aws-cdk-lib/aws-cloudfront');
const origins = require('aws-cdk-lib/aws-cloudfront-origins');
const lambda = require('aws-cdk-lib/aws-lambda');
const apigateway = require('aws-cdk-lib/aws-apigateway');
const acm = require('aws-cdk-lib/aws-certificatemanager');
const { Construct } = require('constructs');

// Load configuration
let config;
try {
  config = require('../config.js');
} catch (e) {
  console.log('No config.js found, using config.example.js');
  config = require('../config.example.js');
}

class RobotRaceStack extends cdk.Stack {
  constructor(scope, id, props) {
    super(scope, id, props);

    // S3 bucket for frontend (private bucket with CloudFront access)
    const websiteBucket = new s3.Bucket(this, 'WebsiteBucket', {
      removalPolicy: cdk.RemovalPolicy.DESTROY,
      autoDeleteObjects: true,
      blockPublicAccess: s3.BlockPublicAccess.BLOCK_ALL
    });

    // Lambda function for race logic
    const raceFunction = new lambda.Function(this, 'RaceFunction', {
      runtime: lambda.Runtime.NODEJS_18_X,
      handler: 'race-handler.handler',
      code: lambda.Code.fromAsset('../lambda'),
      timeout: cdk.Duration.seconds(10)
    });

    // API Gateway
    const api = new apigateway.RestApi(this, 'RaceApi', {
      restApiName: 'Robot Race API',
      defaultCorsPreflightOptions: {
        allowOrigins: apigateway.Cors.ALL_ORIGINS,
        allowMethods: apigateway.Cors.ALL_METHODS
      }
    });

    const raceIntegration = new apigateway.LambdaIntegration(raceFunction);
    api.root.addResource('race').addMethod('POST', raceIntegration);

    // CloudFront Origin Access Identity
    const originAccessIdentity = new cloudfront.OriginAccessIdentity(this, 'OAI', {
      comment: 'OAI for Robot Race website'
    });

    // Grant CloudFront read access to the bucket
    websiteBucket.grantRead(originAccessIdentity);

    // CloudFront distribution configuration
    const distributionConfig = {
      defaultBehavior: {
        origin: new origins.S3Origin(websiteBucket, {
          originAccessIdentity: originAccessIdentity
        }),
        viewerProtocolPolicy: cloudfront.ViewerProtocolPolicy.REDIRECT_TO_HTTPS
      },
      defaultRootObject: 'index.html',
      errorResponses: [
        {
          httpStatus: 404,
          responseHttpStatus: 200,
          responsePagePath: '/index.html'
        }
      ]
    };

    // Add custom domain if enabled in config
    if (config.customDomain.enabled) {
      const certificate = acm.Certificate.fromCertificateArn(
        this,
        'Certificate',
        config.customDomain.certificateArn
      );
      distributionConfig.domainNames = [config.customDomain.domainName];
      distributionConfig.certificate = certificate;
      
      console.log(`✅ Custom domain enabled: ${config.customDomain.domainName}`);
    } else {
      console.log('ℹ️  Custom domain disabled - using CloudFront URL only');
    }

    // CloudFront distribution
    const distribution = new cloudfront.Distribution(this, 'Distribution', distributionConfig);

    // Deploy frontend to S3
    new s3deploy.BucketDeployment(this, 'DeployWebsite', {
      sources: [s3deploy.Source.asset('../frontend')],
      destinationBucket: websiteBucket,
      distribution,
      distributionPaths: ['/*']
    });

    // Outputs
    new cdk.CfnOutput(this, 'WebsiteURL', {
      value: config.customDomain.enabled 
        ? `https://${config.customDomain.domainName}` 
        : `https://${distribution.distributionDomainName}`,
      description: 'Website URL'
    });

    new cdk.CfnOutput(this, 'CloudFrontURL', {
      value: distribution.distributionDomainName,
      description: 'CloudFront Distribution URL'
    });

    new cdk.CfnOutput(this, 'ApiEndpoint', {
      value: api.url + 'race',
      description: 'API Gateway endpoint'
    });
  }
}

module.exports = { RobotRaceStack };
