// ---- Página principal (nuevo) ----
function cargarMenu() {
    const cont = document.getElementById("menu");
    cont.innerHTML = ""; // limpiar
    // iteramos personas
    personas.forEach((p, i) => {
        // tarjeta
        const card = document.createElement("button");
        card.className = "name-card fade-in";
        card.setAttribute("type","button");
        card.setAttribute("aria-label", `Abrir ${p.nombre}`);
        card.style.border = "none";
        card.style.background = p.color || "#222"; // color fallback

        // fondo desenfocado
        const bg = document.createElement("div");
        bg.className = "bg-img";
        bg.style.backgroundImage = `url('${p.foto}')`;

        // overlay para legibilidad del texto
        const overlay = document.createElement("div");
        overlay.className = "overlay";

        // contenido (nombre)
        const content = document.createElement("div");
        content.className = "content";
        content.innerHTML = `<div class="name">${p.nombre}</div>
                             ${p.subtitle ? `<div class="subtitle">${p.subtitle}</div>` : ``}`;

        // añadir elementos
        card.appendChild(bg);
        card.appendChild(overlay);
        card.appendChild(content);

        // click: ir a persona.html con id
        card.onclick = () => {
            window.location.href = `persona.html?id=${i}`;
        };

        // accesibilidad con teclado
        card.onkeydown = (e) => {
            if (e.key === "Enter" || e.key === " ") card.click();
        };

        // staggered animation delay (cada card aparece después)
        const delay = i * 120; // ms
        card.style.animationDelay = `${delay}ms`;

        cont.appendChild(card);
    });
}

function cargarPersona() {
    console.log("Ejecutando cargarPersona()");

    // 1. Obtener ID desde la URL
    const params = new URLSearchParams(window.location.search);
    const id = parseInt(params.get("id"));

    console.log("ID recibido:", id);

    // Validación
    if (isNaN(id) || !personas[id]) {
        console.error("ID inválido o persona no encontrada");
        return;
    }

    const persona = personas[id];

    // 2. Llenar datos en pantalla
    document.getElementById("nombre-persona").textContent = persona.nombre;
    document.getElementById("foto-persona").style.backgroundImage = `url('${persona.foto}')`
    //document.getElementById("colores-lateral").style.backgroundColor = persona.color;
}


// ---- Lista de regalos ----
function cargarLista() {

    const params = new URLSearchParams(window.location.search);
    const id = parseInt(params.get("id"));

    if (isNaN(id) || !personas[id]) {
        console.error("ID inválido");
        return;
    }

    const persona = personas[id];

    // Título
    document.getElementById("titulo-persona").textContent = `Regalos de ${persona.nombre}`;

    const contenedor = document.getElementById("lista-regalos");
    contenedor.innerHTML = "";

    persona.regalos.forEach((reg, index) => {

        const card = document.createElement("div");
        card.className = "col-12 col-sm-6 col-lg-6 mb-4";

        card.innerHTML = `
            <div class="regalo-card">
                <div class="regalo-img-wrapper">
                    <img src="${reg.img}" alt="${reg.txt}">
                </div>
                <p class="lista-card-text mt-3">${reg.txt}</p>
            </div>
        `;

        contenedor.appendChild(card);

        // Forzar reflow para activar animaciones
        const tarjeta = card.querySelector(".regalo-card");
        setTimeout(() => {
            tarjeta.style.opacity = "1";
        }, 50 * index);
    });
}

// BOTÓN REGRESAR en lista.html
document.addEventListener("DOMContentLoaded", () => {
    const btnRegresarLista = document.getElementById("btn-regresar-lista");
    if (btnRegresarLista) {
        btnRegresarLista.onclick = () => {
            window.location.href = "index.html";
        };
    }
});

document.addEventListener("DOMContentLoaded", () => {

    const params = new URLSearchParams(window.location.search);
    const id = params.get("id");

    // Botón → Ver lista de regalos
    const btnLista = document.getElementById("btn-lista");
    if (btnLista) {
        btnLista.addEventListener("click", () => {
            window.location.href = `lista.html?id=${id}`;
        });
    }

    // Botón → Regresar al menú principal
    const btnRegresar = document.getElementById("btn-regresar");
    if (btnRegresar) {
        btnRegresar.addEventListener("click", () => {
            window.location.href = "index.html";
        });
    }

});