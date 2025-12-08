// persona.js
// -> Define la función como propiedad de window para garantizar que sea global
window.cargarPersona = function() {
  console.log("cargarPersona() ejecutada");

  // obtener id de la URL
  const params = new URLSearchParams(window.location.search);
  const idRaw = params.get("id");
  const id = idRaw === null ? null : parseInt(idRaw, 10);
  console.log("id raw:", idRaw, "id parsed:", id);

  if (id === null || isNaN(id) || !Array.isArray(personas) || !personas[id]) {
    console.error("ID inválido o persona no encontrada:", id);
    // Mostrar mensaje amigable en la UI si quieres
    const nameEl = document.getElementById("nombre-persona");
    if (nameEl) nameEl.textContent = "Persona no encontrada";
    return;
  }

  const persona = personas[id];
  console.log("persona:", persona);

  // Nombre
  const nombreEl = document.getElementById("nombre-persona");
  if (nombreEl) nombreEl.textContent = persona.nombre || "";

  // Foto: usamos background-image para mantener consistencia con el menú
  const fotoEl = document.getElementById("foto-persona");
  if (fotoEl) {
    // si usas un <div> como en tu persona.html anterior:
    fotoEl.style.backgroundImage = `url('${persona.foto}')`;
    fotoEl.style.backgroundSize = "cover";
    fotoEl.style.backgroundPosition = "center";
  }

  // Colores laterales (generar una columna con los colores de todas las personas)
  const coloresCont = document.getElementById("colores-lateral");
  if (coloresCont) {
    coloresCont.innerHTML = ""; // limpiar
    personas.forEach(p => {
      const c = document.createElement("div");
      c.style.flex = "1";
      c.style.background = p.color || "#333";
      coloresCont.appendChild(c);
    });
  }

  // Botones
  const btnLista = document.getElementById("btn-lista");
  if (btnLista) btnLista.onclick = () => window.location.href = `lista.html?id=${id}`;

  const btnReg = document.getElementById("btn-regresar");
  if (btnReg) btnReg.onclick = () => window.location.href = "index.html";
};
