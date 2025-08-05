import { test, expect } from '@playwright/test';
import { PaginaRegistro } from '../pages/paginaRegistro';

let paginaRegistro: PaginaRegistro;

test('TC1- registro exitoso', async ({ page }) => {
  paginaRegistro = new PaginaRegistro(page);
  const emailAleatorio = 'm.alvarez' + Math.floor(Math.random()*1000)+'@exampple.com';

  await page.goto('http://localhost:3000/signup');
  await paginaRegistro.nombreInput.fill('Maria');
  await page.locator('[name = "lastName"]').fill('Alvarez');
  await page.getByRole('textbox', { name: 'Correo electrónico' }).fill(emailAleatorio);
  await page.getByRole('textbox', { name: 'Contraseña' }).fill('Contraseña1234');
  await page.getByTestId('boton-registrarse').click();
  await expect(page.getByText('Registro exitoso!')).toBeVisible();
  //await page.waitForTimeout(5000); //espera forzada para poder ver que la pagina carga, o ver el msj esperado

  // Expect a title "to contain" a substring.
  //await expect(page).toHaveTitle(/Playwright/);
});

test('TC2- registro no exitoso, email existente', async ({ page }) => {

  paginaRegistro = new PaginaRegistro(page);

  
  await page.goto('http://localhost:3000/signup');
  await paginaRegistro.nombreInput.fill('Maria');
  await page.locator('[name = "lastName"]').fill('Alvarez');
  await page.getByRole('textbox', { name: 'Correo electrónico' }).fill('kalvarez@example.com');
  await page.getByRole('textbox', { name: 'Contraseña' }).fill('Contraseña1234');
  await page.getByTestId('boton-registrarse').click();
  await expect(page.getByText('Email already in use')).toBeVisible();
  //await page.waitForTimeout(5000); //espera forzada para poder ver que la pagina carga, o ver el msj esperado

  // Expect a title "to contain" a substring.
  //await expect(page).toHaveTitle(/Playwright/);
});

