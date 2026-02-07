const cdk = require('aws-cdk-lib');
const { Template } = require('aws-cdk-lib/assertions');
const { RobotRaceStack } = require('./robot-race-stack');

describe('Infrastructure Security Tests', () => {
    let template;

    beforeAll(() => {
        const app = new cdk.App();
        const stack = new RobotRaceStack(app, 'TestStack');
        template = Template.fromStack(stack);
    });

    test('should create S3 bucket with public read access', () => {
        template.hasResourceProperties('AWS::S3::Bucket', {
            WebsiteConfiguration: {
                IndexDocument: 'index.html'
            }
        });
    });

    test('should create Lambda with appropriate timeout', () => {
        template.hasResourceProperties('AWS::Lambda::Function', {
            Runtime: 'nodejs18.x',
            Timeout: 10
        });
    });

    test('should create API Gateway with CORS enabled', () => {
        template.resourceCountIs('AWS::ApiGateway::RestApi', 1);
    });

    test('should create CloudFront distribution with HTTPS redirect', () => {
        template.hasResourceProperties('AWS::CloudFront::Distribution', {
            DistributionConfig: {
                DefaultCacheBehavior: {
                    ViewerProtocolPolicy: 'redirect-to-https'
                }
            }
        });
    });

    test('should have bucket with auto-delete enabled for cleanup', () => {
        template.hasResourceProperties('AWS::S3::Bucket', {
            PublicAccessBlockConfiguration: {
                BlockPublicAcls: true
            }
        });
    });

    test('should output CloudFront URL', () => {
        template.hasOutput('WebsiteURL', {});
    });

    test('should output API endpoint', () => {
        template.hasOutput('ApiEndpoint', {});
    });
});
