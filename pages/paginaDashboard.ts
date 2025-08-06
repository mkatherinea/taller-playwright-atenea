import { Page, Locator } from '@playwright/test';


//exponemos la clase PaginaRegistro para usarla en los tests
export class PaginaDashboard {
    // Siempre encesitamos el page para interactuar con la página
    readonly page: Page;
    // Definimos los localizadores que vamos a usar
    readonly botonAgregarCuenta: Locator;

    //variables de texto
   

    // Constructor que recibe el page y define los localizadores
    constructor(page: Page) {
        //Asignamos el page a la propiedad de la clase
        this.page = page;

        // Definimos el localizador para el campo de nombre
        this.botonAgregarCuenta = this.page.getByTestId('tarjeta-agregar-cuenta');
 

       
  

    }
    async visitarPaginaRegistro() {
        await this.page.goto('http://localhost:3000/dashboard');
        //await this.page.waitForLoadState('domcontentloaded');
    }

}