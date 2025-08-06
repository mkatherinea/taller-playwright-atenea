import { Page, Locator } from '@playwright/test';


//exponemos la clase PaginaRegistro para usarla en los tests
export class ModalCrearCuenta {
  
    readonly page: Page;

    readonly tipoDeCuentaCombobox: Locator;
    readonly opcionDebito: Locator;
    readonly montoInicial: Locator;
    readonly botonCrearCuenta: Locator;

    //variables de texto
   

    // Constructor que recibe el page y define los localizadores
    constructor(page: Page) {
        //Asignamos el page a la propiedad de la clase
        this.page = page;

        // Definimos el localizador para el campo de nombre
        this.tipoDeCuentaCombobox = this.page.getByRole('combobox', { name: 'Tipo de cuenta *' });
        this.opcionDebito = this.page.getByRole('option', { name: 'Débito' })
        this.montoInicial = this.page.getByRole('spinbutton', { name: 'Monto inicial *' });
        this.botonCrearCuenta = this.page.getByTestId('boton-crear-cuenta');
 

       
  

    }
    async visitarPaginaRegistro() {
        await this.page.goto('http://localhost:3000/dashboard');
        //await this.page.waitForLoadState('domcontentloaded');
    }

}