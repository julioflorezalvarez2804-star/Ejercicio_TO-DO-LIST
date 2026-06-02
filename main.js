// ELEMENTOS
const formulario = document.getElementById("formulario");
const input = document.getElementById("inputTarea");
const lista = document.getElementById("lista");
const estadisticas = document.getElementById("estadisticas");

// CONTADORES
let pendientes = 0;
let completadas = 0;

// CARGAR HISTORIAL
document.addEventListener("DOMContentLoaded", cargarHistorial);

// AGREGAR TAREA
formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();

    if (input.value.trim() === "") {
        alert("Escribe una tarea");
        return;
    }

    crearTarea(input.value);
    input.value = "";
    actualizar();
    guardarHistorial();
});

// CREAR TAREA
function crearTarea(texto) {
    const tarea = document.createElement("div");
    tarea.className = "tarea";
    tarea.innerHTML = `
        <div class="izquierda">
            <input type="checkbox">
            <span>${texto}</span>
        </div>
        <button class="eliminar">🗑</button>
    `;

    lista.appendChild(tarea);
    pendientes++;

    const check = tarea.querySelector("input");
    const textoSpan = tarea.querySelector("span");
    const borrar = tarea.querySelector(".eliminar");

    // COMPLETAR
    check.addEventListener("change", () => {
        textoSpan.classList.toggle("completada");
        if (check.checked) {
            pendientes--;
            completadas++;
        } else {
            pendientes++;
            completadas--;
        }
        actualizar();
        guardarHistorial();
    });

    // ELIMINAR
    borrar.addEventListener("click", () => {
        if (check.checked) {
            completadas--;
        } else {
            pendientes--;
        }
        tarea.remove();
        actualizar();
        guardarHistorial();
    });
}
// ACTUALIZAR ESTADÍSTICAS
function actualizar() {
    estadisticas.textContent =
        `Pendientes: ${pendientes} | Completadas: ${completadas}`;
}
// GUARDAR HISTORIAL
function guardarHistorial() {
    const tareas = [];
    lista.querySelectorAll(".tarea").forEach(tarea => {
        const texto = tarea.querySelector("span").textContent;
        const completada = tarea.querySelector("input").checked;
        tareas.push({ texto, completada });
    });
    localStorage.setItem("tareas", JSON.stringify(tareas));
}
// CARGAR HISTORIAL
function cargarHistorial() {
    const tareasGuardadas = JSON.parse(localStorage.getItem("tareas")) || [];
    tareasGuardadas.forEach(t => {
        crearTarea(t.texto);
        const ultima = lista.lastChild;
        const check = ultima.querySelector("input");
        const textoSpan = ultima.querySelector("span");

        if (t.completada) {
            check.checked = true;
            textoSpan.classList.add("completada");
            pendientes--;
            completadas++;
        }
    });
    actualizar();
}
