const fs = require('fs/promises');
const path = require('path');
const readline = require('readline/promises');
const { stdin: input, stdout: output } = require('process');

async function iniciarMenu() {
    const rl = readline.createInterface({ input, output});

    let salir = false;

    while (!salir) {
        console.log('\n===============================================');
        console.log('           MENÚ DE GESTIÓN DE ARCHIVOS         ');
        console.log('1. Crear un archivo nuevo');
        console.log('2. Leer un archivo');
        console.log('3. Añadir contenido a un archivo');
        console.log('4. Eliminar un archivo');
        console.log('5. Salir');
        console.log('-------------------------------------------------');

        const opcion = await rl.question('Elige una opción (1-5): ');

        switch (opcion.trim()) {
            case '1': {
                const nombre = await rl.question('Nombre del archivo (ej: nota.txt): ');
                const contenido = await rl.question('Escribe el contenido inicial: ');
                try {
                    const ruta = path.join(__dirname, nombre);
                    await fs.writeFile(ruta, contenido + '\n', 'utf-8');
                    console.log(`\n¡Éxito! Archivo "${nombre}" creado correctamente.`);
                } catch (error) {
                    console.error('\nError al crear el archivo:', error.message);
                }
                break;
            }
            case '2': {
                const nombre = await rl.question('Nombre del archivo a leer: ');
                try {
                    const ruta = path.join(__dirname, nombre);
                    const datos = await fs.readFile(ruta, 'utf-8');
                    console.log(`\n--- Contenido de [${nombre}] ---`);
                    console.log(datos);
                    console.log('--------------------------------');
                } catch (error) {
                    console.error('\nError al leer el archivo (¿Existe?):', error.message);
                }
                break;
            }
            case '3': {
                const nombre = await rl.question('Nombre del archivo a modificar: ');
                const contenido = await rl.question('Texto que deseas añadir: ');
                try {
                    const ruta = path.join(__dirname, nombre);
                    await fs.appendFile(ruta, contenido + '\n', 'utf-8');
                    console.log(`\n ¡Éxito! Contenido añadido a "${nombre}".`);
                } catch (error) {
                    console.error('\nError al modificar el archivo:', error.message);
                }
                break;
            }
            case '4': {
                const nombre = await rl.question('Nombre del archivo a eliminar: ');
                try {
                    const ruta = path.join(__dirname, nombre);
                    await fs.unlink(ruta);
                    console.log(`\n ¡Éxito! Archivo "${nombre}" eliminado.`);
                } catch (error) {
                    console.error('\nError al eliminar el archivo:', error.message);
                }
                break;
            }
            case '5': {
                console.log('\nSaliendo del sistema. ¡Hasta luego!');
                salir = true;
                break;
            }
            default:
            console.log('\n[Opción inválida] Por favor, ingresa un número entre 1 y 5.');      
        }
    }
    rl.close();
}
iniciarMenu();