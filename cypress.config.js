
const { defineConfig } = require("cypress");

module.exports = defineConfig({

  reporter: 'cypress-mochawesome-reporter',

  reporterOptions: {
    reportDir: 'cypress/reports',
    overwrite: false,
    html: true,
    json: true,
    charts: true
  },

  video: true,
  screenshotOnRunFailure: true,
  videosFolder: 'cypress/videos',
  screenshotsFolder: 'cypress/screenshots',

  // Configuración pública
  expose: {
    routes: {
      login: '/web/index.php/auth/login',
      dashboard: '/web/index.php/dashboard/index',
      pim: '/web/index.php/pim/viewEmployeeList',
      myInfo: '/web/index.php/pim/viewPersonalDetails/empNumber/7',
      buzz: '/web/index.php/buzz/viewBuzz'
    }
  },

  e2e: {

    baseUrl: 'https://opensource-demo.orangehrmlive.com',

    chromeWebSecurity: false,

    setupNodeEvents(on, config) {
      require('cypress-mochawesome-reporter/plugin')(on);
      return config;
    },

    // Datos sensibles
    env: {
      AdminUser: {
        username: "Admin",
        password: "admin123",
        newPassword: "admin1234",
        licenseExpires: "2025-12-12",
        birthday: "2000-8-8"
      }
    }
  },
});
