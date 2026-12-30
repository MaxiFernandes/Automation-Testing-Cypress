<h1 align="left">Cypress Automation Framework 🚀</h1>

[![Cypress Regression Tests](https://github.com/MaxiFernandes/Automation-Testing-Cypress/actions/workflows/cypress.yml/badge.svg)](https://github.com/MaxiFernandes/Automation-Testing-Cypress/actions/workflows/cypress.yml)
###

<p align="left">UI and API Automation Framework built with Cypress and JavaScript, implementing Page Object Model (POM), API Interception, HTTP Request/Response Validation, HTML Reporting, and GitHub Actions CI/CD integration.</p>

###

<h2 align="left">🛠 Tech Stack</h2>

###

* Cypress
* JavaScript
* Mochawesome Reporter
* GitHub Actions
* Node.js
* Faker.js

###

<h2 align="left">📌 Features</h2>

###

* UI and API End-to-End Testing
* Page Object Model (POM)
* API Interception using cy.intercept()
* API Testing using cy.request()
* HTTP Request and Response Validation
* Regression Test Suite
* Known Bugs Isolation
* Environment Variables Configuration
* Clean and Scalable Structure
* CI/CD with GitHub Actions
* HTML Reporting
* Automatic Screenshots on Failure
* Video Recording

###

<h2 align="left">📁 Project Structure</h2>

###

```text
cypress/
│
├── e2e/
│   ├── regression/
│   └── known-bugs/
│
├── fixtures/
├── pages/
├── reports/
├── screenshots/
├── support/
└── videos/
```

###

<h2 align="left">⚙️ Installation</h2>

###

* Clone repository: → `git clone https://github.com/MaxiFernandes/Automation-Testing-Cypress.git`  
* Install dependencies: → `npm install`  

###

<h2 align="left">▶️ Run Tests</h2>

###

* Open Cypress UI → `npm run cy:open`
* Run all tests → `npm run cy:run`
* Run regression suite → `npm run regression`
* Run known bugs suite → `npm run known-bugs`

###

<h2 align="left">📈 Reporting</h2>

###

This framework generates:

* HTML Reports
* Screenshots on failures
* Execution videos

Reports are generated automatically after execution.

###

<h2 align="left">🔄 CI/CD</h2>

###

GitHub Actions is configured to:

* Run regression suite automatically
* Generate artifacts
* Upload screenshots, videos and HTML reports
* Keep CI pipeline stable

###

<h2 align="left">🐞 Known Bugs</h2>

###

Known application issues are isolated under:

cypress/e2e/known-bugs

This prevents unstable scenarios from affecting CI stability.

###

<h2 align="left">👨‍💻 Author</h2>

###

Maximiliano Fernandes

QA Automation Engineer

