# Arkifin by ARKIBK Plans

**App:** https://arkibk-co.github.io/arkifin/

App web de finanzas personales: ingresos, gastos, presupuesto, cuentas, ahorros, inversiones, deudas, metas y reportes.

- **Privada por diseño:** cada persona guarda sus datos solo en su propio dispositivo (almacenamiento del navegador). No hay servidor ni cuentas; nadie más puede ver los datos.
- **Instalable:** en Android/Chrome aparece el botón «Instalar app»; en iPhone, Safari › Compartir › Agregar a inicio. Funciona sin internet.
- **Importar del banco:** acepta archivos CSV con columnas de fecha, descripción y monto (o cargo y abono). Hay una plantilla en `plantilla-movimientos.csv`.
- **Respaldos:** Configuración › Tus datos › Descargar respaldo (JSON). Sirve para pasar los datos a otro dispositivo.

## Publicación

El sitio se sirve tal cual con GitHub Pages desde la rama `main` (carpeta raíz). No hay paso de compilación.

## Publicar una mejora

1. Edita `index.html` (todo el código y estilos están ahí).
2. Sube el número de versión en **dos** lugares: `APP_VER` en `index.html` y `VERSION` en `sw.js`.
3. Sube los cambios a `main`. En uno o dos minutos GitHub Pages publica, y las apps instaladas muestran «Hay una versión nueva · Actualizar».

Los datos de los usuarios no se tocan al actualizar. Si cambias la forma en que se guardan los datos, conserva la lectura del formato anterior.

Esta app es una herramienta de organización personal y no constituye asesoría financiera.
