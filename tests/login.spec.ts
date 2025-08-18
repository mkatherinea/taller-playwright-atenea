import { test, expect } from '@playwright/test';
import { PaginaLogin } from '../pages/paginaLogin';

let paginaLogin: PaginaLogin;

test.beforeEach(async({page})=>{
    paginaLogin = new PaginaLogin(page);
    await paginaLogin.visitarPaginaLogin();
})

test('TC4 - Login exitoso', async ({ page }) => {

 await paginaLogin.logueoExitoso("malopez@example.com", "Contraseña1234");
});

// hacer mas escenarios ¡Cuenta creada exitosamente!
