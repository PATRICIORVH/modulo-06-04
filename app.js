// importar paquetes
const chalk = require('chalk');
const dayjs = require('dayjs');

// obtener fecha actual
const ahora = dayjs().format('DD/MM/YYYY HH:mm:ss');

// mensajes
console.log(chalk.green("Bienvenido a Node.js!"));
console.log(chalk.yellow("Fecha y hora actual: " + ahora));
console.log(chalk.blue("Aplicación funcionando correctamente ✔"));