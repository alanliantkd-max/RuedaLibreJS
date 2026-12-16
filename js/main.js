// Tarifas de bicicletas urbanas

const tarifaUrbanaHora = 10000;
const tarifaUrbanaMedioDia = 30000;
const tarifaUrbanaDiaCompleto = 50000;


// Tarifas de bicicletas de montaña

const tarifaMontanaHora = 15000;
const tarifaMontanaMedioDia = 45000;
const tarifaMontanaDiaCompleto = 70000;


// Tarifas de bicicletas eléctricas

const tarifaElectricaHora = 25000;
const tarifaElectricaMedioDia = 70000;
const tarifaElectricaDiaCompleto = 110000;

// Tarifas de recorridos guiados

const tarifaRioParques = 45000;
const tarifaSaboresBarrio = 60000;
const tarifaRetoPalmas = 85000;

// Duración de los recorridos

const duracionRioParques = 2;
const duracionSaboresBarrio = 3;
const duracionRetoPalmas = 4;

function cotizar(bicicleta, opcion, cantidad = 1) {

    let precioHora;
    let precioMedioDia;
    let precioDiaCompleto;
    let precioUnitario;

    // Identificar el tipo de bicicleta

    if (bicicleta === "urbana") {

        precioHora = tarifaUrbanaHora;
        precioMedioDia = tarifaUrbanaMedioDia;
        precioDiaCompleto = tarifaUrbanaDiaCompleto;

    } else if (bicicleta === "montana") {

        precioHora = tarifaMontanaHora;
        precioMedioDia = tarifaMontanaMedioDia;
        precioDiaCompleto = tarifaMontanaDiaCompleto;

    } else if (bicicleta === "electrica") {

        precioHora = tarifaElectricaHora;
        precioMedioDia = tarifaElectricaMedioDia;
        precioDiaCompleto = tarifaElectricaDiaCompleto;

    } else {

        console.log("Tipo de bicicleta no válido");
        return;

    }


    // Identificar el tiempo de alquiler o recorrido

    if (opcion === 1 || opcion === 2 || opcion === 3) {

        precioUnitario = precioHora * opcion;

    } else if (opcion === 4) {

        precioUnitario = precioMedioDia;

    } else if (opcion === "dia-completo") {

        precioUnitario = precioDiaCompleto;

    } else if (opcion === "rio-parques") {

        precioUnitario = (precioHora * duracionRioParques) + tarifaRioParques;

    } else if (opcion === "sabores-barrio") {

        precioUnitario = (precioHora * duracionSaboresBarrio) + tarifaSaboresBarrio;

    } else if (opcion === "reto-palmas") {

        precioUnitario = precioMedioDia + tarifaRetoPalmas;

    } else {

        console.log("Opción de alquiler o recorrido no válida");
        return;

    }


    // Calcular el precio total

    const total = precioUnitario * cantidad;

    console.log(`El precio total es de $${total.toLocaleString("es-CO")}`);

    return total;
}