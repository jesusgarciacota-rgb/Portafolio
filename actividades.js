/*
╔══════════════════════════════════════════════════════════════════════════════╗
║                    GUÍA PARA EDITAR EL PORTAFOLIO                            ║
╠══════════════════════════════════════════════════════════════════════════════╣
║                                                                              ║
║  Este archivo contiene TODA la información del portafolio.                   ║
║  Para modificar cualquier contenido, solo edita este archivo.                ║
║  NO es necesario tocar index.html, styles.css ni script.js.                 ║
║                                                                              ║
║  ── CÓMO CAMBIAR LA FOTOGRAFÍA DE PERFIL ──                                  ║
║  En la sección "presentacion", modifica el valor de "foto"                   ║
║  con el nombre del archivo de tu nueva fotografía.                           ║
║  Ejemplo: foto: "mi-nueva-foto.jpg"                                          ║
║  La imagen debe estar en la misma carpeta que index.html.                    ║
║                                                                              ║
║  ── CÓMO MODIFICAR LA SEMBLANZA ──                                           ║
║  En la sección "presentacion", edita el texto de "semblanza".                ║
║  Puedes usar saltos de línea con \n para separar párrafos.                   ║
║                                                                              ║
║  ── CÓMO AGREGAR UNA NUEVA ACTIVIDAD ──                                      ║
║  1. Crea una carpeta con las imágenes de la nueva actividad.                 ║
║  2. Copia uno de los bloques de actividad existente.                         ║
║  3. Cambia el "id" (sin espacios, usa guiones).                              ║
║  4. Cambia el "titulo" por el nombre de la actividad.                        ║
║  5. Escribe la "descripcion" de la actividad.                                ║
║  6. Agrega las rutas de las imágenes en el array "imagenes".                 ║
║  7. Guarda el archivo y recarga la página.                                   ║
║                                                                              ║
║  ── CÓMO AGREGAR IMÁGENES A UNA ACTIVIDAD EXISTENTE ──                       ║
║  En la actividad deseada, agrega la ruta de la nueva imagen                  ║
║  dentro del array "imagenes", separada por coma.                             ║
║  Ejemplo: imagenes: ["ruta/foto1.jpg", "ruta/foto2.jpg", "ruta/nueva.jpg"]  ║
║                                                                              ║
║  ── CÓMO EDITAR TEXTOS Y DESCRIPCIONES ──                                    ║
║  Simplemente modifica el texto entre comillas de cualquier campo.            ║
║  Asegúrate de mantener las comillas y la estructura del archivo.             ║
║                                                                              ║
║  ── CÓMO CAMBIAR LA FRASE DE LA PORTADA ──                                   ║
║  En la sección "portada", modifica el valor de "frase".                      ║
║                                                                              ║
║  IMPORTANTE: Las rutas de imágenes usan diagonales (/) no backslashes (\).   ║
║  IMPORTANTE: Respeta las comas entre cada elemento del archivo.              ║
║                                                                              ║
╚══════════════════════════════════════════════════════════════════════════════╝
*/

