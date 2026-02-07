# Changelog

## [1.0.0] - 2026-02-07

### Added
- Initial release of AI Robot Race Game
- 5 AI robots: ChatGPT, Claude, Gemini, Copilot, Grok
- Weighted random algorithm (35% win rate for user's selection)
- Serverless architecture with AWS CDK
- Comprehensive testing suite
- Security audit tooling
- Custom domain support
- Complete documentation

### Features
- **Frontend**: Animated robot racing game
- **Backend**: Lambda with weighted random selection
- **Infrastructure**: AWS CDK for easy deployment
- **Testing**: Unit tests, security tests, infrastructure tests
- **Documentation**: README, algorithm docs, custom domain guide
- **Cost**: ~$0.50-1/month for typical usage

### Game Algorithm
- User's selected robot: 35% win rate
- Other robots: 16.25% each
- Industry best practice for casual gaming engagement

### Security
- HTTPS enforced via CloudFront
- Private S3 bucket with Origin Access Identity
- CORS configured
- XSS prevention
- Input validation
- No user data collection

### Documentation
- README.md - Main documentation
- GAME-ALGORITHM.md - Technical details of win rate
- CUSTOM-DOMAIN-SETUP.md - Domain setup guide
- QUICK-REFERENCE.md - Common commands
- .kiro/steering/ - Kiro AI project documentation

### Infrastructure
- S3 + CloudFront for static hosting
- API Gateway + Lambda for backend
- AWS CDK for Infrastructure as Code
- Supports custom domains with ACM certificates

---

## Development Notes

This project was built with:
- AWS CDK v2.120.0+
- Node.js 18.x
- Jest for testing
- Python Diagrams for architecture visualization

## Deployment

See [README.md](README.md) for complete deployment instructions.

## License

MIT License - See LICENSE file for details.
