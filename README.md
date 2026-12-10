# Robiotics: Frontend

Frontend del sistema Robiotics. Es la interfaz web desde la que se pueden gestionar pacientes, doctores, órganos, intervenciones y resultados.

- **Tecnologías:** React 18 (Create React App), React Router, React Bootstrap
- **Backend del proyecto:** [BackEndRobiotics](https://github.com/rosariomolinas/BackEndRobiotics)
- **Versión publicada:** https://front-end-robiotics.vercel.app


## Requisitos

| Herramienta | Versión | Descarga |
|---|---|---|
| Node.js (incluye npm) | 18 o superior | https://nodejs.org (versión LTS) |
| Git | cualquiera | https://git-scm.com |
| Backend de Robiotics funcionando | — | [Instrucciones del backend](https://github.com/rosariomolinas/BackEndRobiotics) |

Para verificar la instalación, abrir una terminal y ejecutar:

```bash
node -v
npm -v
```
Ambos comandos deben mostrar el número de versión instalado.

> **Importante:** el backend debe estar instalado y en ejecución antes de iniciar el frontend. Primero hay que seguir las instrucciones de su README y después continuar con los pasos que se detallan a continuación.

---

## Instalación

### 1. Descargar el proyecto

```bash
git clone https://github.com/rosariomolinas/FrontEndRobiotics.git
cd FrontEndRobiotics
```

### 2. Instalar las dependencias

```bash
npm install
```

### 3. Configurar la dirección del backend

Copiar el archivo de ejemplo `.env.example` con el nombre `.env`:

- **Windows (cmd):** `copy .env.example .env`
- **Linux / macOS:** `cp .env.example .env`

El archivo contiene:

```
REACT_APP_API_URL=http://localhost:8080/robiotics
```
Si el backend se está ejecutando localmente en el puerto 8080, se puede dejar esa dirección sin cambios.

Si se utiliza otro puerto o un servidor diferente, hay que modificar la URL para que apunte a la ubicación correspondiente. La dirección debe incluir `/robiotics` y no terminar con una `/`.


---

## Ejecución

### Modo desarrollo

```bash
npm start
```
Se abre el navegador en **http://localhost:3000**, donde aparece la pantalla de ingreso al sistema.
Durante el desarrollo, la página se actualiza automáticamente cuando se guardan cambios en el código.

Para ingresar, se necesita un usuario registrado en la base de datos. Los datos de acceso deben solicitarse al equipo de desarrollo.


### Versión de producción

Generar los archivos optimizados en la carpeta `build/`:

```bash
npm run build
```

Para probar esa versión localmente:

```bash
npx serve -s build
```

---

## Scripts disponibles

| Comando | Qué hace |
|---|---|
| `npm install` |Instala las dependencias del proyecto. |
| `npm start` | Inicia la aplicación en modo desarrollo en http://localhost:3000 |
| `npm run build` | Genera los archivos optimizados para producción en `build/` |
| `npm test` | Ejecuta las pruebas del proyecto. |

---

## Orden para ejecutar el sistema completo

Para utilizar Robiotics en un entorno local, es necesario mantener abiertas dos terminales: una para el backend y otra para el frontend

| Terminal | Carpeta | Comando |
|---|---|---|
| 1 | `BackEndRobiotics` | `npm run dev` |
| 2 | `FrontEndRobiotics` | `npm start` |

Después abrir **http://localhost:3000**.

---

## Problemas frecuentes

| Problema | Solución |
|---|---|
| Al pulsar **Ingresar** no pasa nada | El backend no está en ejecución, o `REACT_APP_API_URL` está mal. Comprobar que el backend esté en ejecución y que la dirección del `.env` sea correcta |
| La consola del navegador (F12) muestra `CORS error` | En el `.env` del backend, `FRONTEND_URL` tiene que ser `http://localhost:3000` |
| Cambié el `.env` y no tomó el cambio | Detener con `Ctrl+C` y volvé a ejecutar `npm start`. React lee el `.env` solo al iniciar |
| `Something is already running on port 3000` | Responder `Y` para usar otro puerto, o cerrá el otro programa |

---

## Estructura del proyecto

```
FrontEndRobiotics
├── public            Archivos estáticos (HTML base, imágenes, íconos)
├── src
│   ├── App.js        Rutas de la aplicación
│   ├── Login.js      Pantalla de ingreso
│   ├── Pacientes.js, Doctores.js, Organos.js,
│   │   Intervenciones.js, Intervnueva.js, Intervbuscar.js,
│   │   Resultados.js, ChangePass.js
│   └── index.js      Punto de entrada
├── .env.example      Ejemplo de configuración
├── vercel.json       Configuración para publicar en Vercel
└── package.json      Dependencias y scripts
```
