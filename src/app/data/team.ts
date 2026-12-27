export interface TeamMember {
  name: string;
  role: string;
  image?: string;
}

export const team: TeamMember[] = [
  {
    name: 'Gabriel de Souza',
    role: 'Coordinador de Proyectos',
    image: new URL('../../assets/team/gabriel.webp', import.meta.url).href,
  },
  {
    name: 'Juan Martín Dabezies',
    role: 'Coordinador de Proyectos',
    image: new URL('../../assets/team/juan-martin-dabezies.webp', import.meta.url).href,
  },
  {
    name: 'Andrés Costa',
    role: 'Realizador audiovisual. Responsable de grabación y edición de materiales sonoros',
    image: new URL('../../assets/team/andres-costa.webp', import.meta.url).href,
  },
  {
    name: 'Aníbal Capoano',
    role: 'Realización audiovisual y músicas originales en proyectos',
    image: new URL('../../assets/team/anibal-capoano.webp', import.meta.url).href,
  },
  {
    name: 'Andrés Cabrera',
    role: 'Coordinador de diseño de instalaciones interpretativas',
    image: new URL('../../assets/team/andres-cabrera.webp', import.meta.url).href,
  },
  {
    name: 'Claudia Píriz',
    role: 'Producción, desarrollo visual y web de proyectos',
  },
  {
    name: 'Verónica Albarellos',
    role: 'Diseños y gestión de contenidos',
  },
  {
    name: 'Analía Pérez Landa',
    role: 'Coordinadora de Proyectos',
  },
  {
    name: 'Denisse Torena',
    role: 'Ilustración, diseño y arte',
  },
  {
    name: 'Sebastián Santana "Pantana"',
    role: 'Ilustración y diseño gráfico de Proyectos',
  },
  {
    name: 'Alejandro Rocchi',
    role: 'Dirección, cámara y edición en documentales',
  },
  {
    name: 'Gabriel Bendahan',
    role: 'Cámara y edición en documentales',
  },
  {
    name: 'Cecilia Pascual',
    role: 'Producción audiovisual',
  },
  {
    name: 'Leticia Berrondo',
    role: 'Gestora de Contenidos y Coordinadora de Talleres en Viviendo a Monte',
  },
  {
    name: 'Pitoka Pena',
    role: 'Directora de fotografía y realizadora audiovisual',
  },
  {
    name: 'Fabiana Operti',
    role: 'Fotografía',
  },
  {
    name: 'Lalo Eirin',
    role: 'Post de audio y grabación músicas',
  },
  {
    name: 'Ximena Insúa',
    role: 'Diseño de comunicación visual',
  },
  {
    name: 'Fuyumi De Labra',
    role: 'Gestora de Contenidos',
  },
  {
    name: 'Lorena Canelas',
    role: 'Ilustración y arte de proyectos',
  },
  {
    name: 'Estefanía Barnetche',
    role: 'Responsable de arte y diseño en los talleres',
  },
];
