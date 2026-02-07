---
inclusion: auto
---

# Coding Standards for Robot Race Game

## JavaScript Style Guide

### General Rules
- Use `const` for immutable variables, `let` for mutable
- Use arrow functions for callbacks
- Use template literals for string interpolation
- Always use semicolons
- Use 4-space indentation

### Security Best Practices
1. **XSS Prevention**: Always use `textContent` instead of `innerHTML` for user-generated content
2. **Input Validation**: Validate all inputs against allowed values
3. **HTTPS Only**: Never use HTTP endpoints in production
4. **No Secrets**: Never commit API keys, passwords, or secrets
5. **CORS**: Configure CORS appropriately (restrict origins in production)

### Lambda Functions
- Keep handlers simple and focused
- Return proper HTTP status codes
- Include CORS headers in all responses
- Use structured logging
- Handle errors gracefully

### Frontend Code
- Separate concerns (HTML structure, CSS styling, JS behavior)
- Use semantic HTML elements
- Implement progressive enhancement
- Handle API failures with fallbacks
- Use CSS animations for smooth UX

### CDK Infrastructure
- Use removal policies appropriately
- Tag all resources
- Output important values (URLs, endpoints)
- Use environment variables for configuration
- Follow least privilege principle for IAM

## Testing Requirements
- Unit tests for all Lambda functions
- Security tests for XSS/injection vulnerabilities
- Infrastructure tests for CDK stacks
- Minimum 80% code coverage

## Git Commit Messages
- Use present tense ("Add feature" not "Added feature")
- Reference issue numbers when applicable
- Keep first line under 50 characters
- Provide detailed description in body

## Code Review Checklist
- [ ] Tests pass
- [ ] Security audit passes
- [ ] No hardcoded credentials
- [ ] HTTPS enforced
- [ ] Error handling implemented
- [ ] Documentation updated
