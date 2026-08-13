const reporteForm = document.getElementById("reporteForm");
const mensajeReporte = document.getElementById("mensajeReporte");
const listaReportes = document.getElementById("listaReportes");

const STORAGE_KEY = "sullana-reportes";
const reportes = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");

function mostrarReportes() {
  if (reportes.length === 0) {
    listaReportes.innerHTML = "<li>No hay reportes aún. Sé el primero en informar.</li>";
    return;
  }

  listaReportes.innerHTML = reportes
    .map(
      (reporte) => `
        <li>
          <strong>${reporte.nombre}</strong> - ${reporte.tipo}
          <p>${reporte.descripcion}</p>
        </li>
      `
    )
    .join("");
}

function guardarReportes() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(reportes));
}

function mostrarMensaje(texto, tipo = "success") {
  mensajeReporte.textContent = texto;
  mensajeReporte.style.background = tipo === "success" ? "#dff6dd" : "#ffe5e5";
  mensajeReporte.style.color = tipo === "success" ? "#1f4819" : "#8a1f1f";
  mensajeReporte.style.display = "block";

  setTimeout(() => {
    mensajeReporte.style.display = "none";
  }, 4000);
}

reporteForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const nombre = document.getElementById("nombre").value.trim();
  const tipo = document.getElementById("tipo").value;
  const descripcion = document.getElementById("descripcion").value.trim();

  if (!nombre || !tipo || !descripcion) {
    mostrarMensaje("Por favor completa todos los campos para enviar el reporte.", "error");
    return;
  }

  reportes.unshift({ nombre, tipo, descripcion });
  guardarReportes();
  mostrarReportes();
  mostrarMensaje("Reporte enviado con éxito. Gracias por ayudar a tu comunidad.");
  reporteForm.reset();
});

mostrarReportes();
