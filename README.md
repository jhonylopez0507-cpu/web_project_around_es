# Around The U.S.

Proyecto web de TripleTen (Sprint 8) con un perfil de usuario y una galería de tarjetas totalmente interactiva: se pueden crear, dar "me gusta", eliminar y ampliar. En esta versión todo el código se refactorizó con **Programación Orientada a Objetos (POO)** y se migró a **TypeScript**, con una clase por responsabilidad. Es la parte front-end de una aplicación web.

## Descripción del proyecto

Around The U.S. es una página responsiva construida con HTML, CSS y TypeScript. Presenta el perfil de Jacques Cousteau y una cuadrícula de tarjetas con fotografías de paisajes. Las tarjetas se generan a partir de un array de datos y una plantilla HTML, y el usuario puede editar su perfil y administrar las tarjetas desde ventanas emergentes. El código TypeScript vive en `src/` y se compila con `tsc` hacia `public/`, que contiene el sitio listo para ejecutarse.

## ¿Qué encontrarás aquí?

- **Perfil de usuario:** avatar, nombre, descripción y botón de edición.
- **Edición de perfil:** ventana emergente con un formulario precargado con los datos actuales; los cambios se reflejan al guardar.
- **Galería de tarjetas:** seis tarjetas iniciales generadas desde el array `initialCards`.
- **Agregar tarjetas:** ventana emergente con título y enlace de imagen; la nueva tarjeta aparece como la primera de la galería. También se envía con la tecla Enter.
- **Botón "Me gusta":** el corazón cambia de color al pulsarlo.
- **Eliminar tarjetas:** el botón de papelera quita la tarjeta del DOM.
- **Imagen ampliada:** al hacer clic en una imagen se abre una ventana emergente con la foto grande y su título.
- **Validación de formularios:** mensajes de error bajo cada campo y botón "Guardar" inactivo mientras el formulario no sea válido.
- **Cierre de ventanas emergentes:** con el botón de cierre, haciendo clic fuera de la ventana o pulsando Esc.

## Características técnicas

- **TypeScript** en modo estricto (`strict`), con interfaces, alias de tipos, genéricos (`Section<T>`) y eventos tipados (`SubmitEvent`, `KeyboardEvent`).
- **Siete clases ES6**, cada una en su propio archivo dentro de `src/components/`:
  - `FormValidator`: valida un formulario; métodos privados para revisar campos y activar o desactivar el botón, y métodos públicos `enableValidation()` y `resetValidation()`.
  - `Card`: crea una tarjeta desde un `<template>` y devuelve un `HTMLElement` con `generateCard()`. Abre la imagen ampliada mediante un callback (`handleCardClick`).
  - `Section<T>`: renderiza una lista de elementos con `renderItems()` y agrega nuevos con `addItem()`. No tiene marcado propio.
  - `Popup`: clase padre con `open()`, `close()` y `setEventListeners()`; el cierre con Esc es privado (`handleEscClose()`).
  - `PopupWithImage`: hereda de `Popup` y sobrescribe `open()` para mostrar imagen y pie de foto.
  - `PopupWithForm`: hereda de `Popup`; obtiene los valores con `getInputValues()`, sobrescribe `setEventListeners()` para el envío y `close()` para reiniciar el formulario.
  - `UserInfo`: lee y actualiza los datos del perfil con `getUserInfo()` y `setUserInfo()`.
- **Bajo acoplamiento:** ninguna clase crea instancias de otra; `index.ts` solo contiene instancias y escuchas de eventos.
- Constantes y configuración (`defaultFormConfig`, `initialCards`, selectores) en `src/utils/constants.ts`; tipos compartidos en `src/types/types.ts`.
- Metodología **BEM**, HTML semántico y fuente **Inter** cargada localmente.
- El listener de la tecla Esc se agrega al abrir una ventana y se elimina al cerrarla.
- Los datos del usuario nunca se insertan con `innerHTML`.
- Nombres en **camelCase**; las funciones y métodos empiezan con un verbo.

## ¿Cómo se hizo?

- **Etapa 1:** se reorganizó el repositorio: `public/` contiene `index.html`, los estilos, las imágenes y las fuentes; `src/` contiene el código TypeScript.
- **Etapa 2:** se configuró `tsconfig.json` con `rootDir: ./src` y `outDir: ./public`, de modo que `tsc` compila directamente al sitio.
- **Etapa 3:** se convirtió la lógica de `index.js` y `validate.js` en las clases `FormValidator`, `Card`, `Section`, `UserInfo` y la jerarquía `Popup` → `PopupWithImage` / `PopupWithForm`.
- **Etapa final:**
  - Se tipó todo el código y se definieron interfaces como `CardData`, `UserData` y `FormConfig`.
  - Se dejó `index.ts` solo con la creación de instancias y los detectores de eventos.
  - Se probó cada funcionalidad: tarjetas, me gusta, eliminar, ventanas emergentes, validación y cierre por Esc y por clic fuera.

## Estructura del proyecto

```
web_project_around_es/
├── public/            # Sitio listo para ejecutarse
│   ├── blocks/        # Estilos CSS por bloque (BEM)
│   ├── images/        # Imágenes y recursos gráficos
│   ├── pages/         # Archivo principal de estilos (index.css)
│   ├── vendor/        # Fuentes y estilos normalizados
│   ├── index.html
│   └── *.js           # JavaScript generado por tsc
├── src/               # Código fuente TypeScript
│   ├── components/    # Las siete clases
│   ├── types/         # Interfaces y tipos
│   ├── utils/         # Constantes y configuración
│   └── index.ts
├── tsconfig.json
└── README.md
```

## Instalación y uso

1. Clona este repositorio:
   ```
   git clone https://github.com/jhonylopez0507-cpu/web_project_around_es.git
   ```
2. Instala TypeScript si aún no lo tienes:
   ```
   npm install -g typescript
   ```
3. Compila el proyecto desde la raíz del repositorio:
   ```
   tsc
   ```
4. Abre `public/index.html` con la extensión **Live Server** (los módulos de JavaScript no funcionan abriendo el archivo directamente con `file://`).
5. Prueba la galería: pulsa **+** para crear una tarjeta, el corazón para dar "me gusta", la papelera para eliminarla o la imagen para verla ampliada.

Los cambios no se guardan al recargar la página: eso requerirá un back-end, que es la siguiente parte de la aplicación.

## Tecnologías principales

- HTML5
- CSS3 (metodología BEM)
- TypeScript
- Programación Orientada a Objetos (POO)
- Git y GitHub

## ¿Por qué este proyecto es diferente?

Antes, la lógica vivía en funciones sueltas dentro de un solo archivo. Ahora cada responsabilidad tiene su propia clase: una valida, otra crea tarjetas, otra renderiza listas, otra maneja ventanas emergentes. Las ventanas comparten una clase padre y se especializan por herencia, las clases se comunican mediante callbacks en lugar de crearse unas a otras, y TypeScript detecta errores de tipos antes de ejecutar la página.

## Autor

Jonathan Lopez
