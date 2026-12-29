# Contributing to TechTrove

Thank you for your interest in contributing to the TechTrove Sales Management and Invoice Generation System!

We welcome contributions from developers of all experience levels who want to improve this open-source project.

## Ways to Contribute

- Report bugs and technical issues.
- Suggest new features and improvements.
- Improve documentation.
- Fix existing bugs.
- Improve security and application performance.
- Add automated tests.
- Improve the user interface and accessibility.
- Enhance PDF invoice and reporting functionality.

## Getting Started

1. Fork this repository.
2. Clone your fork to your local machine.
3. Install the required dependencies:

   ```bash
   npm ci
   ```

4. Create a local `.env` file using `.env.example` as a template.
5. Configure your own MongoDB development database.
6. Start the application:

   ```bash
   node --env-file=.env index.js
   ```

7. Create a new branch for your contribution:

   ```bash
   git checkout -b feature/your-feature-name
   ```

## Coding Guidelines

- Write clean, readable and maintainable code.
- Follow the existing project architecture.
- Use meaningful variable and function names.
- Include comments where necessary.
- Validate user inputs.
- Handle errors appropriately.
- Test your changes before submitting them.
- Avoid unrelated changes in pull requests.

## Reporting Bugs

When reporting a bug, please include:

- A clear description of the problem.
- Steps to reproduce the issue.
- Expected behavior.
- Actual behavior.
- Screenshots or sanitized error messages, if applicable.
- Your operating system and Node.js version.

## Submitting Pull Requests

1. Make your changes in a dedicated branch.
2. Review and test your changes.
3. Write a descriptive commit message.
4. Push your branch to your fork.
5. Open a pull request against the main repository.
6. Explain the purpose of your changes and how they were tested.

## Commit Message Guidelines

Use clear and descriptive commit messages.

Examples:

- `feat: add customer search functionality`
- `fix: prevent negative product stock`
- `docs: improve installation instructions`
- `test: add sales calculation tests`
- `security: improve database configuration`
- `refactor: simplify invoice generation`

## Security and Privacy

Never commit:

- Database credentials.
- API keys or access tokens.
- Private environment variables.
- Real customer information.
- Confidential financial records.

If you discover a security vulnerability, contact the project maintainer privately rather than publishing sensitive details in a public issue.

## Community Standards

Please communicate respectfully, provide constructive feedback and maintain a welcoming environment for contributors of all backgrounds and experience levels.

## License

By contributing to this project, you agree that your contributions will be distributed under the project's MIT License.

## Maintainer

BabaTunde Afolabi Olatunde

GitHub: https://github.com/afooh1

Thank you for helping improve TechTrove!