const PORTAFOLIO_DATA = {

    portada: {
        titulo: "Portafolio de Evidencias",
        nombre: "Ashley Paloma Becerra Atilano",
        grupo: "552",
        materia: "Realización de Contenidos Fotográficos",
        frase: "La fotografía es el arte de capturar la luz y transformar un instante en una historia que trasciende el tiempo."
    },

    presentacion: {
        titulo: "Presentación Personal",
        foto: "IMG_1061.jpeg",
        semblanza: "Soy Ashley Paloma Becerra Atilano, estudiante apasionada por la comunicación visual y el poder narrativo de la imagen. A lo largo de mi formación he desarrollado un interés profundo por la fotografía como herramienta de expresión, documentación y conexión emocional con el espectador.\n\nMi recorrido en el campo de la comunicación visual me ha permitido explorar diversas disciplinas: desde la fotografía de calle y el retrato en estudio, hasta la fotografía de producto y los ejercicios técnicos de iluminación. Cada proyecto ha fortalecido mi mirada crítica y mi capacidad para contar historias a través del lente.\n\nCreo firmemente que una buena fotografía no solo captura un momento, sino que revela la esencia de lo que somos y lo que nos rodea. Este portafolio reúne las evidencias de mi aprendizaje, mi crecimiento creativo y mi compromiso con la excelencia visual."
    },

    actividades: [
        {
            id: "introduccion",
            titulo: "Introducción",
            descripcion: "La fotografía es mucho más que el registro mecánico de la realidad: es un lenguaje visual que permite interpretar el mundo, comunicar ideas y preservar memorias. A través del lente, el fotógrafo selecciona, encuadra y decide qué merece ser recordado.\n\nEste portafolio reúne las evidencias fotográficas realizadas durante el curso de Realización de Contenidos Fotográficos. Cada sección representa una etapa de aprendizaje técnico y creativo: desde los ejercicios fundamentales de iluminación y exposición, hasta la fotografía de calle, el retrato en estudio con flash y la fotografía de producto.\n\nCada galería está acompañada de una descripción que contextualiza la actividad, el tipo de fotografía abordada y los aprendizajes obtenidos durante su realización.",
            imagenes: [
                "introduccion.jpeg"
            ]
        },
        {
            id: "lectura-exposicion",
            titulo: "Lectura de Exposición",
            descripcion: "La exposición es uno de los pilares fundamentales de la fotografía. Dominar la relación entre apertura, velocidad de obturación e ISO permite controlar la cantidad de luz que llega al sensor y, con ello, el resultado final de la imagen.\n\nEn este ejercicio se exploraron diferentes combinaciones de exposición para comprender cómo cada ajuste afecta la luminosidad, la profundidad de campo y el movimiento capturado. El objetivo fue desarrollar criterio técnico para tomar decisiones informadas en cada toma.",
            imagenes: [
                "Ejercicios/Lectura de exposición/APBA.jpeg",
                "Ejercicios/Lectura de exposición/APBA(1).jpeg",
                "Ejercicios/Lectura de exposición/APBA(2).jpeg",
                "Ejercicios/Lectura de exposición/APBA(3).jpeg"
            ]
        },
        {
            id: "direccion-luz",
            titulo: "Dirección de Luz (Ángulos)",
            descripcion: "La dirección de la luz determina el carácter, la atmósfera y la tridimensionalidad de una fotografía. Comprender cómo los diferentes ángulos de iluminación modelan al sujeto es esencial para cualquier fotógrafo.\n\nEn este ejercicio se practicaron diversas posiciones de luz: frontal, lateral, contraluz, cenital y luz rasante. Cada ángulo produce efectos distintos sobre las sombras, las texturas y el volumen, permitiendo crear imágenes con mayor intención y narrativa visual.",
            imagenes: [
                "Ejercicios/Dirección de luz (ángulos)/32d0cdb3-e1be-472a-9f03-153331f07ffb.jpg",
                "Ejercicios/Dirección de luz (ángulos)/737eb222-51d0-4fa3-b9d6-18e0e483a9dc.jpg",
                "Ejercicios/Dirección de luz (ángulos)/77164f04-6474-48eb-94e1-39042943669c.jpg",
                "Ejercicios/Dirección de luz (ángulos)/acd49974-77ae-43d0-9b5c-7049ae9a8b89.jpg",
                "Ejercicios/Dirección de luz (ángulos)/c9428c12-b2e3-45ef-9028-323d48aaa2b5.jpg"
            ]
        },
        {
            id: "fotografia-calle",
            titulo: "Fotografía de Calle",
            descripcion: "La fotografía de calle es el arte de capturar la vida tal como sucede: sin poses, sin escenarios preparados, sin guion. Requiere observación aguda, rapidez y sensibilidad para encontrar momentos decisivos en lo cotidiano.\n\nEsta galería reúne imágenes tomadas en espacios públicos donde la luz natural, las expresiones humanas y el entorno urbano se combinan para crear escenas auténticas. Cada fotografía busca transmitir una emoción, contar una microhistoria o revelar la belleza oculta en lo ordinario.",
            imagenes: [
                "Fotografía de calle/Fotografía de calle/IMG_1058.jpeg",
                "Fotografía de calle/Fotografía de calle/IMG_1092.jpeg",
                "Fotografía de calle/Fotografía de calle/IMG_1109.jpeg",
                "Fotografía de calle/Fotografía de calle/IMG_1110.jpeg",
                "Fotografía de calle/Fotografía de calle/IMG_1112.jpeg",
                "Fotografía de calle/Fotografía de calle/IMG_1114.jpeg",
                "Fotografía de calle/Fotografía de calle/IMG_1120.jpeg"
            ]
        },
        {
            id: "retrato-flash",
            titulo: "Retrato Flash de Estudio",
            descripcion: "El retrato en estudio con flash permite un control total sobre la iluminación, lo que se traduce en imágenes de alta calidad técnica y gran impacto visual. El uso de luz artificial posibilita modelar al sujeto con precisión y crear atmósferas específicas.\n\nEn esta actividad se trabajó con flash de estudio, explorando esquemas de iluminación como luz principal, luz de relleno y luz de efecto. El resultado es una serie de retratos que destacan la expresión, el carácter y la personalidad del modelo.",
            imagenes: [
                "Retrato Flash de estudio/Retrato Flash de estudio/IMG_0789.jpeg",
                "Retrato Flash de estudio/Retrato Flash de estudio/IMG_0792.jpeg",
                "Retrato Flash de estudio/Retrato Flash de estudio/IMG_0794.jpeg",
                "Retrato Flash de estudio/Retrato Flash de estudio/IMG_0796.jpeg"
            ]
        },
        {
            id: "foto-producto",
            titulo: "Foto Producto",
            descripcion: "La fotografía de producto es una disciplina orientada a presentar objetos de manera atractiva, clara y profesional. Es fundamental en el ámbito comercial, donde la imagen del producto influye directamente en la percepción del consumidor.\n\nEn esta sección se realizaron tomas cuidando la composición, la iluminación y el fondo para resaltar las cualidades de cada producto. El objetivo fue lograr imágenes limpias, bien expuestas y visualmente atractivas que comuniquen calidad y detalle.",
            imagenes: [
                "Foto producto/Foto producto/IMG_0648.jpeg",
                "Foto producto/Foto producto/IMG_0773.jpeg",
                "Foto producto/Foto producto/IMG_0780.jpeg"
            ]
        },
        {
            id: "modificadores-luz",
            titulo: "Modificadores de Luz",
            descripcion: "Los modificadores de luz son herramientas esenciales en la fotografía de estudio que permiten controlar la calidad, dirección e intensidad de la iluminación. Su uso transforma por completo el resultado final de una imagen.\n\nEn esta actividad se exploraron diferentes tipos de modificadores como softbox, paraguas, beauty dish y reflectores, observando cómo cada uno genera distintos efectos sobre el sujeto: desde luces suaves y envolventes hasta contrastes marcados y sombras definidas.",
            imagenes: [
                "Modificadores de luz/Modificadores de luz/ARANZA_APBA.jpg",
                "Modificadores de luz/Modificadores de luz/ARANZA_APBA(1).jpg",
                "Modificadores de luz/Modificadores de luz/ITZEL_APBA.jpg"
            ]
        },
        {
            id: "feria-libro",
            titulo: "Feria del Libro",
            descripcion: "La fotografía en eventos culturales como una feria del libro combina el registro documental con la expresión artística. Se trata de capturar la atmósfera, los detalles y los momentos significativos que definen la experiencia.\n\nEsta galería reúne imágenes tomadas durante la visita a la Feria del Libro, donde se documentaron espacios, personas, actividades y la riqueza visual que este tipo de eventos ofrece al observador atento.",
            imagenes: [
                "Feria del libro/Feria del libro/APBA.jpg",
                "Feria del libro/Feria del libro/APBA(1).jpg",
                "Feria del libro/Feria del libro/APBA(2).jpg"
            ]
        },
        {
            id: "distancia-focal",
            titulo: "Distancia Focal",
            descripcion: "La distancia focal determina el campo de visión, la perspectiva y la compresión de planos en una fotografía. Comprender cómo cada lente transforma la escena es fundamental para elegir la herramienta adecuada según la intención visual.\n\nEn este ejercicio se compararon diferentes distancias focales (24mm, 30mm, 35mm y 55mm) fotografiando el mismo sujeto, observando cómo cada una modifica la relación entre el sujeto y su entorno, la profundidad de campo y la sensación de proximidad.",
            imagenes: [
                "Distancia focal/Distancia focal/24mm_APBA.jpeg",
                "Distancia focal/Distancia focal/30mm_APBA.jpeg",
                "Distancia focal/Distancia focal/35mm_APBA.jpeg",
                "Distancia focal/Distancia focal/55mm_APBA.jpeg"
            ]
        }
    ]
};
