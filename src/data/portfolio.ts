export interface ImageMedia {
  type: 'image'
  src: string
  alt: string
  caption: string
  year?: string
  technique?: string
  dimensions?: string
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
      'Serie fotográfica vinculada a un trabajo transversal que también incluía piezas escultóricas. Explora las inseguridades, el caos mental y la relación entre cuerpo, imagen y materia. Tanto las fotografías como las esculturas fueron expuestas en la Facultat de Belles Arts de la Universitat Politécnica de València en 2024.',
    media: [
      {
        type: 'image',
        src: '/images/fotos/Retrato.JPG',
        alt: 'Retrato fotográfico en blanco y negro',
        caption: 'Retrato',
      },
      {
        type: 'image',
        src: '/images/fotos/Gesto.JPG',
        alt: 'Figura en una escena oscura en blanco y negro',
        caption: 'Gesto',
      },
      {
        type: 'image',
        src: '/images/fotos/Velo.JPG',
        alt: 'Figura con el rostro cubierto por una tela',
        caption: 'Velo',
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
      },
      {
        type: 'image',
        src: '/images/cuadros/imitacion_de_sargent.jpeg',
        alt: 'Cuadro titulado Imitación de Sargent',
        caption: 'Imitación de Sargent',
      },    
      {
        type: 'image',
        src: '/images/cuadros/piti_pausa.jpeg',
        alt: 'Cuadro titulado Piti pausa',
        caption: 'Piti pausa',
      },
      {
        type: 'image',
        src: '/images/cuadros/sin_nombre01.jpeg',
        alt: 'Cuadro sin título, primera obra',
        caption: 'Sin nombre 01',
      },
      {
        type: 'image',
        src: '/images/cuadros/sin_nombre02.jpeg',
        alt: 'Cuadro sin título, segunda obra',
        caption: 'Sin nombre 02',
      },
    ],
  },
        {
        slug: 'proyecto-frontend',
        number: '03',
        title: 'Mycrospace',
        category: 'Diseño y Desarrollo Frontend',
        summary: 'Aplicación web para gestionar y analizar datos de laboratorios de análisis de calidad y seguridad alimentaria en el sector cárnico.',
        description:'Proyecto en desarrollo. Mycrospace permite a los técnicos de laboratorio visualizar datos de placas Petri, resultados de recuentos bacterianos, imágenes de muestras y análisis estadísticos.',
        media: [
            {
            type: 'image',
            src: '/images/proyectos/mycro.jpeg',
            alt: 'Captura de pantalla del proyecto frontend',
            caption: 'Vista principal',
            },
  ],
},
]

