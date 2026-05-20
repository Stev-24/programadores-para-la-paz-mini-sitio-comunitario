# Programadores para la Paz – Mini-sitio comunitario

## Proyecto único de Semana 5

Este repositorio se trabaja desde la Clase 21 hasta la Clase 25 como un proyecto vivo en GitHub. El propósito es construir progresivamente un mini-sitio comunitario que consulte información desde una API propia y permita mostrar mensajes, calendario editorial, resumen del proyecto y un login pedagógico.

## Objetivo del proyecto

Construir un mini-sitio comunitario que permita consultar mensajes, revisar un calendario editorial, visualizar un resumen general y probar un flujo básico de login pedagógico mediante Node.js, Express, HTML, CSS, JavaScript y archivos JSON.

## Enfoque ciudadano

El proyecto trabaja la difusión responsable, la planificación del calendario editorial, la consistencia comunicativa, la revisión de fuentes, la moderación editorial básica y el uso de lenguaje responsable y no estigmatizante.

## Tecnologías utilizadas

- Node.js
- Express
- HTML
- CSS
- JavaScript
- JSON
- Git
- GitHub

## Instalación

Después de clonar el repositorio, se debe entrar a la carpeta del proyecto e instalar las dependencias:

```bash
npm install
```

## Ejecución

Para iniciar el mini-sitio se usa el siguiente comando:

```bash
npm run sitio
```

Luego se abre en el navegador:

```text
http://localhost:3000
```

## Rutas de la API

El backend expone las siguientes rutas:

```text
GET /api/mensajes
```

Consulta los mensajes comunitarios guardados en `data/mensajes.json`.

```text
GET /api/calendario
```

Consulta las piezas del calendario editorial guardadas en `data/calendario-editorial.json`.

```text
GET /api/resumen
```

Genera un resumen del proyecto comunitario, incluyendo total de mensajes, total de piezas del calendario y categorías.

```text
POST /api/login
```

Permite probar un login pedagógico con usuario y clave de demostración.

## Login pedagógico

El login de este proyecto es únicamente educativo. Sirve para comprender cómo el frontend envía datos al backend mediante una ruta POST y cómo el servidor responde.

Credenciales de demostración:

```text
Usuario: docente
Clave: demo
```

Este login no representa una autenticación real y no debe usarse en producción. Tampoco deben usarse credenciales reales, contraseñas personales ni información sensible.

## Flujo Frontend-Backend

El backend, desde `server.js`, lee datos y expone rutas de API.

El frontend, desde `public/app.js`, consulta esas rutas usando `fetch`, `async`, `await`, `respuesta.json()` y muestra la información dinámicamente en la página.

Ejemplo del flujo:

```text
data/mensajes.json
↓
server.js
↓
GET /api/mensajes
↓
fetch("/api/mensajes")
↓
public/app.js
↓
tarjetas visibles en el tablero
```

## Flujo de ramas

`main`: rama base actualizada por docentes.

`steven_diaz`: rama personal de trabajo del estudiante.

No se debe trabajar directamente sobre `main`.

## Comandos principales de trabajo

```bash
git checkout main
git pull --ff-only origin main
git checkout steven_diaz
git merge main
git branch
npm install
npm run sitio
git status
git add .
git commit -m "Mensaje claro del avance"
git push
```

## Seguridad y uso responsable

Este proyecto no debe incluir:

- Contraseñas reales.
- Tokens reales.
- Datos personales.
- Información sensible de la comunidad.
- Enlaces privados.
- Credenciales de plataformas.

El token usado en el login es solo de demostración y tiene fines pedagógicos.

## Uso responsable de IA

La IA puede apoyar la redacción del README, la organización de pasos o la revisión de explicaciones. Sin embargo, toda sugerencia debe verificarse directamente en el proyecto real antes de aceptarse.

No se debe compartir con IA información sensible, credenciales reales, datos privados ni tokens reales.

## Evidencia del trabajo

La evidencia válida del avance es el push realizado en la rama personal de GitHub. No se entregan archivos adicionales ni capturas por otros medios.