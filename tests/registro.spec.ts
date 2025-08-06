import { test, expect } from '@playwright/test';
import { PaginaRegistro } from '../pages/paginaRegistro';

let paginaRegistro: PaginaRegistro;

test('TC1- registro exitoso', async ({ page }) => {
  paginaRegistro = new PaginaRegistro(page);
  const emailAleatorio = 'm.alvarez' + Math.floor(Math.random() * 1000) + '@exampple.com';

  await paginaRegistro.visitarPaginaRegistro();
  await paginaRegistro.registrarUsuario("Maria", "Perez", emailAleatorio, "contraseña123");
  
  await expect(page.getByText(paginaRegistro.mensajeCreacionCuenta)).toBeVisible();

  //await page.waitForTimeout(5000); //espera forzada para poder ver que la pagina carga, o ver el msj esperado


  //await expect(page).toHaveTitle(/Playwright/);
});

test('TC2- registro no exitoso, email existente', async ({ page }) => {

  paginaRegistro = new PaginaRegistro(page);
  await paginaRegistro.visitarPaginaRegistro();

  await paginaRegistro.registrarUsuario("Maria", 
    "Lopez", 
    "malopez@example.com", 
    "Contraseña1234"
  );

  await expect(page.getByText(paginaRegistro.mensajeEmailUtilizado)).toBeVisible();
  //await page.waitForTimeout(5000); //espera forzada para poder ver que la pagina carga, o ver el msj esperado

});
 test('TC3 - verficiar redireccionamiento a login dsp de crear un usuario', async({page})=>{
    paginaRegistro = new PaginaRegistro(page);
  const emailAleatorio = 'm.alvarez' + Math.floor(Math.random() * 1000) + '@exampple.com';

  await paginaRegistro.visitarPaginaRegistro();
  await paginaRegistro.registrarUsuario("Maria", "Perez", emailAleatorio, "contraseña123");
  
  await expect(page.getByText(paginaRegistro.mensajeCreacionCuenta)).toBeVisible();
  await page.waitForURL('http://localhost:3000/login')
  await page.waitForTimeout(5000)

 })
