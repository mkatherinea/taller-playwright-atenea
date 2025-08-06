import { Page, Locator } from '@playwright/test';


//exponemos la clase PaginaRegistro para usarla en los tests
export class PaginaRegistro {
    // Siempre encesitamos el page para interactuar con la página
    readonly page: Page;
    // Definimos los localizadores que vamos a usar
    readonly nombreInput: Locator;
    readonly apellidoInput: Locator;
    readonly emailInput: Locator;
    readonly contraseniadInput: Locator;
    readonly botonRegistrarse: Locator;
    //variables de texto
    readonly mensajeCreacionCuenta: string;
    readonly mensajeEmailUtilizado: string;

    // Constructor que recibe el page y define los localizadores
    constructor(page: Page) {
        //Asignamos el page a la propiedad de la clase
        this.page = page;
        // Definimos el localizador para el campo de nombre
        this.nombreInput = page.getByRole('textbox', { name: 'Nombre' })
        this.apellidoInput = page.locator('[name = "lastName"]')
        this.emailInput = page.getByRole('textbox', { name: 'Correo electrónico' })
        this.contraseniadInput = page.getByRole('textbox', { name: 'Contraseña' })
        this.botonRegistrarse = page.getByTestId('boton-registrarse')

        this.mensajeCreacionCuenta = "Registro exitoso!";
        this.mensajeEmailUtilizado = "Email already in use";

    }
    async visitarPaginaRegistro() {
        await this.page.goto('http://localhost:3000/signup');
        //await this.page.waitForLoadState('domcontentloaded');
    }
    async completarFormularioRegistro(nombre: string, apellido: string, email: string, contrasenia: string) {
        await this.nombreInput.fill(nombre);
        await this.apellidoInput.fill(apellido);
        await this.emailInput.fill(email);
        await this.contraseniadInput.fill(contrasenia);
    }
    async hacerClickEnBotonRegistro(){
        await this.botonRegistrarse.click();
    }
    async registrarUsuario(nombre: string, apellido: string, email: string, contrasenia: string){
        await this.completarFormularioRegistro(nombre, apellido, email, contrasenia);
        await this.hacerClickEnBotonRegistro();
      }
}