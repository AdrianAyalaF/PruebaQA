# Playwright QA Automation - Prueba Técnica

Este proyecto contiene una suite de pruebas automatizadas desarrollada con **Playwright** y **Node.js** para una prueba técnica de QA.

## Descripción del Proyecto

El objetivo de este proyecto es validar la interacción con diferentes tipos de diálogos de JavaScript (Alert, Confirm, y Prompt) en una página web de prueba.

* **URL de Prueba:** `https://the-internet.herokuapp.com/javascript_alerts`

## Requisitos Previos

Asegúrate de tener instalado lo siguiente en tu sistema:

* **[Node.js](https://nodejs.org/)**: Versión 16.x o superior.
* **[Visual Studio Code](https://code.visualstudio.com/)** (opcional, pero recomendado como IDE).

## Estructura del Proyecto

El proyecto sigue una estructura básica y estándar para la automatización de pruebas con Playwright:

.
├── README.md
├── node_modules/
├── playwright.config.js
├── package.json
└── tests/
    └── jsAlerts.spec.js

* `playwright.config.js`: Archivo de configuración principal de Playwright.
* `tests/`: Carpeta que contiene todos los scripts de prueba.
* `jsAlerts.spec.js`: El script de prueba para los diálogos de JavaScript.

## Cómo Ejecutar las Pruebas

1.  **Instalar dependencias**: Si es la primera vez, abre la terminal y ejecuta el siguiente comando para instalar todas las librerías necesarias.

    ```bash
    npm install
    ```

2.  **Ejecutar todas las pruebas**: Para correr la suite completa, utiliza el comando de Playwright.

    ```bash
    npx playwright test
    ```

    Por defecto, se generará un reporte HTML que podrás abrir con:
    
    ```bash
    npx playwright show-report
    ```

### Comandos Adicionales

* **Ejecutar un test específico**: Si deseas correr un solo archivo de prueba, especifícalo en el comando.

    ```bash
    npx playwright test tests/jsAlerts.spec.js
    ```

* **Ejecutar en un navegador específico**: Usa el flag `--project` para correr las pruebas en un navegador en particular (ej. Firefox o WebKit).

    ```bash
    npx playwright test --project=firefox
    ```

* **Ejecutar en modo UI**: Para ver la ejecución de las pruebas en tiempo real y depurarlas, usa el modo UI.

    ```bash
    npx playwright test --ui
    ```

---

## Reporte de Pruebas

Puedes encontrar un reporte de prueba detallado en el archivo **`playwright-report/index.html`** generado automáticamente.

## Autor

- **Adrián Ayala**