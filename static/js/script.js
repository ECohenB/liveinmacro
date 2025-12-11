// envío de correo electrónico y alerta
document
  .getElementById("contactForm")
  .addEventListener("submit", function (event) {
    event.preventDefault(); // Prevenir el envío real del correo
    let email = document.getElementById("emailInput").value;
    alert(`Bienvenido ${email}`); // Mensaje de bienvenida al correo que se escribió en el formulario
  });

//cambio de imagen principal por otra
let img = document.getElementById("food-img"); // se selecciona la imagen con el id "food-img"

// se indica donde están las imagenes originales y hover (secundaria para cuando se paseel cursor)
let imgOriginal = "./static/images/poleras.png"; // la imagen de poleras es la principal
let imgHover = "./static/images/escritorio.png"; // la imagen de comida mexicana 2 es la secundaria

// Cambiar la imagen al pasar el cursor con "mouseenter"
img.addEventListener("mouseenter", () => {
  img.src = imgHover; //se reemplaza la imagen original por la secundaria
});

// se detecta cuando el cursor se deja de pasar sobre la img con "mouseleave"
img.addEventListener("mouseleave", () => {
  img.src = imgOriginal; //se vuelve a colocar la imagen original
});


//cambio de imagen productos de tienda por otra
let imagen = document.getElementById("gorro"); // se selecciona la imagen con el id

// se indica donde están las imagenes originales y hover (secundaria para cuando se paseel cursor)
let imggorro = "./static/images/gorro.png"; // la imagen de poleras es la principal
let imggorro2 = "./static/images/gorro2.png"; // la imagen de comida mexicana 2 es la secundaria

// Cambiar la imagen al pasar el cursor con "mouseenter"
imagen.addEventListener("mouseenter", () => {
  imagen.src = imggorro2; //se reemplaza la imagen original por la secundaria
});

// se detecta cuando el cursor se deja de pasar sobre la img con "mouseleave"
imagen.addEventListener("mouseleave", () => {
  imagen.src = imggorro; //se vuelve a colocar la imagen original
});
let imagn = document.getElementById("gorro"); // se selecciona la imagen con el id

// HOVER para la polera
let poleraImg = document.getElementById("polera");

let imgPoleraOriginal = "./static/images/poleramujer.png";
let imgPoleraHover = "./static/images/poleramujer2.png"; // reemplázala por la imagen hover correcta

if (poleraImg) {
    poleraImg.addEventListener("mouseenter", () => {
        poleraImg.src = imgPoleraHover;
    });

    poleraImg.addEventListener("mouseleave", () => {
        poleraImg.src = imgPoleraOriginal;
    });
}


// carrito de compras

// script.js — manejo carrito robusto

(function () {
  // contador
    let compra = 0;

  // evita que cualquier formulario recargue la página al hacer click en botones tipo submit
    document.addEventListener("submit", function (e) {
    // si hay botones tipo submit que no quieres recarguen, evita aquí (opcional)
    // e.preventDefault();
    // console.log("submit capturado (dejado pasar):", e.target);
    });

  // Delegation: escuchamos clicks en document y filtramos por .carrito-compras
    document.addEventListener("click", function (e) {
    const target = e.target;

    // busca si el elemento clickeado (o su ancestro) tiene la clase carrito-compras
    const btn = target.closest && target.closest(".carrito-compras");
    if (!btn) return; // no es un click relevante

    // previene comportamientos por defecto por si el botón fuera tipo submit
    if (e.preventDefault) e.preventDefault();

    // Depuración: ver qué botón y cuántos hay
    console.log(
        "Click en carrito:",
        btn,
        "data-producto=",
        btn.dataset.producto
    );

    // incrementar contador y actualizar visual
    compra++;
    const output = document.getElementById("compra-final");

    if (output) {
        output.textContent = compra;
    } else {
      // Si no existe, lo creamos (fallback)
        const nav = document.querySelector(".form-btn") || document.body;
        const p = document.createElement("p");
        p.id = "compra-final";
        p.textContent = compra;
        nav.appendChild(p);
        console.warn(
        "Elemento #compra-final no encontrado — creado dinámicamente."
        );
    }

    // (opcional) animación breve
    btn.classList.add("btn-added");
    setTimeout(() => btn.classList.remove("btn-added"), 300);
    });

  // DEBUG: contar cuántos botones hay en el DOM al cargar
    document.addEventListener("DOMContentLoaded", function () {
    const botones = document.querySelectorAll(".carrito-compras");
    console.log(
        "DOMContentLoaded -> botones .carrito-compras encontrados:",
        botones.length
    );

    // Sugerencia: si es 0, avisar al usuario en consola
    if (botones.length === 0) {
        console.warn(
        "No se encontraron botones .carrito-compras. Revisa que existan y no haya IDs duplicados que rompan el DOM."
        );
    }
    });
})();

// HOVER para todas las imágenes de insectos
const bugImages = document.querySelectorAll(".hover-bug");

bugImages.forEach((img) => {
    const originalSrc = img.src;      // imagen original
    const hoverSrc = img.src.replace(".", "-hover."); // genera imagen hover

    img.addEventListener("mouseenter", () => {
        img.src = hoverSrc;
    });

    img.addEventListener("mouseleave", () => {
        img.src = originalSrc;
    });
});

// HOVER personalizado para las 5 imágenes de insectos
const hoverBugs = document.querySelectorAll(".hover-bug");

hoverBugs.forEach((img) => {
    const original = img.src;

    // Determinar hover según archivo original
    let hover;

    if (original.includes("abeja1")) hover = "./static/images/abeja1-hover.png";
    else if (original.includes("avispa")) hover = "./static/images/avispa-hover.png";
    else if (original.includes("abeja2")) hover = "./static/images/abeja2-hover.png";
    else if (original.includes("mosca")) hover = "./static/images/mosca-hover.png";
    else if (original.includes("chinita1")) hover = "./static/images/chinita1-hover.png";

    img.addEventListener("mouseenter", () => {
        img.src = hover;
    });

    img.addEventListener("mouseleave", () => {
        img.src = original;
    });
});
