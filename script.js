const personajes = [
    {
        nombre: "Coraline Jones",
        imagen: "IMAGENES/PERSONAJES/coralinejones.jpg",
        descripcion: "Coraline es la protagonista de la historia, una niña curiosa,independiente y aventurera que se muda con sus padres a una antigua casa. Su curiosidad la lleva a descubrir una puerta hacia un mundo paralelo, donde tendrá que enfrentarse a sus miedos y demostrar su valentía para salvar a sus padres y regresar a casa."  
    },
           

    {
        nombre: "Charlie y Mel Jones",
        imagen: "IMAGENES/PERSONAJES/coralinepadres.jpg",
        descripcion: "Los padres de Coraline son trabajadores y están muy concentrados en sus responsabilidades, por lo que muchas veces no prestan suficiente atención a su hija. Esta situación hace que Coraline se sienta ignorada y se interese por el mundo paralelo. Allí, la Otra Madre los reemplaza por versiones más cariñosas, pero sus verdaderos padres terminan convirtiéndose en víctimas que Coraline deberá rescatar."

    },

    {
        nombre: "La Otra Madre",
        imagen: "IMAGENES/PERSONAJES/laotramadre.jpg",
        descripcion: "La Otra Madre es la versión alternativa de la madre de Coraline en el mundo paralelo. Al principio se muestra cariñosa, atenta y encantadora, pero poco a poco revela su verdadera naturaleza: es manipuladora, controladora y peligrosa. Es la principal antagonista de la historia y busca atrapar a Coraline en su mundo para siempre." 
    },

    {
        nombre: "Wybie",
        imagen: "IMAGENES/PERSONAJES/wybie.jpg",
        descripcion: "Wybie es un niño que vive cerca de Coraline y que se convierte en uno de sus amigos. Aunque al principio puede resultar un poco molesto e inquieto, demuestra ser leal, curioso y valiente. A lo largo de la historia, ayuda a Coraline y se convierte en un importante aliado frente a los peligros del mundo paralelo." 

    },

    {
        nombre: "Mr Bobinsky",
        imagen: "IMAGENES/PERSONAJES/mrBobinsky.jpg",
        descripcion: "Mr. Bobinsky es un excéntrico vecino que vive en la parte superior de la casa. Es un antiguo atleta y artista que entrena constantemente y prepara espectáculos con sus ratones. A pesar de su apariencia peculiar y su personalidad extravagante, es un personaje amable que forma parte del extraño y particular entorno que rodea a Coraline." 


    },

    {
        nombre: "El Gato",
        imagen: "IMAGENES/PERSONAJES/elgato.jpg",
        descripcion: "El Gato es un misterioso gato negro que acompaña a Coraline durante su aventura. Es inteligente, independiente y observador, y tiene la capacidad de moverse entre el mundo real y el mundo paralelo. Aunque no habla en el mundo real, comprende lo que sucede y ayuda a Coraline a descubrir la verdad sobre la Otra Madre."


    },

    {
        nombre: "Los Niños Fantasma",
        imagen: "IMAGENES/PERSONAJES/losniñosfantasma.jpg",
        descripcion: "Los niños fantasma son las almas de tres niños que fueron atrapados por la Otra Madre en el pasado. Coraline los encuentra en el mundo paralelo y descubre que necesitan su ayuda para recuperar sus almas y descansar en paz. Sus historias permiten a Coraline comprender el verdadero peligro de la Otra Madre y la motivan a enfrentarse a ella." 


    },

    {
        nombre: "Miss Spink y Miss Forcible",
        imagen: "IMAGENES/PERSONAJES/missSpinkymissForcible.jpg",
        descripcion: "Miss Spink y Miss Forcible son dos antiguas actrices que viven en la misma casa que Coraline. Son excéntricas, teatrales y supersticiosas, y aunque al principio pueden parecer simplemente personajes cómicos, tienen un papel importante en la aventura. Ambas advierten a Coraline sobre el peligro y le entregan un objeto que la ayudará a enfrentarse a la Otra Madre." 

    }

];

let personajeActual = 0;

const imagen = document.getElementById("imagen-personaje");
const nombre = document.getElementById("nombre-personaje");
const descripcion = document.getElementById("descripcion-personaje");

const siguiente = document.getElementById("siguiente");
const anterior = document.getElementById("anterior");

function mostrarPersonaje() {
    imagen.src = personajes[personajeActual].imagen;
    nombre.textContent = personajes[personajeActual].nombre;
    descripcion.textContent = personajes[personajeActual].descripcion;
}

if (imagen && nombre && descripcion && siguiente && anterior) {

    siguiente.addEventListener("click", function() {
        personajeActual++;

        if (personajeActual >= personajes.length) {
            personajeActual = 0;
        }

        mostrarPersonaje();
    });

    anterior.addEventListener("click", function() {
        personajeActual--;

        if (personajeActual < 0) {
            personajeActual = personajes.length - 1;
        }

        mostrarPersonaje();
    });

    mostrarPersonaje();
}



const boton = document.getElementById("menu-toggle");


const enlaces = document.querySelector(".navbar ul");

if (boton && enlaces) {
    boton.addEventListener("click", function () {
        enlaces.classList.toggle("active");
    });
}