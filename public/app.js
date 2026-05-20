const btnMensajes = document.getElementById("btnMensajes")
const btnCalendario = document.getElementById("btnCalendario")
const btnResumen = document.getElementById("btnResumen")
const btnLogin = document.getElementById("btnLogin")

const contenedorMensajes = document.getElementById("contenedorMensajes")
const contenedorCalendario = document.getElementById("contenedorCalendario")
const contenedorResumen = document.getElementById("contenedorResumen")

const usuario = document.getElementById("usuario")
const clave = document.getElementById("clave")
const mensajeLogin = document.getElementById("mensajeLogin")

if (btnMensajes) {
  btnMensajes.addEventListener("click", () => {
    cargarMensajes()
  })
}

if (btnCalendario) {
  btnCalendario.addEventListener("click", () => {
    cargarCalendario()
  })
}

if (btnResumen) {
  btnResumen.addEventListener("click", () => {
    cargarResumen()
  })
}

if (btnLogin) {
  btnLogin.addEventListener("click", () => {
    hacerLogin()
  })
}

async function cargarMensajes() {
  try {
    const respuesta = await fetch("/api/mensajes")
    const mensajes = await respuesta.json()

    contenedorMensajes.innerHTML = ""

    for (const mensaje of mensajes) {
      const bloque = document.createElement("div")
      bloque.classList.add("tarjeta-mensaje")

      bloque.innerHTML = `
        <h3>${mensaje.titulo}</h3>
        <p>${mensaje.mensaje}</p>
        <p><strong>Categoría:</strong> ${mensaje.categoria}</p>
        <p><strong>Audiencia:</strong> ${mensaje.audiencia}</p>
        <p><strong>Tono:</strong> ${mensaje.tono}</p>
        <p><strong>Llamado a la acción:</strong> ${mensaje.llamadoAccion}</p>
        <p><strong>Fuente:</strong> ${mensaje.fuente}</p>
      `

      contenedorMensajes.appendChild(bloque)
    }
  } catch (error) {
    contenedorMensajes.textContent = "No fue posible cargar los mensajes. Revisa que el servidor esté funcionando."
  }
}

async function cargarCalendario() {
  try {
    const respuesta = await fetch("/api/calendario")
    const calendario = await respuesta.json()

    contenedorCalendario.innerHTML = ""

    for (const pieza of calendario) {
      const bloque = document.createElement("div")
      bloque.classList.add("tarjeta-mensaje")

      bloque.innerHTML = `
        <h3>Semana ${pieza.semana} - ${pieza.dia}</h3>
        <p><strong>Fecha:</strong> ${pieza.fecha}</p>
        <p><strong>Tema:</strong> ${pieza.tema}</p>
        <p><strong>Tipo de pieza:</strong> ${pieza.tipoPieza}</p>
        <p><strong>Pieza:</strong> ${pieza.pieza}</p>
        <p><strong>Canal:</strong> ${pieza.canal}</p>
        <p><strong>Público objetivo:</strong> ${pieza.publicoObjetivo}</p>
        <p><strong>Propósito:</strong> ${pieza.proposito}</p>
        <p><strong>Tono:</strong> ${pieza.tono}</p>
        <p><strong>Llamado a la acción:</strong> ${pieza.llamadoAccion}</p>
        <p><strong>Fuente:</strong> ${pieza.fuente}</p>
      `

      contenedorCalendario.appendChild(bloque)
    }
  } catch (error) {
    contenedorCalendario.textContent = "No fue posible cargar el calendario editorial. Revisa que el servidor esté funcionando."
  }
}

async function cargarResumen() {
  try {
    const respuesta = await fetch("/api/resumen")
    const resumen = await respuesta.json()

    contenedorResumen.innerHTML = ""

    const tarjeta = document.createElement("article")
    tarjeta.classList.add("tarjeta-mensaje")

    tarjeta.innerHTML = `
      <h3>Resumen del proyecto comunitario</h3>
      <p><strong>Total de mensajes:</strong> ${resumen.totalMensajes}</p>
      <p><strong>Total de piezas del calendario:</strong> ${resumen.totalPiezasCalendario}</p>
      <p><strong>Categorías:</strong> ${resumen.categoriasMensajes.join(", ")}</p>
      <p>${resumen.mensaje}</p>
    `

    contenedorResumen.appendChild(tarjeta)
  } catch (error) {
    contenedorResumen.innerHTML = "No fue posible cargar el resumen del proyecto."
  }
}

async function hacerLogin() {
  try {
    const datosLogin = {
      usuario: usuario.value,
      clave: clave.value
    }

    const respuesta = await fetch("/api/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(datosLogin)
    })

    const datos = await respuesta.json()

    mensajeLogin.textContent = datos.mensaje

    if (respuesta.ok) {
      localStorage.setItem("tokenDemo", datos.token)
      localStorage.setItem("rolDemo", datos.rol)
    }
  } catch (error) {
    mensajeLogin.textContent = "No fue posible realizar el login pedagógico. Revisa el servidor."
  }
}