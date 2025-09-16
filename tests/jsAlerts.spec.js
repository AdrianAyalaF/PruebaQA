// Importamos las funciones necesarias de Playwright para escribir tests.
// We import the necessary functions from Playwright to write tests.
const { test, expect } = require('@playwright/test');

// Usamos test.describe para agrupar todas las pruebas relacionadas con "JavaScript Dialogs".
// We use test.describe to group all tests related to "JavaScript Dialogs".
test.describe('JavaScript Dialogs Tests', () => {

    // El beforeEach se ejecuta antes de CADA test dentro de este bloque.
    // beforeEach runs before EACH test within this block.
    test.beforeEach(async ({ page }) => {
        await page.goto('https://the-internet.herokuapp.com/javascript_alerts');
    });

    // Test 1: Verificar la carga de la página.
    // Test 1: Verify the page load.
    test('should load the page with the correct title', async ({ page }) => {
        await expect(page).toHaveTitle('The Internet');
    });

    // Test 2: Manejar la Alerta JS
    // Test 2: Handle a JS Alert
    test('should handle a JS Alert', async ({ page }) => {
        // Escuchamos el evento de diálogo para aceptar la alerta.
        // We listen for the dialog event to accept the alert.
        page.once('dialog', dialog => dialog.accept());
        // Hacemos clic en el botón.
        // We click the button.
        await page.locator('text=Click for JS Alert').click();
        await expect(page.locator('#result')).toHaveText('You successfully clicked an alert');
    });

    // Test 3: Manejar el Diálogo de Confirmación JS
    // Test 3: Handle a JS Confirm Dialog
    test('should handle a JS Confirm', async ({ page }) => {
        // Escuchamos el evento de diálogo para cancelar la confirmación.
        // We listen for the dialog event to dismiss the confirmation.
        page.once('dialog', dialog => dialog.dismiss());
        await page.locator('text=Click for JS Confirm').click();
        await expect(page.locator('#result')).toHaveText('You clicked: Cancel');
    });

    // Test 4: Manejar el Diálogo de Prompt JS
    // Test 4: Handle a JS Prompt Dialog
    test('should handle a JS Prompt', async ({ page }) => {
        const inputText = 'AdriánAyala';
        // Escuchamos el evento de diálogo para ingresar texto y aceptar.
        // We listen for the dialog event to enter text and accept.
        page.once('dialog', dialog => dialog.accept(inputText));
        await page.locator('text=Click for JS Prompt').click();
        await expect(page.locator('#result')).toHaveText('You entered: ' + inputText);
    });
});