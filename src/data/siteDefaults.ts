export interface SiteInfoData {
  name: string;
  shortName: string;
  motto: string;
  foundedYear: number;
  director: string;
  pedagogicalDirector: string;
  directorRole: string;
  directorCredentials: string;
  directorQuote: string;
  directorMessage: string;
  primaryEmail: string;
  admissionsEmail: string;
  whatsapp: string;
  phoneMatola: string;
  phoneMaputo: string;
  hoursMatola: string;
  hoursMaputo: string;
  addressMatola: string;
  addressMaputo: string;
  facebook: string;
  instagram: string;
  announcementText: string;
  announcementActive: boolean;
  missionText: string;
  visionText: string;
}

export interface PhotoSlot {
  id: string;
  title: string;
  category: 'hero' | 'gallery' | 'campi' | 'programs' | 'activities' | 'about' | 'tour' | 'news';
  categoryLabel: string;
  location: string;
  aspectRatio: string;
  defaultUrl: string;
  recommendedSize: string;
  presets: { name: string; url: string }[];
}

export const PHOTO_SLOTS: PhotoSlot[] = [
  {
    id: 'hero_bg',
    title: 'Banner Principal (Fundo da Secção Hero)',
    category: 'hero',
    categoryLabel: 'Início & Destaque',
    location: 'Fundo escuro panorâmico do cabeçalho',
    aspectRatio: '16:9 ou 21:9',
    recommendedSize: '1920x1080px',
    defaultUrl: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=2000&q=80',
    presets: [
      { name: 'Estudantes no Campus Moderno', url: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=2000&q=80' },
      { name: 'Entrada Escolar & Biblioteca Aberta', url: 'https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?auto=format&fit=crop&w=2000&q=80' },
      { name: 'Sala de Aula Tecnológica', url: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=2000&q=80' },
      { name: 'Piscina & Complexo Desportivo', url: 'https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&w=2000&q=80' }
    ]
  },
  {
    id: 'archive_estudo_1',
    title: 'Galeria 1: Aulas Práticas & Concentração em Sala',
    category: 'gallery',
    categoryLabel: 'Galeria & Arquivo Visual',
    location: 'Secção Arquivo Visual & Galeria - Foto 1 (Estudo)',
    aspectRatio: '16:9',
    recommendedSize: '1400x900px',
    defaultUrl: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1400&q=85',
    presets: [
      { name: 'Concentração & Cadernos', url: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1400&q=85' },
      { name: 'Alunos em Grupo de Estudo', url: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1400&q=85' },
      { name: 'Sala Climatizada com Professor', url: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=1400&q=85' }
    ]
  },
  {
    id: 'archive_ciencias_1',
    title: 'Galeria 2: Laboratório Experimental de Ciências & Química',
    category: 'gallery',
    categoryLabel: 'Galeria & Arquivo Visual',
    location: 'Secção Arquivo Visual & Galeria - Foto 2 (Ciências)',
    aspectRatio: '16:9',
    recommendedSize: '1400x900px',
    defaultUrl: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=1400&q=85',
    presets: [
      { name: 'Microscópios & Reagentes', url: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=1400&q=85' },
      { name: 'Experiência de Física & Vidraria', url: 'https://images.unsplash.com/photo-1564069114553-7215e1ff1890?auto=format&fit=crop&w=1400&q=85' }
    ]
  },
  {
    id: 'archive_desporto_1',
    title: 'Galeria 3: Natação Curricular na Piscina Semi-Olímpica',
    category: 'gallery',
    categoryLabel: 'Galeria & Arquivo Visual',
    location: 'Secção Arquivo Visual & Galeria - Foto 3 (Natação)',
    aspectRatio: '16:9',
    recommendedSize: '1400x900px',
    defaultUrl: 'https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&w=1400&q=85',
    presets: [
      { name: 'Piscina Coberta Semi-Olímpica', url: 'https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&w=1400&q=85' },
      { name: 'Treino Aquático & Pistas', url: 'https://images.unsplash.com/photo-1530549387789-4c1017266635?auto=format&fit=crop&w=1400&q=85' }
    ]
  },
  {
    id: 'archive_stem_1',
    title: 'Galeria 4: Robótica Educativa & Programação LEGO',
    category: 'gallery',
    categoryLabel: 'Galeria & Arquivo Visual',
    location: 'Secção Arquivo Visual & Galeria - Foto 4 (STEM)',
    aspectRatio: '16:9',
    recommendedSize: '1400x900px',
    defaultUrl: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1400&q=85',
    presets: [
      { name: 'Bancada de Robótica LEGO', url: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1400&q=85' },
      { name: 'Programação de Computadores', url: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1400&q=85' }
    ]
  },
  {
    id: 'archive_infantil_1',
    title: 'Galeria 5: Desenvolvimento Lúdico & Primeira Infância',
    category: 'gallery',
    categoryLabel: 'Galeria & Arquivo Visual',
    location: 'Secção Arquivo Visual & Galeria - Foto 5 (Infantil)',
    aspectRatio: '16:9',
    recommendedSize: '1400x900px',
    defaultUrl: 'https://images.unsplash.com/photo-1588072432836-e10032774350?auto=format&fit=crop&w=1400&q=85',
    presets: [
      { name: 'Parque Infantil & Brinquedos', url: 'https://images.unsplash.com/photo-1588072432836-e10032774350?auto=format&fit=crop&w=1400&q=85' },
      { name: 'Atividades Sensoriais Jardim', url: 'https://images.unsplash.com/photo-1576495199011-eb94736d05d6?auto=format&fit=crop&w=1400&q=85' }
    ]
  },
  {
    id: 'archive_biblioteca_1',
    title: 'Galeria 6: Biblioteca Central & Espaço de Leitura',
    category: 'gallery',
    categoryLabel: 'Galeria & Arquivo Visual',
    location: 'Secção Arquivo Visual & Galeria - Foto 6 (Biblioteca)',
    aspectRatio: '16:9',
    recommendedSize: '1400x900px',
    defaultUrl: 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=1400&q=85',
    presets: [
      { name: 'Biblioteca Silenciosa & Livros', url: 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=1400&q=85' },
      { name: 'Sala de Leitura Climatizada', url: 'https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?auto=format&fit=crop&w=1400&q=85' }
    ]
  },
  {
    id: 'archive_artes_1',
    title: 'Galeria 7: Educação Artística, Expressão & Criatividade',
    category: 'gallery',
    categoryLabel: 'Galeria & Arquivo Visual',
    location: 'Secção Arquivo Visual & Galeria - Foto 7 (Artes)',
    aspectRatio: '16:9',
    recommendedSize: '1400x900px',
    defaultUrl: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1400&q=85',
    presets: [
      { name: 'Pintura & Artes Plásticas', url: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1400&q=85' },
      { name: 'Música & Instrumentos', url: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=1400&q=85' }
    ]
  },
  {
    id: 'archive_quadra_1',
    title: 'Galeria 8: Pavilhão Polidesportivo & Torneios',
    category: 'gallery',
    categoryLabel: 'Galeria & Arquivo Visual',
    location: 'Secção Arquivo Visual & Galeria - Foto 8 (Desporto)',
    aspectRatio: '16:9',
    recommendedSize: '1400x900px',
    defaultUrl: 'https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=1400&q=85',
    presets: [
      { name: 'Pavilhão Polidesportivo Coberto', url: 'https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=1400&q=85' },
      { name: 'Campo de Jogos e Futsal', url: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=1400&q=85' }
    ]
  },
  {
    id: 'campus_matola',
    title: 'Campus Matola (Sede Principal)',
    category: 'campi',
    categoryLabel: 'Campus & Instalações',
    location: 'Cartão de Instalações & Secção Sobre Campus',
    aspectRatio: '16:9',
    recommendedSize: '1200x800px',
    defaultUrl: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=1200&q=80',
    presets: [
      { name: 'Edifício Escolar Matola', url: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=1200&q=80' },
      { name: 'Pátio Verde & Jardins', url: 'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1200&q=80' },
      { name: 'Fachada Arquitetónica', url: 'https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?auto=format&fit=crop&w=1200&q=80' }
    ]
  },
  {
    id: 'campus_maputo',
    title: 'Campus Maputo (Centro Infantil Bairro Central)',
    category: 'campi',
    categoryLabel: 'Campus & Instalações',
    location: 'Cartão do Polo Maputo & Secção de Instalações',
    aspectRatio: '16:9',
    recommendedSize: '1200x800px',
    defaultUrl: 'https://images.unsplash.com/photo-1588072432836-e10032774350?auto=format&fit=crop&w=1200&q=80',
    presets: [
      { name: 'Espaço Pré-Escolar Colorido', url: 'https://images.unsplash.com/photo-1588072432836-e10032774350?auto=format&fit=crop&w=1200&q=80' },
      { name: 'Sala do Berçário & Brinquedoteca', url: 'https://images.unsplash.com/photo-1576495199011-eb94736d05d6?auto=format&fit=crop&w=1200&q=80' },
      { name: 'Parque Infantil Externo', url: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1200&q=80' }
    ]
  },
  {
    id: 'program_creche',
    title: 'Berçário & Creche (3 meses - 2 anos)',
    category: 'programs',
    categoryLabel: 'Ciclos de Ensino',
    location: 'Cartão e Painel de Berçário & Creche',
    aspectRatio: '4:3 ou 16:9',
    recommendedSize: '1000x700px',
    defaultUrl: 'https://images.unsplash.com/photo-1576495199011-eb94736d05d6?auto=format&fit=crop&w=1000&q=80',
    presets: [
      { name: 'Bebé e Educadora no Berçário', url: 'https://images.unsplash.com/photo-1576495199011-eb94736d05d6?auto=format&fit=crop&w=1000&q=80' },
      { name: 'Brinquedos Sensoriais', url: 'https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?auto=format&fit=crop&w=1000&q=80' },
      { name: 'Sala de Descanso Infantil', url: 'https://images.unsplash.com/photo-1516627145497-ae6968895b74?auto=format&fit=crop&w=1000&q=80' }
    ]
  },
  {
    id: 'program_jardim',
    title: 'Jardim Infantil / Pré-Escolar (3 - 5 anos)',
    category: 'programs',
    categoryLabel: 'Ciclos de Ensino',
    location: 'Cartão de Jardim Infantil & Expressão Lúdica',
    aspectRatio: '4:3 ou 16:9',
    recommendedSize: '1000x700px',
    defaultUrl: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1000&q=80',
    presets: [
      { name: 'Crianças a Desenhar e Pintar', url: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1000&q=80' },
      { name: 'Iniciação à Leitura com Livros', url: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1000&q=80' },
      { name: 'Círculo de Jogos Pedagógicos', url: 'https://images.unsplash.com/photo-1588072432836-e10032774350?auto=format&fit=crop&w=1000&q=80' }
    ]
  },
  {
    id: 'program_primario',
    title: 'Ensino Primário (1ª à 6ª Classe)',
    category: 'programs',
    categoryLabel: 'Ciclos de Ensino',
    location: 'Cartão do Ensino Primário',
    aspectRatio: '4:3 ou 16:9',
    recommendedSize: '1000x700px',
    defaultUrl: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1000&q=80',
    presets: [
      { name: 'Estudantes Primários em Aula', url: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1000&q=80' },
      { name: 'Aprender Matemática no Quadro', url: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=1000&q=80' },
      { name: 'Clube de Leitura Infantil', url: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=1000&q=80' }
    ]
  },
  {
    id: 'program_secundario',
    title: 'Ensino Secundário Geral (7ª à 12ª Classe)',
    category: 'programs',
    categoryLabel: 'Ciclos de Ensino',
    location: 'Cartão do Ensino Secundário Geral',
    aspectRatio: '4:3 ou 16:9',
    recommendedSize: '1000x700px',
    defaultUrl: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1000&q=80',
    presets: [
      { name: 'Grupo de Alunos Secundários', url: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1000&q=80' },
      { name: 'Laboratório de Ciências & Exames', url: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=1000&q=80' },
      { name: 'Estudo em Sala de Informática', url: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1000&q=80' }
    ]
  },
  {
    id: 'about_mission',
    title: 'Imagem da Secção Sobre Nós / Missão',
    category: 'about',
    categoryLabel: 'Sobre Nós & Direção',
    location: 'Aba Missão & Visão na secção Sobre',
    aspectRatio: '4:3',
    recommendedSize: '1000x750px',
    defaultUrl: 'https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=1000&q=80',
    presets: [
      { name: 'Professores e Alunos com Livros', url: 'https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=1000&q=80' },
      { name: 'Campus e Comunidade Escolar', url: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1000&q=80' }
    ]
  },
  {
    id: 'about_director',
    title: 'Fotografia Oficial da Diretora Geral',
    category: 'about',
    categoryLabel: 'Sobre Nós & Direção',
    location: 'Aba Palavra da Direção (Foto redonda de perfil)',
    aspectRatio: '1:1 (Quadrado)',
    recommendedSize: '600x600px',
    defaultUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80',
    presets: [
      { name: 'Diretora / Educadora Formal', url: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80' },
      { name: 'Diretora com Pasta e Sorriso', url: 'https://images.unsplash.com/photo-1580894732444-8ecded7900cd?auto=format&fit=crop&w=400&q=80' }
    ]
  },
  {
    id: 'activity_natacao',
    title: 'Academia de Natação & Piscina Semi-Olímpica',
    category: 'activities',
    categoryLabel: 'Atividades & Desporto',
    location: 'Secção Vida Escolar / Atividades Extracurriculares',
    aspectRatio: '4:3',
    recommendedSize: '800x600px',
    defaultUrl: 'https://images.unsplash.com/photo-1530549387789-4c1017266635?auto=format&fit=crop&w=800&q=80',
    presets: [
      { name: 'Natação Curricular & Competição', url: 'https://images.unsplash.com/photo-1530549387789-4c1017266635?auto=format&fit=crop&w=800&q=80' },
      { name: 'Piscina Coberta e Treinos', url: 'https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&w=800&q=80' }
    ]
  },
  {
    id: 'activity_robotica',
    title: 'Laboratório de Robótica & Programação STEM',
    category: 'activities',
    categoryLabel: 'Atividades & Desporto',
    location: 'Secção Vida Escolar / Clube Robótica',
    aspectRatio: '4:3',
    recommendedSize: '800x600px',
    defaultUrl: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80',
    presets: [
      { name: 'Kits LEGO e Robótica Educativa', url: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80' },
      { name: 'Alunos a Programar Computadores', url: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=800&q=80' }
    ]
  },
  {
    id: 'activity_karate',
    title: 'Karaté Shotokan & Defesa Pessoal',
    category: 'activities',
    categoryLabel: 'Atividades & Desporto',
    location: 'Secção Vida Escolar / Modalidade Karaté',
    aspectRatio: '4:3',
    recommendedSize: '800x600px',
    defaultUrl: 'https://images.unsplash.com/photo-1555597673-b21d5c935865?auto=format&fit=crop&w=800&q=80',
    presets: [
      { name: 'Artes Marciais e Disciplina', url: 'https://images.unsplash.com/photo-1555597673-b21d5c935865?auto=format&fit=crop&w=800&q=80' },
      { name: 'Pavilhão Polidesportivo', url: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=800&q=80' }
    ]
  },
  {
    id: 'activity_musica',
    title: 'Escola de Música, Piano & Coral',
    category: 'activities',
    categoryLabel: 'Atividades & Desporto',
    location: 'Secção Vida Escolar / Música',
    aspectRatio: '4:3',
    recommendedSize: '800x600px',
    defaultUrl: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=800&q=80',
    presets: [
      { name: 'Instrumentos Musicais e Teclado', url: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=800&q=80' },
      { name: 'Canto Coral e Guitarra', url: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=800&q=80' }
    ]
  },
  {
    id: 'activity_ballet',
    title: 'Ballet Clássico & Dança Criativa',
    category: 'activities',
    categoryLabel: 'Atividades & Desporto',
    location: 'Secção Vida Escolar / Dança',
    aspectRatio: '4:3',
    recommendedSize: '800x600px',
    defaultUrl: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&w=800&q=80',
    presets: [
      { name: 'Ballet e Postura Corporal', url: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&w=800&q=80' }
    ]
  },
  {
    id: 'activity_xadrez',
    title: 'Clube de Xadrez & Lógica Estratégica',
    category: 'activities',
    categoryLabel: 'Atividades & Desporto',
    location: 'Secção Vida Escolar / Xadrez',
    aspectRatio: '4:3',
    recommendedSize: '800x600px',
    defaultUrl: 'https://images.unsplash.com/photo-1529699211952-734e80c4d42b?auto=format&fit=crop&w=800&q=80',
    presets: [
      { name: 'Tabuleiro de Xadrez e Peças', url: 'https://images.unsplash.com/photo-1529699211952-734e80c4d42b?auto=format&fit=crop&w=800&q=80' }
    ]
  },
  {
    id: 'tour_matola_piscina',
    title: 'Tour 360º - Piscina Semi-Olímpica (Matola)',
    category: 'tour',
    categoryLabel: 'Tour Virtual 360º',
    location: 'Modal Tour Virtual - Foto 1 Matola',
    aspectRatio: '16:9',
    recommendedSize: '1200x800px',
    defaultUrl: 'https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&w=1200&q=80',
    presets: [
      { name: 'Complexo Aquático Coberto', url: 'https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&w=1200&q=80' }
    ]
  },
  {
    id: 'tour_matola_robotica',
    title: 'Tour 360º - Lab Robótica e Informática (Matola)',
    category: 'tour',
    categoryLabel: 'Tour Virtual 360º',
    location: 'Modal Tour Virtual - Foto 2 Matola',
    aspectRatio: '16:9',
    recommendedSize: '1200x800px',
    defaultUrl: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=80',
    presets: [
      { name: 'Laboratório de Informática Moderno', url: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=80' }
    ]
  },
  {
    id: 'tour_matola_laboratorio',
    title: 'Tour 360º - Laboratório de Ciências (Física & Química)',
    category: 'tour',
    categoryLabel: 'Tour Virtual 360º',
    location: 'Modal Tour Virtual - Foto 3 Matola',
    aspectRatio: '16:9',
    recommendedSize: '1200x800px',
    defaultUrl: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=1200&q=80',
    presets: [
      { name: 'Laboratório de Ciências com Vidraria', url: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=1200&q=80' }
    ]
  },
  {
    id: 'tour_matola_polidesportivo',
    title: 'Tour 360º - Pavilhão Polidesportivo Coberto',
    category: 'tour',
    categoryLabel: 'Tour Virtual 360º',
    location: 'Modal Tour Virtual - Foto 4 Matola',
    aspectRatio: '16:9',
    recommendedSize: '1200x800px',
    defaultUrl: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=1200&q=80',
    presets: [
      { name: 'Campo de Futsal & Basquetebol', url: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=1200&q=80' }
    ]
  },
  {
    id: 'tour_matola_biblioteca',
    title: 'Tour 360º - Biblioteca & Sala de Estudo',
    category: 'tour',
    categoryLabel: 'Tour Virtual 360º',
    location: 'Modal Tour Virtual - Foto 5 Matola',
    aspectRatio: '16:9',
    recommendedSize: '1200x800px',
    defaultUrl: 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=1200&q=80',
    presets: [
      { name: 'Estantes e Mesas de Leitura', url: 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=1200&q=80' }
    ]
  },
  {
    id: 'tour_maputo_bercario',
    title: 'Tour 360º - Berçário Climatizado (Maputo)',
    category: 'tour',
    categoryLabel: 'Tour Virtual 360º',
    location: 'Modal Tour Virtual - Foto 1 Maputo',
    aspectRatio: '16:9',
    recommendedSize: '1200x800px',
    defaultUrl: 'https://images.unsplash.com/photo-1576495199011-eb94736d05d6?auto=format&fit=crop&w=1200&q=80',
    presets: [
      { name: 'Berços e Espaço Aconchegante', url: 'https://images.unsplash.com/photo-1576495199011-eb94736d05d6?auto=format&fit=crop&w=1200&q=80' }
    ]
  },
  {
    id: 'tour_maputo_parque',
    title: 'Tour 360º - Parque Infantil Sensorial (Maputo)',
    category: 'tour',
    categoryLabel: 'Tour Virtual 360º',
    location: 'Modal Tour Virtual - Foto 2 Maputo',
    aspectRatio: '16:9',
    recommendedSize: '1200x800px',
    defaultUrl: 'https://images.unsplash.com/photo-1588072432836-e10032774350?auto=format&fit=crop&w=1200&q=80',
    presets: [
      { name: 'Parque com Relva e Brinquedos', url: 'https://images.unsplash.com/photo-1588072432836-e10032774350?auto=format&fit=crop&w=1200&q=80' }
    ]
  },
  {
    id: 'tour_maputo_salas',
    title: 'Tour 360º - Salas de Aula Pré-Escolares (Maputo)',
    category: 'tour',
    categoryLabel: 'Tour Virtual 360º',
    location: 'Modal Tour Virtual - Foto 3 Maputo',
    aspectRatio: '16:9',
    recommendedSize: '1200x800px',
    defaultUrl: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1200&q=80',
    presets: [
      { name: 'Mesas Infantis e Materiais Didáticos', url: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1200&q=80' }
    ]
  },
  {
    id: 'news_1',
    title: 'Notícia: 100% de Aprovação nos Exames Nacionais',
    category: 'news',
    categoryLabel: 'Notícias & Eventos',
    location: 'Secção de Notícias - Destaque 1',
    aspectRatio: '16:9',
    recommendedSize: '800x500px',
    defaultUrl: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80',
    presets: [
      { name: 'Celebração de Alunos com Diplomas', url: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80' }
    ]
  },
  {
    id: 'news_2',
    title: 'Notícia: Novo Laboratório de Robótica STEM',
    category: 'news',
    categoryLabel: 'Notícias & Eventos',
    location: 'Secção de Notícias - Destaque 2',
    aspectRatio: '16:9',
    recommendedSize: '800x500px',
    defaultUrl: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80',
    presets: [
      { name: 'Tecnologia e Circuitos', url: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80' }
    ]
  },
  {
    id: 'news_3',
    title: 'Notícia: Abertura das Matrículas 2026',
    category: 'news',
    categoryLabel: 'Notícias & Eventos',
    location: 'Secção de Notícias - Destaque 3',
    aspectRatio: '16:9',
    recommendedSize: '800x500px',
    defaultUrl: 'https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&w=800&q=80',
    presets: [
      { name: 'Admissão e Secretária Escolar', url: 'https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&w=800&q=80' }
    ]
  },
  {
    id: 'news_4',
    title: 'Notícia: Festival Aquático e Torneio de Natação',
    category: 'news',
    categoryLabel: 'Notícias & Eventos',
    location: 'Secção de Notícias - Destaque 4',
    aspectRatio: '16:9',
    recommendedSize: '800x500px',
    defaultUrl: 'https://images.unsplash.com/photo-1530549387789-4c1017266635?auto=format&fit=crop&w=800&q=80',
    presets: [
      { name: 'Torneio de Natação na Piscina', url: 'https://images.unsplash.com/photo-1530549387789-4c1017266635?auto=format&fit=crop&w=800&q=80' }
    ]
  }
];

export const DEFAULT_SITE_INFO: SiteInfoData = {
  name: 'Centro Infantil e Colégio O Paraíso',
  shortName: 'Colégio O Paraíso',
  motto: 'Educar com Amor, Rigor e Visão de Futuro',
  foundedYear: 2008,
  director: 'Prof. Dra. Maria Helena Matsinhe',
  pedagogicalDirector: 'Mestre Carlos Mondlane',
  directorRole: 'Diretora Geral & Fundadora',
  directorCredentials: 'Doutorada em Ciências da Educação • 25 anos de dedicação pedagógica',
  directorQuote: 'Educar não é apenas transmitir conteúdos programáticos; é acender a chama da curiosidade, incutir valores de integridade e preparar jovens capazes de liderar com compaixão e determinação.',
  directorMessage: 'No Colégio O Paraíso, cada criança é tratada pelo nome, conhecida nos seus talentos e apoiada nas suas dificuldades. Convidamos todas as famílias a juntarem-se a esta grande comunidade educativa onde o futuro de Moçambique se constrói todos os dias com amor e excelência.',
  primaryEmail: 'info@colegioparaiso.ac.mz',
  admissionsEmail: 'matriculas@colegioparaiso.ac.mz',
  whatsapp: '+258 84 312 4590',
  phoneMatola: '+258 21 720 890 / +258 84 312 4590',
  phoneMaputo: '+258 21 305 440 / +258 87 910 8820',
  hoursMatola: 'Segunda a Sexta: 07h00 - 17h30 | Sábado: 08h00 - 12h00',
  hoursMaputo: 'Segunda a Sexta: 06h45 - 17h45',
  addressMatola: 'Rua Impasse nº 12.208, Bairro Matola-D, Cidade da Matola',
  addressMaputo: 'Av. Filipe Samuel Magaia, Nº 681, Bairro Central, Cidade de Maputo',
  facebook: 'https://facebook.com/ColegioParaisoMocambique',
  instagram: 'https://instagram.com/colegioparaiso_mz',
  announcementText: 'Matrículas e Renovações Abertas para o Ano Letivo 2026 • Desconto de 10% para o 2º e 3º Irmão',
  announcementActive: true,
  missionText: 'Formar integralmente cidadãos conscientes, críticos, criativos e eticamente responsáveis, proporcionando uma educação de excelência que valorize as ciências, as artes, a língua inglesa e o desporto, capacitando cada estudante a transformar a sociedade moçambicana e global.',
  visionText: 'Ser a instituição de referência e de primeira escolha em Moçambique na formação do Berçário ao Ensino Secundário Geral, reconhecida pela excelência no rendimento escolar, inovação tecnológica e no desenvolvimento socioemocional de líderes do amanhã.'
};

export const buildDefaultPhotosMap = (): Record<string, string> => {
  const map: Record<string, string> = {};
  PHOTO_SLOTS.forEach((slot) => {
    map[slot.id] = slot.defaultUrl;
  });
  return map;
};
