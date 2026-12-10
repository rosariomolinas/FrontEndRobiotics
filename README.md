# Robiotics: Frontend

Interfaz web del sistema Robiotics. Permite gestionar pacientes, doctores, órganos, intervenciones y resultados.

- **Tecnologías:** React 18 (Create React App), React Router, React Bootstrap
- **Backend del proyecto:** [BackEndRobiotics](https://github.com/rosariomolinas/BackEndRobiotics)
- **Versión publicada:** https://front-end-robiotics.vercel.app

> **Para usar la aplicación sin instalar nada**, abrí
> https://front-end-robiotics.vercel.app. La primera carga puede tardar unos
> 50 segundos, porque el servidor gratuito se "despierta".

---

## Requisitos

| Herramienta | Versión | Descarga |
|---|---|---|
| Node.js (incluye npm) | 18 o superior | https://nodejs.org (versión LTS) |
| Git | cualquiera | https://git-scm.com |
| Backend de Robiotics funcionando | — | [Instrucciones del backend](https://github.com/rosariomolinas/BackEndRobiotics) |

Para verificar la instalación, abrí una terminal y ejecutá:

```bash
node -v
npm -v
```

Los dos comandos tienen que mostrar un número de versión.

> **Importante:** el frontend necesita que el backend esté en ejecución. Primero
> instalá y ejecutá el **backend** siguiendo su README, y después seguí estos pasos.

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

Copiá el archivo de ejemplo `.env.example` con el nombre `.env`:

- **Windows (cmd):** `copy .env.example .env`
- **Linux / macOS:** `cp .env.example .env`

El archivo contiene:

```
REACT_APP_API_URL=http://localhost:8080/robiotics
```

Si el backend corre en tu computadora en el puerto 8080, no hace falta cambiar nada.
Si corre en otro puerto o en otro servidor, modificá esa dirección. Tiene que incluir
`/robiotics` y no terminar con `/`.

---

## Ejecución

### Modo desarrollo

```bash
npm start
```

Se abre el navegador en **http://localhost:3000** con la pantalla de ingreso.
La página se actualiza sola cuando guardás cambios en el código.

Ingresá con un usuario registrado en la base de datos. Pedíselo al equipo de desarrollo.

### Versión de producción

Genera los archivos optimizados en la carpeta `build/`:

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
| `npm install` | Instala las dependencias |
| `npm start` | Ejecuta la aplicación en modo desarrollo en http://localhost:3000 |
| `npm run build` | Genera la versión optimizada para producción en `build/` |
| `npm test` | Ejecuta las pruebas |

---

## Orden para ejecutar el sistema completo

Se necesitan **dos terminales abiertas al mismo tiempo**:

| Terminal | Carpeta | Comando |
|---|---|---|
| 1 | `BackEndRobiotics` | `npm run dev` |
| 2 | `FrontEndRobiotics` | `npm start` |

Después abrí **http://localhost:3000**.

---

## Problemas frecuentes

| Problema | Solución |
|---|---|
| Al pulsar **Ingresar** no pasa nada | El backend no está en ejecución, o `REACT_APP_API_URL` está mal. Revisá que el backend esté corriendo y que la dirección del `.env` sea correcta |
| La consola del navegador (F12) muestra `CORS error` | En el `.env` del backend, `FRONTEND_URL` tiene que ser `http://localhost:3000` |
| Cambié el `.env` y no tomó el cambio | Detené con `Ctrl+C` y volvé a ejecutar `npm start`. React lee el `.env` solo al iniciar |
| `Something is already running on port 3000` | Respondé `Y` para usar otro puerto, o cerrá el otro programa |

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
