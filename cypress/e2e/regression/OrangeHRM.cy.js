const {home} = require('../../pages/OrangeHRM') // POM
const {dashboard} = require('../../pages/OrangeDashboard') //POM
const { login, pim, myInfo, buzz } = Cypress.expose('routes')
import { faker, Faker } from '@faker-js/faker' // Faker - Random Data

describe('OrangeHRM', ()=> {

    beforeEach('Ingresar a la pagina', () => {

        cy.env(['AdminUser']).then(({ AdminUser }) => {

            const { username, password } = AdminUser;

            // Visitar la página de Login
            cy.visit(login);

            // Realizar Login
            home.enterUsername(username);
            home.enterPassword(password);
            home.submitButton();

            // Validar que el login fue exitoso
            cy.url().should('contain', 'dashboard/index');
            dashboard.elements.miCuenta().should('exist');

        });

    });

    it('CP01: Validar que al ingresar data valida en la barra de busqueda haga matching correctamente', ()=> {

        // Ejecucion
        const opcionesParaEscribir = ['Admin', 'PIM', 'Leave', 'Time', 'Recruitment', 'My Info', 'Performance', 'Dashboard', 'Directory', 'Maintenance', 'Claim', 'Buzz']
        function selectRandomOption() {
            const randomOption = Cypress._.random(opcionesParaEscribir.length - 1)
            const opcionElegida = opcionesParaEscribir[randomOption]
            opcionesParaEscribir.splice(opcionElegida, 1)
            return opcionElegida
        }

        const opcionElegida = selectRandomOption()
        dashboard.elements.barraBusqueda().type(opcionElegida)
        // Assertion 
        dashboard.elements.itemsMenu().should('have.text', opcionElegida)
        cy.wait(1000)
        dashboard.borrarTexto()

        const opcionElegida2 = selectRandomOption()
        dashboard.elements.barraBusqueda().type(opcionElegida2)
        // Assertion 
        dashboard.elements.itemsMenu().should('have.text', opcionElegida2)
        cy.wait(1000)
        dashboard.borrarTexto()

        const opcionElegida3 = selectRandomOption()
        dashboard.elements.barraBusqueda().type(opcionElegida3)
        // Assertion 
        dashboard.elements.itemsMenu().should('have.text', opcionElegida3)
        cy.wait(1000)
        dashboard.borrarTexto()

        const opcionElegida4 = selectRandomOption()
        dashboard.elements.barraBusqueda().type(opcionElegida4)
        // Assertion 
        dashboard.elements.itemsMenu().should('have.text', opcionElegida4)
        cy.wait(1000)
        dashboard.borrarTexto()
    })
    it('CP02: Validar que se pueda ingresar datos de empleado en el Employee Information en la seccion PIM, completando todos los campos, y utilizando el boton SEARCH', function() {

        // Ir a la seccion PIM
        cy.visit(pim)

        // Resultado de Empleados 
        dashboard.elements.empleados().invoke('text').as('primerTexto')

        // Completar los campos
        dashboard.typeEmployeeName('Sara') // 1
        dashboard.selectEmployeeName()
        dashboard.typeEmployeeId('0213') // 2
        dashboard.typeSupervisorName('Ranga') //3
        dashboard.selectSupervisorName()
        dashboard.clickMploymentStatus() // 4
        dashboard.selectMploymentStatus()
        dashboard.clickJobTitle() //5
        dashboard.selectJobTitle()
        dashboard.clickSubUnit() // 6
        dashboard.selectSubUnit()

        // Usar boton Search
        dashboard.clickSearchButton()
        
        // Resultado de Empleados
        dashboard.elements.empleados().invoke('text').as('segundoTexto').then(()=> {
            expect(this.primerTexto).not.eq(this.segundoTexto) // Validacion - Assertion
        })
        
    })

    it('CP03: Validar poder cambiar los Datos Personales en la seccion My Info', () => {

        // Ir a la seccion My Info
        cy.visit(myInfo)

        cy.env(['AdminUser']).then(({ AdminUser }) => {

            const { licenseExpires, birthday } = AdminUser;

            // Variables
            const nacionalidades = parseInt(Math.random() * 193)
            const randomNumber = parseInt(Math.random() * 3)
            const primerNombre = faker.person.firstName()
            const segundoNombre = faker.person.middleName()
            const apellido = faker.person.lastName()
            const primerId = faker.string.numeric()
            const segundoId = faker.string.numeric()
            const numeroLicenciaConducir = faker.string.numeric()

            // Ejecucion
            dashboard.elements.firstNameInput().clear().type(primerNombre)
            dashboard.elements.middleNameInput().clear().type(segundoNombre)
            dashboard.elements.lastNameInput().clear().type(apellido)
            dashboard.elements.id().clear().type(primerId)
            dashboard.elements.id2().clear().type(segundoId)
            dashboard.elements.driverLicense().clear().type(numeroLicenciaConducir)
            dashboard.elements.licenseExpiryDate().clear().type(licenseExpires)
            dashboard.elements.cumpleaños().clear({ force: true }).type(birthday)
            dashboard.elements.nacionalidad().click()
            dashboard.elements.opcionNacionalidad().eq(nacionalidades).click()
            dashboard.elements.estadoCivil().click()
            dashboard.elements.opcionEstadoCivil().eq(randomNumber).click()
            dashboard.elements.female().check({ force: true })
            dashboard.elements.saveButton1().click()

            // Mensaje
            dashboard.elements.cartel()
                .should('exist')
                .and('be.visible')
                .and('contain', 'Successfully Updated')

        })
    })
    
    it('CP04: Validar subir una publicación en Buzz mediante API', () => {

        // Ir a la sección Buzz
        cy.visit(buzz)

        // Interceptar API
        cy.intercept('POST', '**/api/v2/buzz/posts').as('crearPublicación')

        // Comentario a publicar
        const randomComment = faker.lorem.words(4)

        // Publicar comentario
        dashboard.postNewComment(randomComment)

        // Validar POST
        cy.wait('@crearPublicación').then(({ request, response }) => {

            expect(response.statusCode).to.eq(200)
            expect(request.body.type).to.eq('text')
            expect(request.body.text).to.eq(randomComment)

            const postId = response.body.data.post.id // Obtener ID

            expect(postId).to.be.a('number').and.be.greaterThan(0) // Validar ID

            // Validar GET
            cy.request({
                method: 'GET',
                url: '/web/index.php/api/v2/buzz/feed',
                qs: {
                    limit: 10,
                    offset: 0,
                    sortOrder: 'DESC',
                    sortField: 'share.createdAtUtc'
                }
            }).then(({ body, status }) => {

                // Validar Status Code
                expect(status).to.eq(200)

                // Buscar publicación por ID
                const publicacion = body.data.find(
                    post => post.post.id === postId
                )

                // Validar publicación
                expect(publicacion).to.exist
                expect(publicacion.text).to.eq(randomComment)

            })

        })

        // Validar UI
        cy.reload()
        cy.contains(randomComment, { timeout: 10000 }).should('be.visible')

    })

})