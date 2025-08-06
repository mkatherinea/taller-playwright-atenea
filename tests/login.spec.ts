import { test, expect } from '@playwright/test';
import{PaginaLogin} from '../pages/paginaLogin';

let paginaLogin: PaginaLogin;

test('TC4 - Login exitoso', async ({ page }) => {
 paginaLogin = new PaginaLogin(page);
 await paginaLogin.visitarPaginaLogin();
 await paginaLogin.logueoExitoso("malopez@example.com", "Contraseña1234");
 await expect(page.getByText(paginaLogin.loginExitoso)).toBeVisible();
 await page.waitForTimeout(5000);

});

// hacer mas escenarios ¡Cuenta creada exitosamente!

