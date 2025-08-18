import { test, expect, request } from '@playwright/test';
import { PaginaRegistro } from '../pages/paginaRegistro';
import TestData from '../Data/testData.json';



let paginaRegistro: PaginaRegistro;

//se ejecuta antes de cada prueba
test.beforeEach(async ({ page }) => {
  /* usus comunes son:
  navegar a una pagina inicial del feature
  inicializar page objects
  autenticacion de usuario
  limpiar el local storage y caché
  */
  paginaRegistro = new PaginaRegistro(page);
  await paginaRegistro.visitarPaginaRegistro();

})
//averiguar por after.Each

test('TC1- registro exitoso', async ({ page }) => {
  //paginaRegistro = new PaginaRegistro(page); xq inicializo en el beforeEach
  const emailAleatorio = 'm.alvarez' + Math.floor(Math.random() * 1000) + '@exampple.com';

  //await paginaRegistro.visitarPaginaRegistro();
  await paginaRegistro.registrarUsuario("Maria", "Perez", emailAleatorio, "contraseña123");

  await expect(page.getByText(paginaRegistro.mensajeCreacionCuenta)).toBeVisible();

  //await page.waitForTimeout(5000); //espera forzada para poder ver que la pagina carga, o ver el msj esperado


  //await expect(page).toHaveTitle(/Playwright/);
});

test('TC2- registro no exitoso, email existente', async ({ page }) => {

  //paginaRegistro = new PaginaRegistro(page);
  //await paginaRegistro.visitarPaginaRegistro();

  await paginaRegistro.registrarUsuario("Maria",
    "Lopez",
    "malopez@example.com",
    "Contraseña1234"
  );

  await expect(page.getByText(paginaRegistro.mensajeEmailUtilizado)).toBeVisible();
  //await page.waitForTimeout(5000); //espera forzada para poder ver que la pagina carga, o ver el msj esperado

});
test('TC3 - verficiar redireccionamiento a login dsp de crear un usuario', async ({ page }) => {
  //paginaRegistro = new PaginaRegistro(page); xq inicializo en el beforeEach
  const emailAleatorio = 'm.alvarez' + Math.floor(Math.random() * 1000) + '@exampple.com';

  //await paginaRegistro.visitarPaginaRegistro();
  await paginaRegistro.registrarUsuario("Maria", "Perez", emailAleatorio, "contraseña123");

  await expect(page.getByText(paginaRegistro.mensajeCreacionCuenta)).toBeVisible();
  await page.waitForURL('http://localhost:3000/login')
  await page.waitForTimeout(5000)

})

test('TC6 - Verificar el registro desde la API', async ({ page, request }) => {
  // const emailAleatorio = 'm.alvarez' + Math.floor(Math.random() * 1000) + '@exampple.com';
  const email = TestData.usuarioValido.email.split('@')[0] + Math.floor(Math.random() * 1000) + '@' + TestData.usuarioValido.email.split('@')[1];

  const response = await request.post('http://localhost:6007/api/auth/signup', {
    headers: {
      'Content-type': 'application/json'
    },
    data: {
      "firstName": TestData.usuarioValido.nombre,
      "lastName": TestData.usuarioValido.apellido,
      "email": email,
      "password": TestData.usuarioValido.contrasena
    }

  });
  // guardamos la respuesta en una variable
  const responseBody = await response.json();
  expect(response.status()).toBe(201);
  expect(responseBody).toHaveProperty('token');
  expect(typeof responseBody.token).toBe('string');
  expect(responseBody).toHaveProperty('user');
  expect(responseBody.user).toEqual(expect.objectContaining({

    id: expect.any(String),
    firstName: TestData.usuarioValido.nombre,
    lastName: TestData.usuarioValido.apellido,
    email: email

  }))

})

test('TC7 - Verificar registro exitoso con datos válidos, validando respuesta de al API', async ({ page }) => {
  await test.step('Completar el formulario de registro', async () => {
    const email = TestData.usuarioValido.email.split('@')[0] + Math.floor(Math.random() * 1000) + '@' + TestData.usuarioValido.email.split('@')[1];
    await paginaRegistro.completarFormularioRegistro(
      TestData.usuarioValido.nombre,
      TestData.usuarioValido.apellido,
      email,
      TestData.usuarioValido.contrasena
    );
    const mensajeCreacionCuenta = page.waitForResponse('**/api/auth/signup');
    await paginaRegistro.hacerClickEnBotonRegistro();
    const respuesta = await mensajeCreacionCuenta;
    const responseBody = await respuesta.json();
    expect(respuesta.status()).toBe(201);
    expect(responseBody).toHaveProperty('token');
    expect(typeof responseBody.token).toBe('string');
    expect(responseBody).toHaveProperty('user');
    expect(responseBody.user).toEqual(expect.objectContaining({

      id: expect.any(String),
      firstName: TestData.usuarioValido.nombre,
      lastName: TestData.usuarioValido.apellido,
      email: email

    }))
    await expect(page.getByText('Registro exitoso!')).toBeVisible();
  });


})

test('TC8 - Comportamiento del front ante un mail ya registrado', async ({ page }) => {
  const email = TestData.usuarioValido.email.split('@')[0] + Math.floor(Math.random() * 1000) + '@' + TestData.usuarioValido.email.split('@')[1];
  // interceptar la solicitud de registro y devolver 409
  await page.route('**/api/auth/signup', route => {
    route.fulfill({
      status: 409,
      contentType: 'application/json',
      body: JSON.stringify({ message: 'Email already in use' })
    })
  })
// completar formulariode registro
await paginaRegistro.registrarUsuario(
  TestData.usuarioValido.nombre,
  TestData.usuarioValido.apellido,
  email,
  TestData.usuarioValido.contrasena
);
// Verificar que se muestre el mensaje de error.
await expect(page.getByText('Email already in use')).toBeVisible();

});
