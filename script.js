// Traccia 1
let numeriDecrescenti = [3, 7, -2, 5, 8, 1, 2, 5, 6, -4];
numeriDecrescenti.sort(function (a, b) {
    return b - a;
});
console.log(numeriDecrescenti);

let numeriCrescente = [3, 7, -2, 5, 8, 1, 2, 5, 6, -4];
numeriCrescente.sort(function (a, b) {
    return a - b;
});
console.log(numeriCrescente);

// Traccia 2

function palindroma(testo) {
    let pulita = testo.replace(/\W/g, "").toLowerCase();
    let rovesciata = pulita.split("").reverse().join("");
    return pulita === rovesciata;
}
console.log(palindroma("I topi non avevano nipoti"));

// Traccia 3

let mixArray = [1, true, "hackademy", 100, "Javascript", false, null, "php"];
let filtered = mixArray.filter(function (elemento) {
    return typeof elemento === "string";
});
console.log(filtered);

// Traccia 4

let numeri4 = [3, 5, 10, 2, 8];
let somma4 = 0;
for (let i = 0; i < numeri4.length; i++) {
    somma4 += numeri4[i];
}
let media4 = somma4 / numeri4.length;
let minori4 = numeri4.filter(function (n) {
    return n < media4;
});
let maggiori4 = numeri4.filter(function (n) {
    return n > media4;
});
console.log("media = " + media4);
console.log("valori minori = ", minori4);
console.log("quanti minori della media:", minori4.length);
console.log("quanti maggiori della media:", maggiori4.length);

// Traccia 5

function sommaArray(array) {
    let somma = 0;
    for (let i = 0; i < array.length; i++) {
        somma += array[i];
    }
    return somma;
}
let numeri5 = [10, 20, 30, 40];
console.log(sommaArray(numeri5));

// Traccia 6

let persona = {
    nome: "Antonio",
    cognome: "Di Bari",
    eta: 21,
    saluta: function () {
        console.log("Ciao, sono " + this.nome + " " + this.cognome + " e ho " + this.eta + " anni.");
    }
};
persona.saluta();