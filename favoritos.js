const contenedor = document.getElementById('peliculas')
const textoBusqueda = document.getElementById('textoBusqueda')
const botonBuscar = document.getElementById('botonBuscar')

const contenedorFavoritos = document.getElementById('favoritos')

const url = 'https://ghibliapi.vercel.app/films'

let peliculas = []
let favoritas = []

const favoritasGuardadas = localStorage.getItem('favoritas')

if (favoritasGuardadas) {
    favoritas = JSON.parse(favoritasGuardadas)
    mostrarFavoritas()
}

function mostrarPeliculas(lista) {
    contenedor.innerHTML = ""

    lista.forEach(pelicula => {
        contenedor.innerHTML += `
        <div class="card">
            <img src="${pelicula.image}" alt="${pelicula.title}">
            <div class="card-body">
                <h5>${pelicula.title}</h5>
                <p>Director: ${pelicula.director}</p>
                <p>Año: ${pelicula.release_date}</p>
                <p>Puntuación: ${pelicula.rt_score}</p>
                <button class="btn btn-primary" onclick="guardarFavorita('${pelicula.id}')">Favorita</button>
            </div>
        </div>
        `
    })
}

function mostrarFavoritas() {
    contenedorFavoritos.innerHTML = ""

    if (favoritas.length === 0) {
        contenedorFavoritos.innerHTML = ""
        return
    }

    favoritas.forEach(pelicula => {
        contenedorFavoritos.innerHTML += `
        <div class="card">
            <img src="${pelicula.image}" alt="${pelicula.title}">
            <div class="card-body">
                <h5>${pelicula.title}</h5>
                <p>Director: ${pelicula.director}</p>
                <p>Año: ${pelicula.release_date}</p>
                <p>Puntuación: ${pelicula.rt_score}</p>
                <button class="btn btn-primary" onclick="eliminarFavorita('${pelicula.id}')">Quitar</button>
            </div>
        </div>
        `
    })
}

function guardarFavorita(id) {
    const pelicula = peliculas.find(p => p.id === id)

    const existe = favoritas.some(p => p.id === id)

    if (!existe) {
        favoritas.push(pelicula)
        localStorage.setItem('favoritas', JSON.stringify(favoritas))
        mostrarFavoritas()
    }
}

function eliminarFavorita(id) {
    favoritas = favoritas.filter(p => p.id !== id)
    localStorage.setItem('favoritas', JSON.stringify(favoritas))
    mostrarFavoritas()
}

function cargarPeliculas() {
    fetch(url)
        .then(respuesta => respuesta.json())
        .then(datos => {
            peliculas = datos
            mostrarPeliculas(peliculas)
        })
}

function buscarPeliculas(termino) {
    const filtradas = peliculas.filter(pelicula =>
        pelicula.title.toLowerCase().includes(termino.toLowerCase())
    )

    mostrarPeliculas(filtradas)
}

botonBuscar.addEventListener('click', () => {
    const termino = textoBusqueda.value
    buscarPeliculas(termino)
})

cargarPeliculas()