# Ejercicio Práctico - Gestión de paquetes externos

## Gestión de paquetes externos con NPM

Se creó un proyecto en Node.js desde cero utilizando NPM. Se aprendió a instalar paquetes externos, usarlos dentro de un programa y ejecutar la aplicación desde la terminal.

Para esto se utilizaron los paquetes:

* **chalk** → para mostrar mensajes con colores en la consola
* **dayjs** → para mostrar la fecha y hora actual



## 1. Inicializar proyecto Node

Primero abrí la terminal dentro de la carpeta `modulo-06-04` y ejecuté:

```
npm init -y
```

Esto creó automáticamente el archivo `package.json` que contiene la configuración del proyecto.

![Inicio Node](img/01.iniciar-node.png)



## 2. Instalar paquetes externos

Luego instalé los paquetes necesarios:

```
npm install chalk
npm install dayjs
```

Con esto se creó la carpeta `node_modules` y el archivo `package-lock.json`.

![Instalar paquetes](img/02.1.instalar-paquetes.png)
![Instalar paquetes](img/02.2.instalar-paquetes.png)
![Instalar paquetes](img/02.3.instalar-paquetes.png)



## 3. Crear el programa

Después creé el archivo:

```
app.js
```

Dentro del archivo importé los paquetes usando `require`:

```js
const chalk = require('chalk');
const dayjs = require('dayjs');

const ahora = dayjs().format('DD/MM/YYYY HH:mm:ss');

console.log(chalk.green("Bienvenido a Node.js!"));
console.log(chalk.yellow("Fecha y hora actual: " + ahora));
console.log(chalk.blue("Aplicación funcionando correctamente ✔"));
```

![Crear programa](img/03.crear-programa.png)



## 4. Ejecutar el programa

Para probar el funcionamiento ejecuté:

```
node app.js
```

La aplicación mostró mensajes de colores junto con la fecha y hora actual.

![Funcionamiento](img/04.probar-funcionamiento.png)



## 5. Crear script start (buena práctica)

Luego modifiqué el `package.json` para poder iniciar la aplicación usando NPM.

Agregué en la sección `"scripts"`:

```json
"scripts": {
  "start": "node app.js"
}
```

Ahora la aplicación se puede ejecutar con:

```
npm start
```

![Script start](img/05.1.crear-script-start.png)
![Script start](img/05.2.crear-script-start.png)



## 6. Buenas prácticas

Finalmente comprobé que el proyecto funcione correctamente solo ejecutando:

```
npm install
npm start
```

Esto demuestra que cualquier persona puede descargar el proyecto y ejecutarlo sin configurar nada manualmente.

![Buenas practicas](img/06.comprobar-buenas-practicas.png)



## Archivos del proyecto

* **app.js** → programa principal
* **package.json** → configuración del proyecto y dependencias
* **package-lock.json** → versiones exactas instaladas
* **node_modules/** → librerías instaladas automáticamente
* **img/** → capturas del desarrollo



## Autor

Patricio Valenzuela



## Repositorio GitHub

https://github.com/PATRICIORVH/modulo-06-04