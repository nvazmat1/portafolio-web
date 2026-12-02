export interface ImageMedia {
  type: 'image'
  src: string
  alt: string
  caption: string
  year?: string
  technique?: string
  dimensions?: string
  format?: string
  description?: string
}

export interface VideoMedia {
  type: 'video'
  src: string
  poster?: string
  alt: string
  caption: string
}

export type PortfolioMedia = ImageMedia | VideoMedia

export interface PortfolioProject {
  slug: string
  number: string
  title: string
  category: string
  summary: string
  description: string
  media: PortfolioMedia[]
}

export interface PortfolioVideo {
  title: string
  src: string
  poster?: string
  description: string
}

export const projects: PortfolioProject[] = [
  {
    slug: 'entre-el-ruido-y-la-forma',
    number: '01',
    title: 'Nayra Vázquez Mateo',
    category: 'Fotografía',
    summary: 'Una exploración visual de la inseguridad y el caos mental.',
    description:
      'Serie fotográfica vinculada a un trabajo transversal que también incluía piezas escultóricas. Explora las inseguridades, el caos mental y la relación entre cuerpo, imagen y materia. Tanto las fotografías como las esculturas se expusieron en la Facultat de Belles Arts de la Universitat Politècnica de València en 2024. Actualmente no están expuestas.',
    media: [
      {
        type: 'image',
        src: '/images/fotos/Retrato.JPG',
        alt: 'Retrato fotográfico en blanco y negro',
        caption: 'Retrato',
        year: '2024',
        technique: 'Fotografía digital con cámara Canon; edición en Photoshop',
        format: '1280 × 1660 px',
        description: 'Primer plano en blanco y negro que centra la mirada y el rostro.',
      },
      {
        type: 'image',
        src: '/images/fotos/Gesto.JPG',
        alt: 'Figura en una escena oscura en blanco y negro',
        caption: 'Gesto',
        year: '2024',
        technique: 'Fotografía digital con cámara Canon; edición en Photoshop',
        format: '1920 × 1280 px',
        description: 'Figura central en una escena oscura, rodeada por varias manos.',
      },
      {
        type: 'image',
        src: '/images/fotos/Velo.JPG',
        alt: 'Figura con el rostro cubierto por una tela',
        caption: 'Velo',
        year: '2024',
        technique: 'Fotografía digital con cámara Canon; edición en Photoshop',
        format: '1920 × 1280 px',
        description: 'Figura sentada con el rostro cubierto por una tela clara frente a un fondo oscuro.',
      },
    ],
  },
  {
    slug: 'archivo-pictorico',
    number: '02',
    title: 'Archivo pictórico',
    category: 'Pintura',
    summary: 'Una selección de obras pictóricas del archivo personal.',
    description:
      'Selección de pinturas de archivo personal que exploran temas como el duelo, el cuerpo fragmentado y la identidad.',
    media: [
      {
        type: 'image',
        src: '/images/cuadros/homenaje.jpeg',
        alt: 'Cuadro titulado Homenaje',
        caption: 'Homenaje',
        year: '2026',
        technique: 'Óleo sobre tela',
        dimensions: '60 × 80 cm',
        description: 'Figura recostada en un interior oscuro, iluminada por una luz cálida que entra desde la ventana.',
      },
      {
        type: 'image',
        src: '/images/cuadros/imitacion_de_sargent.jpeg',
        alt: 'Cuadro titulado Imitación de Sargent',
        caption: 'Imitación de Sargent',
        year: '2026',
        technique: 'Óleo sobre tela',
        dimensions: '80 × 100 cm',
        description: 'Figura vestida de blanco en un jardín nocturno, entre flores y faroles.',
      },    
      {
        type: 'image',
        src: '/images/cuadros/piti_pausa.jpeg',
        alt: 'Cuadro titulado Piti pausa',
        caption: 'Piti pausa',
        year: '2026',
        technique: 'Óleo sobre tela',
        dimensions: '80 × 50 cm',
        description: 'Figura recostada sobre un sofá en un interior de luz tenue.',
      },
      {
        type: 'image',
        src: '/images/cuadros/sin_nombre01.jpeg',
        alt: 'Cuadro sin título, primera obra',
        caption: 'Sin nombre 01',
        year: '2026',
        technique: 'Óleo sobre tela',
        dimensions: '80 × 65 cm',
        description: 'Fragmento de una figura en tonos ocres y rosados sobre un fondo oscuro.',
      },
      {
        type: 'image',
        src: '/images/cuadros/sin_nombre02.jpeg',
        alt: 'Cuadro sin título, segunda obra',
        caption: 'Sin nombre 02',
        year: '2026',
        technique: 'Óleo sobre tabla',
        dimensions: '10 × 15 cm',
        description: 'Retrato en tonos azules y malvas, con parte de los rasgos cubierta por una textura clara.',
      },
    ],
  },
        {
        slug: 'proyecto-frontend',
        number: '03',
        title: 'Mycrospace',
        category: 'Diseño y Desarrollo Frontend',
        summary: 'Aplicación web para gestionar y analizar datos de laboratorios de análisis de calidad y seguridad alimentaria en el sector cárnico.',
        description: 'Proyecto en desarrollo en el que sigo trabajando. Mycrospace permite a los técnicos de laboratorio visualizar datos de placas Petri, resultados de recuentos bacterianos, imágenes de muestras y análisis estadísticos.',
        media: [
            {
            type: 'image',
            src: '/images/proyectos/mycro.jpeg',
            alt: 'Captura de pantalla del proyecto frontend',
            caption: 'Vista principal',
            description: 'Captura de la interfaz de la aplicación Mycrospace.',
            },
  ],
},
]

