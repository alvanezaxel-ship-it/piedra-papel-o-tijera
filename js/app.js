let pj1 = 0, pj2 = 0, rondas = 0, contador = 0;

function jugadaPC() {
    let opciones = ["piedra", "papel", "tijera"];
    let eleccion = opciones[Math.floor(Math.random() * 3)];
    return eleccion;
}

function calcularResultado(j1, j2) {
    if (j1 == j2)
        return 0; 
    else if (
        (j1 == "piedra" && j2 == "tijera") ||
        (j1 == "papel" && j2 == "piedra") ||
        (j1 == "tijera" && j2 == "papel")
    )
        return 1; 
    else
        return 2;
}

function finDelJuego() {
    if (pj1 > pj2)
        alert("Gana " + document.getElementById('j1').value);
    else if (pj2 > pj1)
        alert("Gana la computadora");
    else
        alert("Empate");
}

let btnPiedra = document.getElementById('piedra');
let btnPapel = document.getElementById('papel');
let btnTijera = document.getElementById('tijera');

function jugar(eleccionJugador) {

    let pc = jugadaPC();

    document.getElementById('eleccionJ').innerText = eleccionJugador;
    document.getElementById('eleccionPC').innerText = pc;

    let resultado = calcularResultado(eleccionJugador, pc);

    if (resultado == 1) {
        pj1++;
        document.getElementById('puntaje1').innerText = pj1;
    } else if (resultado == 2) {
        pj2++;
        document.getElementById('puntaje2').innerText = pj2;
    }

    contador++;

    if (contador >= rondas) {
        finDelJuego();
        btnPiedra.disabled = true;
        btnPapel.disabled = true;
        btnTijera.disabled = true;
    }
}


btnPiedra.addEventListener('click', () => jugar("piedra"));
btnPapel.addEventListener('click', () => jugar("papel"));
btnTijera.addEventListener('click', () => jugar("tijera"));

document.getElementById('btnstart').addEventListener('click', () => {

    let nombre = document.getElementById('j1').value;
    let numRondas = document.getElementById('rondas').value;

    if (nombre == "" || numRondas == "") {
        alert("Ingrese datos");
        return;
    }

    document.getElementById('nj1').innerText = nombre;

    rondas = parseInt(numRondas);
    contador = 0;
    pj1 = 0;
    pj2 = 0;

    document.getElementById('puntaje1').innerText = 0;
    document.getElementById('puntaje2').innerText = 0;

    btnPiedra.disabled = false;
    btnPapel.disabled = false;
    btnTijera.disabled = false;

    document.getElementById('btnstart').disabled = true;
});

let boton1 = document.getElementById('boton1');
let boton2 = document.getElementById('boton2');

