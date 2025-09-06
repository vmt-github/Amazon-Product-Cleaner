# Contributing to Amazon Product Cleaner

Thank you for your interest in contributing to the Amazon Product Cleaner Firefox extension! This project aims to enhance the Amazon shopping experience by hiding Amazon Basics and sponsored items on search results pages. We welcome contributions from the community, including bug fixes, new features, documentation improvements, and more.

## Getting Started

### Prerequisites
- **Firefox Browser**: Ensure you have the latest version of Firefox installed to test the extension.
- **Git**: Install Git from [git-scm.com](https://git-scm.com) to clone and manage the repository.
- **Text Editor**: Use a code editor like VS Code, Sublime Text, or any IDE for editing JavaScript and JSON files.
- **Basic Knowledge**: Familiarity with JavaScript, HTML, and Firefox WebExtensions APIs is helpful.

### Setting Up the Project
1. **Fork the Repository**:
   - Click the "Fork" button on the [GitHub repository page](https://github.com/your-username/amazon-product-cleaner) to create a copy under your GitHub account.
2. **Clone Your Fork**:
   ```bash
   git clone https://github.com/your-username/amazon-product-cleaner.git
   cd amazon-product-cleaner
   ```
3. **Test the Extension**:
   - Open Firefox and navigate to `about:debugging#/runtime/this-firefox`.
   - Click "Load Temporary Add-on" and select the `manifest.json` file in the project directory to test changes.
4. **Install Dependencies** (if applicable):
   - This project currently has no external dependencies. If new ones are added (e.g., for testing), they will be listed here.

## How to Contribute

### Reporting Issues
- Check the [Issues](https://github.com/your-username/amazon-product-cleaner/issues) page to avoid duplicates.
- Create a new issue with:
  - A clear title and description.
  - Steps to reproduce the bug or feature request.
  - Screenshots or logs (e.g., from Firefox’s Browser Console, Ctrl+Shift+J).
  - Your Firefox version and operating system.

### Submitting Changes
1. **Create a Branch**:
   - From the `main` branch, create a new branch for your changes:
     ```bash
     git checkout -b feature/your-feature-name
     ```
   - Use descriptive branch names (e.g., `fix/bug-sponsered-items`, `feature/custom-filters`).
2. **Make Changes**:
   - Edit files (e.g., `hide-amazon-items.js` for script changes, `manifest.json` for permissions).
   - Follow the coding standards below.
   - Test locally in Firefox to ensure the extension works as expected.
3. **Commit Changes**:
   - Write clear, concise commit messages:
     ```bash
     git commit -m "Add feature to hide Amazon Choice badges"
     ```
4. **Push to Your Fork**:
   ```bash
   git push origin feature/your-feature-name
   ```
5. **Create a Pull Request (PR)**:
   - Go to your fork on GitHub and click "New Pull Request."
   - Select your branch and target the `main` branch of the original repository.
   - Provide a detailed PR description, including:
     - What the change does.
     - Related issue number (e.g., "Fixes #12").
     - Any testing steps or screenshots.
   - Submit the PR for review.

### Coding Standards
- **JavaScript**:
  - Use ES6+ syntax where appropriate.
  - Follow consistent indentation (2 spaces).
  - Add comments for complex logic in `hide-amazon-items.js`.
  - Avoid inline scripts; keep all code in separate JS files.
- **Manifest**:
  - Ensure `manifest.json` adheres to Firefox’s Manifest V2 (or V3 if migrated) requirements.
  - Validate JSON syntax using a linter or `jq . manifest.json`.
- **Performance**:
  - Optimize content scripts to minimize impact on page load times.
  - Test on various Amazon domains (e.g., .com, .co.uk) to ensure compatibility.
- **Accessibility**:
  - Ensure changes don’t break accessibility (e.g., maintain ARIA attributes if modifying DOM).

### Testing
- Test changes on multiple Amazon domains listed in `manifest.json` (e.g., `https://www.amazon.com/s?k=test`).
- Verify in Firefox’s Browser Console (Ctrl+Shift+J) for errors or warnings.
- Ensure no regressions in existing functionality (e.g., hiding sponsored items still works).
- If adding new features, include test instructions in your PR.

## Code of Conduct
- Be respectful and inclusive in all interactions.
- Follow the [Contributor Covenant Code of Conduct](https://www.contributor-covenant.org/version/2/0/code_of_conduct/).

## Areas for Contribution
- **Bug Fixes**: Fix issues with hiding Amazon Basics or sponsored items.
- **New Features**: Add support for filtering other elements (e.g., Amazon Choice badges) or custom user filters.
- **Documentation**: Improve this `CONTRIBUTING.md`, `README.md`, or add usage guides.
- **Localization**: Add support for non-English Amazon domains or UI translations.
- **Performance**: Optimize DOM manipulation in `hide-amazon-items.js`.

## Contact
For questions, reach out via [GitHub Issues](https://github.com/your-username/amazon-product-cleaner/issues) or [your support email or website].

Thank you for helping make Amazon Product Cleaner better!