
// ========================================
// CONFIGURACIÓN GENERAL
// ========================================

// URL base de nuestra API
const API_URL = window.location.origin;


// ========================================
// REFERENCIAS DEL DOM
// ========================================

const enlacesMenu = document.querySelectorAll(".menu-link");


// ========================================
// NAVEGACIÓN DEL MENÚ
// ========================================

enlacesMenu.forEach(enlace => {

    enlace.addEventListener("click", () => {

        // Quitar la clase activo de todos los enlaces
        enlacesMenu.forEach(item => {
            item.classList.remove("activo");
        });

        // Activar el enlace seleccionado
        enlace.classList.add("activo");

    });

});


// REFERENCIAS DEL PROBADOR DE API
const endpointSelect = document.getElementById("endpointSelect");
const rutaInput = document.getElementById("rutaInput");
const metodoSeleccionado = document.getElementById("metodoSeleccionado");
const bodyInput = document.getElementById("bodyInput");
const tokenInput = document.getElementById("tokenInput");

const ejecutarBtn = document.getElementById("ejecutarBtn");
const limpiarBtn = document.getElementById("limpiarBtn");

const respuestaOutput = document.querySelector("#respuestaOutput code");
const estadoRespuesta = document.getElementById("estadoRespuesta");

// TOKEN TEMPORAL
let tokenJWT = "";


// SELECCIÓN DINÁMICA DE ENDPOINTS

endpointSelect.addEventListener("change", () => {

    const [metodo, ruta] = endpointSelect.value.split("|");

    // Actualizar método HTTP
    metodoSeleccionado.textContent = metodo;

    metodoSeleccionado.className = `metodo ${metodo.toLowerCase()}`;

    // Actualizar ruta
    rutaInput.value = ruta;

    // Actualizar body según la operación
    switch (ruta) {

        case "/api/products":
            bodyInput.value = "";
            break;

        case "/api/products/:id":
            bodyInput.value = "";
            break;

        case "/auth/login":
            bodyInput.value = JSON.stringify({
                email: "admin@gmail.com",
                password: "123456"
            }, null, 4);
            break;

        case "/api/products/create":
            bodyInput.value = JSON.stringify({
                nombre: "Notebook Lenovo",
                precio: 850000,
                categoria: "Notebooks",
                descripcion: "Notebook con 16 GB de RAM"
            }, null, 4);
            break;
    }
});


// EJECUTAR SOLICITUDES A LA API

ejecutarBtn.addEventListener("click", async () => {

    const metodo = metodoSeleccionado.textContent.trim();
    const ruta = rutaInput.value.trim();

    // Validar ruta
    if (!ruta.startsWith("/")) {
        respuestaOutput.textContent = "Error: la ruta debe comenzar con /";
        return;
    }


   // Preparar encabezados
    const headers = {
        "Content-Type": "application/json"
    };

    // Obtener token
    const token = tokenInput.value.trim() || tokenJWT;

    if (token) {
        headers["Authorization"] = `Bearer ${token}`;
    }

    // Preparar configuración
    const configuracion = {
        method: metodo,
        headers: headers
    };

    // Agregar body solamente cuando corresponda
    if (metodo === "POST" && bodyInput.value.trim() !== "") {

        try {
            JSON.parse(bodyInput.value);
        } catch (error) {
            respuestaOutput.textContent = "Error: el JSON ingresado no es válido.";
            return;
        }

        configuracion.body = bodyInput.value;
    }

    try {

        estadoRespuesta.classList.remove("exito", "error");

        estadoRespuesta.textContent = "Procesando...";

        respuestaOutput.textContent = "Esperando respuesta del servidor...";

        const respuesta = await fetch(`${API_URL}${ruta}`, configuracion);

        const resultado = await respuesta.text();

        let datos;

        try {
            datos = JSON.parse(resultado);
        } catch (error) {
            datos = resultado;
        }

        // Guardar token si el login fue exitoso
        if (respuesta.ok && ruta === "/auth/login" && datos.token) {
            tokenJWT = datos.token;
            tokenInput.value = tokenJWT;
        }

        // Mostrar respuesta
        respuestaOutput.textContent =
            typeof datos === "object"
                ? JSON.stringify(datos, null, 4)
                : datos;

        estadoRespuesta.textContent =
            `HTTP ${respuesta.status} - ${respuesta.statusText}`;

        estadoRespuesta.classList.add(respuesta.ok ? "exito" : "error");

    } catch (error) {

        estadoRespuesta.textContent = "Error de conexión";

        respuestaOutput.textContent =
            "No se pudo conectar con el servidor: " + error.message;
    }
});


// LIMPIAR RESPUESTA
limpiarBtn.addEventListener("click", () => {

    respuestaOutput.textContent =
        "La respuesta de la API aparecerá aquí...";

    estadoRespuesta.textContent = "Sin solicitudes";

    estadoRespuesta.classList.remove("exito", "error");

});