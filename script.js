let tareas = [];

document.addEventListener("DOMContentLoaded", cargarTareas);

function agregarTarea() {
    const input = document.getElementById("tareaInput");
    const texto = input.value.trim();
    if (texto === "") return;

    tareas.push({ texto, completada: false });
    guardarTareas();
    mostrarTareas();

    input.value = "";
}

function mostrarTareas() {
    const ul = document.getElementById("listaTareas");
    ul.innerHTML = "";

    tareas.forEach((tarea, index) => {
        const li = document.createElement("li");

        li.innerHTML = `
            <span onclick="toggleCompleta(${index})" class="${tarea.completada ? 'completada' : ''}">
                ${tarea.texto}
            </span>
            <span class="eliminar" onclick="eliminarTarea(${index})">X</span>
        `;

        ul.appendChild(li);
    });
}

function eliminarTarea(i) {
    tareas.splice(i, 1);
    guardarTareas();
    mostrarTareas();
}

function toggleCompleta(i) {
    tareas[i].completada = !tareas[i].completada;
    guardarTareas();
    mostrarTareas();
}

function guardarTareas() {
    localStorage.setItem("tareas", JSON.stringify(tareas));
}

function cargarTareas() {
    const data = localStorage.getItem("tareas");
    if (data) tareas = JSON.parse(data);
    mostrarTareas();
}
