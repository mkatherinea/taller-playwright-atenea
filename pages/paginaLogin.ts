import { Page, Locator } from '@playwright/test';


//exponemos la clase PaginaRegistro para usarla en los tests
export class PaginaLogin {
    // Siempre encesitamos el page para interactuar con la página
    readonly page: Page;
    // Definimos los localizadores que vamos a usar
    readonly emailInput: Locator;
    readonly passInput: Locator;
    readonly botonIniciarSesion : Locator;
    readonly linkRegistrarse: Locator;
    readonly botonCrearCuenta: Locator;

    readonly loginExitoso: string;


    // Constructor que recibe el page y define los localizadores
    constructor(page: Page) {
        //Asignamos el page a la propiedad de la clase
        this.page = page;
        // Definimos el localizador para el campo de nombre
        this.emailInput = page.getByRole('textbox', { name: 'Correo electrónico' })
        this.passInput = page.getByRole('textbox', { name: 'Contraseña' });
        this.botonIniciarSesion = page.getByTestId('boton-login');
        this.linkRegistrarse = page.getByTestId('link-registrarse-login');
        this.botonCrearCuenta = page.getByTestId('boton-signup-header');
        this.loginExitoso = "Inicio de sesión exitoso";
        

    }
    async visitarPaginaLogin() {
        await this.page.goto('http://localhost:3000/Login');
        await this.page.waitForLoadState('domcontentloaded');
    }
   
    async completarFormularioLogin(email: string, contrasenia: string){
        await this.emailInput.fill(email);
        await this.passInput.fill(contrasenia);
    }
    async hacerClickEnBotonLogin(){
        await this.botonIniciarSesion.click();
    }

    async logueoExitoso(email: string, contrasenia: string){
        await this.completarFormularioLogin(email, contrasenia);
        await this.hacerClickEnBotonLogin();
    }

}