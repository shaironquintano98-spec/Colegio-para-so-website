import { EducationProgram, CampusInfo, NewsItem, SchoolEvent, StudentRecord, StudyResource } from '../types';

export const SCHOOL_GENERAL_INFO = {
  name: 'Centro Infantil e Colégio O Paraíso',
  shortName: 'Colégio O Paraíso',
  motto: 'Educar com Amor, Rigor e Visão de Futuro',
  foundedYear: 2008,
  director: 'Prof. Dra. Maria Helena Matsinhe',
  pedagogicalDirector: 'Mestre Carlos Mondlane',
  primaryEmail: 'info@colegioparaiso.ac.mz',
  admissionsEmail: 'matriculas@colegioparaiso.ac.mz',
  social: {
    facebook: 'https://facebook.com/ColegioParaisoMocambique',
    instagram: 'https://instagram.com/colegioparaiso_mz',
    whatsapp: '+258 84 312 4590',
  }
};

export const CAMPUSES: CampusInfo[] = [
  {
    id: 'matola',
    name: 'Campus Matola (Sede)',
    tagline: 'Ensino Completo: Do Berçário à 12ª Classe do Ensino Secundário',
    address: 'Rua Impasse nº 12.208, Bairro Matola-D',
    neighborhood: 'Matola-D',
    city: 'Cidade da Matola',
    phone: ['+258 21 720 890', '+258 84 312 4590', '+258 82 555 4321'],
    email: 'matola@colegioparaiso.ac.mz',
    levelsOffered: [
      'Berçário & Creche (3m - 2 anos)',
      'Jardim Infantil (3 - 5 anos)',
      'Ensino Primário (1ª à 6ª Classe)',
      'Ensino Secundário Geral - 1º Ciclo (7ª à 9ª Classe)',
      'Ensino Secundário Geral - 2º Ciclo (10ª à 12ª - Ciências & Letras)'
    ],
    facilities: [
      {
        icon: 'Waves',
        title: 'Piscina Semi-Olímpica',
        description: 'Complexo aquático coberto e aquecido para aulas curriculares de natação e treinos desportivos.'
      },
      {
        icon: 'Cpu',
        title: 'Laboratórios de Informática & STEM',
        description: 'Equipados com computadores modernos, internet por fibra óptica de alta velocidade e kits de robótica educativa.'
      },
      {
        icon: 'FlaskConical',
        title: 'Laboratório de Ciências Naturais',
        description: 'Ambiente prático para experiências de Física, Química e Biologia do 2º Ciclo Secundário.'
      },
      {
        icon: 'Trophy',
        title: 'Campo Polidesportivo Coberto',
        description: 'Piso amortecido para Futsal, Basquetebol, Voleibol, Andebol e Ginástica.'
      },
      {
        icon: 'BookOpen',
        title: 'Biblioteca & Sala Multimédia',
        description: 'Mais de 5.000 volumes físicos e acervo digital integrado para pesquisa e estudo orientado.'
      },
      {
        icon: 'Utensils',
        title: 'Refeitório & Cantina com Nutricionista',
        description: 'Refeições equilibradas preparadas diariamente segundo normas rigorosas de higiene.'
      }
    ],
    hours: 'Segunda a Sexta: 07h00 - 17h30 | Sábado: 08h00 - 12h00',
    googleMapEmbedUrl: 'https://maps.google.com/maps?q=Matola+D+Mozambique&t=&z=14&ie=UTF8&iwloc=&output=embed',
    image: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: 'maputo',
    name: 'Campus Maputo (Centro Infantil)',
    tagline: 'Especializado em Primeira Infância & Desenvolvimento Aconchegante',
    address: 'Av. Filipe Samuel Magaia, Nº 681, Bairro Central',
    neighborhood: 'Bairro Central / Kanpfumo',
    city: 'Cidade de Maputo',
    phone: ['+258 21 305 440', '+258 87 910 8820'],
    email: 'maputo@colegioparaiso.ac.mz',
    levelsOffered: [
      'Berçário (3 a 11 meses)',
      'Creche (1 a 2 anos)',
      'Jardim Infantil / Pré-Escolar (3 a 5 anos)',
      'Atividades Lúdico-Pedagógicas & Expressão Artística'
    ],
    facilities: [
      {
        icon: 'HeartHandshake',
        title: 'Berçário Climatizado & Lactário',
        description: 'Ambiente acolhedor, esterilizado e monitorizado por educadoras de infância e enfermeira permanente.'
      },
      {
        icon: 'Sun',
        title: 'Parque Infantil & Área Sensorial',
        description: 'Espaço exterior seguro com relva sintética macia, brinquedos psicomotores e jogos educativos.'
      },
      {
        icon: 'Music',
        title: 'Sala de Expressão & Psicomotricidade',
        description: 'Música, dança, teatro de fantoches e contação de histórias para desenvolvimento cognitivo e emocional.'
      },
      {
        icon: 'ShieldCheck',
        title: 'Segurança 24h & Controlo Biométrico',
        description: 'Acesso controlado rigoroso e videovigilância para a máxima tranquilidade dos encarregados de educação.'
      }
    ],
    hours: 'Segunda a Sexta: 06h45 - 17h45',
    googleMapEmbedUrl: 'https://maps.google.com/maps?q=Avenida+Filipe+Samuel+Magaia+Maputo&t=&z=15&ie=UTF8&iwloc=&output=embed',
    image: 'https://images.unsplash.com/photo-1588072432836-e10032774350?auto=format&fit=crop&w=1200&q=80'
  }
];

export const EDUCATION_PROGRAMS: EducationProgram[] = [
  {
    id: 'creche',
    title: 'Berçário & Creche',
    subtitle: 'Os Primeiros Passos com Carinho, Segurança e Estímulo Precoce',
    ageRange: '3 meses aos 2 anos',
    grades: 'Berçário, Sala 1 Ano e Sala 2 Anos',
    description: 'No Centro Infantil O Paraíso, proporcionamos um ambiente seguro, acolhedor e altamente estimulante. A nossa equipa multidisciplinar acompanha cada conquista motora, linguística e afetiva do seu bebé com acompanhamento nutricional e de saúde.',
    features: [
      'Rácio reduzido de bebés por educadora/auxiliar',
      'Acompanhamento diário com caderneta digital do bebé',
      'Estimulação sensorial e psicomotricidade adequada à idade',
      'Refeições e papas saudáveis preparadas na hora',
      'Enfermeira pediátrica no local para triagem de saúde'
    ],
    schedule: '06h45 às 17h30 (Regime Integral com sestas monitorizadas)',
    curriculumHighlights: [
      'Psicomotricidade & Coordenação Motora Fina',
      'Linguagem e Canções Tradicionais & Universais',
      'Socialização e Descoberta do Meio Natural',
      'Iniciação à Higiene Pessoal e Autonomia'
    ],
    bannerImage: 'https://images.unsplash.com/photo-1576495199011-eb94736d05d6?auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 'jardim',
    title: 'Jardim Infantil / Pré-Escolar',
    subtitle: 'Criatividade, Iniciação à Leitura, Raciocínio Lógico e Inglês',
    ageRange: '3 aos 5 anos',
    grades: 'Nível 1 (3 anos), Nível 2 (4 anos) e Nível 3 (5 anos)',
    description: 'A fase pré-escolar é essencial para despertar a curiosidade e o gosto pelo saber. Através da pedagogia ativa, jogos matemáticos, bilinguismo precoce (Inglês) e atividades artísticas, preparamos as crianças para uma transição suave e brilhante para o Ensino Primário.',
    features: [
      'Iniciação ao Inglês diário com metodologia lúdica',
      'Aulas de Natação adaptada na piscina do colégio',
      'Música, Karaté Infantil, Ballet e Teatro Escolar',
      'Laboratório de Iniciação Digital (Tablets Educativos supervisionados)',
      'Projetos ambientais e horta pedagógica sustentável'
    ],
    schedule: '07h15 às 12h30 (Meio Período) ou 07h15 às 17h30 (Tempo Integral com Apoio ao Estudo)',
    curriculumHighlights: [
      'Pré-Leitura, Grafomotricidade & Consciência Fonológica',
      'Noções Lógico-Matemáticas & Resolução de Problemas',
      'Expressão Plástica, Pintura e Escultura',
      'Educação Cívica, Partilha e Valores Morais'
    ],
    bannerImage: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 'primario',
    title: 'Ensino Primário (1ª à 6ª Classe)',
    subtitle: 'Bases Académicas Sólidas, Rigor Pedagógico e Formação de Caráter',
    ageRange: '6 aos 11 anos',
    grades: '1º Ciclo (1ª e 2ª Classe) & 2º Ciclo (3ª à 6ª Classe)',
    description: 'Seguindo o Currículo Oficial de Moçambique (MINEDH) enriquecido com reforço de Matemática, Ciências, Língua Portuguesa e Língua Inglesa. Desenvolvemos o pensamento crítico, a escrita fluente e o espírito de investigação num ambiente disciplinado e inspirador.',
    features: [
      'Laboratório de Informática & Introdução à Lógica de Programação',
      'Clube de Leitura e Escrita Criativa com biblioteca ativa',
      'Natação curricular e modalidades desportivas coletivas',
      'Acompanhamento e apoio ao estudo diário pós-aulas',
      'Preparação intensiva para os Exames do Ensino Primário'
    ],
    schedule: 'Manhã: 07h00 - 12h30 | Tarde: 12h45 - 17h30 | Integral: 07h00 - 17h30',
    curriculumHighlights: [
      'Língua Portuguesa & Compreensão de Textos',
      'Matemática Prática & Raciocínio Abstrato',
      'Ciências Naturais & Educação Ambiental',
      'Ciências Sociais, História e Geografia de Moçambique',
      'Língua Inglesa (Cambridge English Pathways)',
      'Educação Visual, Musical e Educação Física'
    ],
    bannerImage: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 'secundario',
    title: 'Ensino Secundário Geral (7ª à 12ª Classe)',
    subtitle: 'Excelência nos Exames Nacionais e Passaporte para as Melhores Universidades',
    ageRange: '12 aos 18 anos',
    grades: '1º Ciclo ESG (7ª à 9ª Classe) & 2º Ciclo ESG (10ª à 12ª - Secção de Ciências e Secção de Letras)',
    description: 'O Ensino Secundário do Colégio O Paraíso tem uma reputação ímpar na Província de Maputo e Cidade da Matola, com taxa histórica de 100% de aprovações nos Exames Nacionais do MINEDH. Formamos líderes éticos, cientistas rigorosos e cidadãos preparados para o Ensino Superior nacional e internacional.',
    features: [
      'Secções Especializadas no 2º Ciclo: Ciências com Biologia/Química/Física ou Letras com História/Geografia/Filosofia',
      'Laboratórios reais de Química, Física e Informática Avançada',
      'Orientação Vocacional e preparação para Exames de Admissão (UEM, UP, UDM, ISCTEM, etc.)',
      'Simulações regulares de Exames Nacionais e Provas de Avaliação Provincial',
      'Robótica, Empreendedorismo Juvenil e Torneios de Oratória e Debates'
    ],
    schedule: '07h00 às 13h40 (Turno da Manhã) + Aulas de Reforço e Laboratórios à Tarde',
    curriculumHighlights: [
      'Matemática Avançada, Física e Química Experimental',
      'Biologia Geral, Genética e Ecologia',
      'Língua Portuguesa, Literatura Moçambicana e Lusófona',
      'Inglês Avançado & Francês Curricular',
      'Filosofia, Introdução à Democracia e Direitos Humanos',
      'Tecnologias de Informação e Comunicação (TIC)'
    ],
    bannerImage: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1000&q=80'
  }
];

export const TUITION_STRUCTURE = {
  currency: 'MZN',
  academicYear: '2026',
  levels: [
    {
      id: 'creche',
      name: 'Berçário & Creche (3m - 2 anos)',
      enrollmentFee: 4500,
      monthlyTuitionHalfDay: 5800,
      monthlyTuitionFullDay: 8500,
      reRegistrationFee: 3500,
      materialsAnnualFee: 2500,
    },
    {
      id: 'jardim',
      name: 'Jardim Infantil / Pré-Escolar (3 - 5 anos)',
      enrollmentFee: 5000,
      monthlyTuitionHalfDay: 6200,
      monthlyTuitionFullDay: 9200,
      reRegistrationFee: 4000,
      materialsAnnualFee: 3000,
    },
    {
      id: 'primario-1-3',
      name: 'Ensino Primário (1ª à 3ª Classe)',
      enrollmentFee: 5500,
      monthlyTuitionHalfDay: 6800,
      monthlyTuitionFullDay: 10500,
      reRegistrationFee: 4500,
      materialsAnnualFee: 3500,
    },
    {
      id: 'primario-4-6',
      name: 'Ensino Primário (4ª à 6ª Classe)',
      enrollmentFee: 6000,
      monthlyTuitionHalfDay: 7400,
      monthlyTuitionFullDay: 11200,
      reRegistrationFee: 5000,
      materialsAnnualFee: 3500,
    },
    {
      id: 'secundario-7-9',
      name: 'Ensino Secundário - 1º Ciclo (7ª à 9ª Classe)',
      enrollmentFee: 6500,
      monthlyTuitionHalfDay: 8200,
      monthlyTuitionFullDay: 12500,
      reRegistrationFee: 5500,
      materialsAnnualFee: 4000,
    },
    {
      id: 'secundario-10-12',
      name: 'Ensino Secundário - 2º Ciclo (10ª à 12ª Classe)',
      enrollmentFee: 7500,
      monthlyTuitionHalfDay: 9400,
      monthlyTuitionFullDay: 13800,
      reRegistrationFee: 6000,
      materialsAnnualFee: 4500,
    }
  ],
  transportRoutes: [
    { id: 'matola-internal', name: 'Rota 1: Bairros Matola (Matola-D, C, A, Fomento, Liberdade)', monthlyFee: 2400 },
    { id: 'machava', name: 'Rota 2: Corredor Machava, Bunhiça, Trevo, Km 15 & Singatela', monthlyFee: 2900 },
    { id: 'maputo-central', name: 'Rota 3: Maputo Central, Malhangalene, Sommerschield & Alto Maé', monthlyFee: 3600 },
    { id: 'zimpeto-marracuene', name: 'Rota 4: Zimpeto, Magoanine, Intaka & Guava', monthlyFee: 4200 },
  ],
  canteenMealPlans: [
    { id: 'none', name: 'Sem Refeição (Traz lanche de casa)', monthlyFee: 0 },
    { id: 'lunch-only', name: 'Apenas Almoço Quente Completo + Sobremesa/Fruta', monthlyFee: 3200 },
    { id: 'full-nutrition', name: 'Plano Integral (Pequeno-almoço + Almoço + Lanche da Tarde)', monthlyFee: 4800 },
  ],
  extracurricularClubs: [
    { id: 'natacao-pro', name: 'Academia de Natação de Competição (3x semana)', monthlyFee: 1500 },
    { id: 'robotica-stem', name: 'Clube de Robótica & Programação LEGO Education', monthlyFee: 1800 },
    { id: 'karate', name: 'Karaté Shotokan & Defesa Pessoal com Mestre Graduado', monthlyFee: 1200 },
    { id: 'ballet', name: 'Ballet Clássico & Expressão Corporal', monthlyFee: 1300 },
    { id: 'musica-piano', name: 'Música (Piano, Guitarra e Canto Coral)', monthlyFee: 1400 },
    { id: 'xadrez', name: 'Clube de Xadrez & Desenvolvimento Estratégico', monthlyFee: 800 }
  ]
};

export const NEWS_ITEMS: NewsItem[] = [
  {
    id: 'news-1',
    title: '100% de Aprovação nos Exames Nacionais da 10ª e 12ª Classe',
    category: 'Pedagógico',
    date: '2026-02-10',
    summary: 'Os alunos do Colégio O Paraíso alcançaram resultados históricos na província de Maputo, liderando as médias em Matemática, Física e Biologia.',
    content: 'Pelo 5º ano consecutivo, o Centro Infantil e Colégio O Paraíso celebra uma taxa exemplar de 100% de aprovação nos Exames Nacionais de Moçambique promovidos pelo MINEDH. Destacamos os mais de 45 alunos admitidos diretamente no ensino superior público e privado (UEM, ISCTEM, UP e bolsas internacionais). Parabéns ao corpo docente e a todos os estudantes!',
    imageUrl: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80',
    featured: true
  },
  {
    id: 'news-2',
    title: 'Inauguração do Novo Laboratório de Robótica e Inteligência Artificial',
    category: 'Institucional',
    date: '2026-02-02',
    summary: 'Novas bancadas tecnológicas e kits de programação para estudantes da 4ª à 12ª classe no Campus Matola-D.',
    content: 'O Colégio O Paraíso reforça a sua liderança na educação tecnológica em Moçambique com a entrega do novo laboratório STEM dotado de fibra óptica de 500Mbps, impressora 3D para prototipagem e módulos de automação.',
    imageUrl: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80',
    featured: true
  },
  {
    id: 'news-3',
    title: 'Abertura das Matrículas e Renovação para o Ano Letivo 2026',
    category: 'Avisos MINEDH',
    date: '2026-01-15',
    summary: 'Processo 100% digital com pré-inscrição online, desconto para irmãos e facilidades de pagamento via M-Pesa e transferências.',
    content: 'Informamos a todos os encarregados de educação que se encontram abertas as vagas para novos ingressos do Berçário à 12ª Classe. As vagas são limitadas a um máximo de 20 a 24 alunos por turma para garantir o rigor pedagógico personalizado.',
    imageUrl: 'https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'news-4',
    title: 'Grande Festival Aquático e Torneio Inter-Escolar de Natação',
    category: 'Desporto & Cultura',
    date: '2026-03-14',
    summary: 'Piscina semi-olímpica do Campus Matola acolhe mais de 12 escolas e colégios da área metropolitana de Maputo.',
    content: 'Com provas de costas, bruços, mariposa e estafetas livres, o evento reuniu centenas de famílias num ambiente festivo com demonstrações dos pequenos do Jardim Infantil até aos atletas da 12ª classe.',
    imageUrl: 'https://images.unsplash.com/photo-1530549387789-4c1017266635?auto=format&fit=crop&w=800&q=80'
  }
];

export const SCHOOL_EVENTS: SchoolEvent[] = [
  {
    id: 'ev-1',
    title: 'Reunião Geral de Encarregados de Educação (1º Trimestre)',
    date: '2026-03-07',
    time: '08h30 - 11h30',
    location: 'Auditório Principal - Campus Matola-D & Transmissão Online',
    category: 'Reunião',
    description: 'Apresentação das diretrizes pedagógicas, metas do trimestre e eleição da comissão de pais.'
  },
  {
    id: 'ev-2',
    title: 'Feira Anual de Ciências & Inovação Tecnológica',
    date: '2026-04-18',
    time: '09h00 - 15h00',
    location: 'Pavilhão de Feiras do Colégio O Paraíso',
    category: 'Académico',
    description: 'Apresentação de mais de 60 projetos científicos elaborados pelos alunos do Primário e Secundário.'
  },
  {
    id: 'ev-3',
    title: 'Celebração do Dia Internacional da Criança & Sarau Cultural',
    date: '2026-06-01',
    time: '08h00 - 16h00',
    location: 'Ambos os Campus (Matola & Maputo)',
    category: 'Cultural',
    description: 'Jogos tradicionais moçambicanos, dança, teatro de fantoches, pinturas faciais e piquenique escolar.'
  },
  {
    id: 'ev-4',
    title: 'Provas de Avaliação Trimestrais (1º Trimestre)',
    date: '2026-05-12',
    time: 'Conforme Horário Escolar',
    location: 'Todas as Salas de Aula',
    category: 'Académico',
    description: 'Período oficial de testes e avaliações escritas de todas as disciplinas curriculares.'
  }
];

export const STUDY_RESOURCES: StudyResource[] = [
  {
    id: 'res-1',
    title: 'Guia de Preparação para Exames Nacionais de Matemática - 12ª Classe',
    grade: '12ª Classe',
    subject: 'Matemática',
    type: 'Exame Nacional',
    fileSize: '3.4 MB (PDF)',
    year: '2025/2026',
    downloadsCount: 1420
  },
  {
    id: 'res-2',
    title: 'Compêndio de Exercícios Resolvidos de Física Geral - 10ª Classe',
    grade: '10ª Classe',
    subject: 'Física',
    type: 'Ficha de Exercícios',
    fileSize: '2.8 MB (PDF)',
    year: '2025',
    downloadsCount: 980
  },
  {
    id: 'res-3',
    title: 'Caderno de Leitura, Gramática e Redação Portuguesa - 6ª Classe',
    grade: '6ª Classe',
    subject: 'Língua Portuguesa',
    type: 'Guia de Estudo',
    fileSize: '1.9 MB (PDF)',
    year: '2026',
    downloadsCount: 1150
  },
  {
    id: 'res-4',
    title: 'Fichas de Ciências Naturais e Biologia Humana - 9ª Classe',
    grade: '9ª Classe',
    subject: 'Biologia',
    type: 'Ficha de Exercícios',
    fileSize: '4.1 MB (PDF)',
    year: '2025',
    downloadsCount: 760
  },
  {
    id: 'res-5',
    title: 'Manual de Iniciação à Língua Inglesa - Pré-Escolar & 1ª Classe',
    grade: 'Jardim / 1ª Classe',
    subject: 'Inglês',
    type: 'Plano Curricular',
    fileSize: '5.2 MB (PDF)',
    year: '2026',
    downloadsCount: 890
  }
];

export const SAMPLE_STUDENT_RECORDS: Record<string, StudentRecord> = {
  'CP-2026-001': {
    id: 'student-1',
    studentNumber: 'CP-2026-001',
    fullName: 'Eliana Cristina Santos',
    grade: '10ª Classe',
    cycle: 'Ensino Secundário - Secção Ciências',
    classRoom: 'Turma 10-A (Sala 14)',
    shift: 'Manhã',
    campus: 'Matola',
    guardianName: 'Dr. Alberto Santos',
    guardianPhone: '+258 84 990 1122',
    guardianEmail: 'alberto.santos@gmail.com',
    overallAverage: 16.8,
    attendanceRate: 98.5,
    conduct: 'Excelente',
    grades: [
      { subject: 'Matemática', test1: 17, test2: 18, assignment: 17, trimestreAverage: 17.3, status: 'Aprovado', teacher: 'Prof. Américo Sitoe' },
      { subject: 'Física', test1: 16, test2: 15, assignment: 17, trimestreAverage: 16.0, status: 'Aprovado', teacher: 'Prof. Sérgio Manhiça' },
      { subject: 'Química', test1: 18, test2: 17, assignment: 18, trimestreAverage: 17.7, status: 'Aprovado', teacher: 'Dra. Luísa Cossa' },
      { subject: 'Biologia', test1: 16, test2: 16, assignment: 17, trimestreAverage: 16.3, status: 'Aprovado', teacher: 'Prof. Tomás Nhaca' },
      { subject: 'Língua Portuguesa', test1: 15, test2: 16, assignment: 16, trimestreAverage: 15.7, status: 'Aprovado', teacher: 'Dra. Judite Mondlane' },
      { subject: 'Língua Inglesa', test1: 19, test2: 18, assignment: 19, trimestreAverage: 18.7, status: 'Aprovado', teacher: 'Prof. David Mabunda' },
      { subject: 'TIC & Informática', test1: 18, test2: 19, assignment: 18, trimestreAverage: 18.3, status: 'Aprovado', teacher: 'Eng. Rui Langa' },
    ],
    invoices: [
      { id: 'INV-2026-01', month: 'Janeiro 2026', amount: 9400, dueDate: '2026-01-10', status: 'Pago', paidDate: '2026-01-08', receiptNumber: 'REC-MAT-8841' },
      { id: 'INV-2026-02', month: 'Fevereiro 2026', amount: 9400, dueDate: '2026-02-10', status: 'Pago', paidDate: '2026-02-05', receiptNumber: 'REC-MAT-9214' },
      { id: 'INV-2026-03', month: 'Março 2026', amount: 9400, dueDate: '2026-03-10', status: 'Pendente' },
    ],
    schedule: [
      {
        day: 'Segunda-feira',
        classes: [
          { time: '07h00 - 08h30', subject: 'Matemática', teacher: 'Prof. Américo Sitoe', room: 'Sala 14' },
          { time: '08h35 - 10h05', subject: 'Física (Teoria + Problemas)', teacher: 'Prof. Sérgio Manhiça', room: 'Sala 14' },
          { time: '10h25 - 11h55', subject: 'Química Laboratorial', teacher: 'Dra. Luísa Cossa', room: 'Lab. Ciências 1' },
          { time: '12h00 - 13h30', subject: 'Língua Portuguesa', teacher: 'Dra. Judite Mondlane', room: 'Sala 14' }
        ]
      },
      {
        day: 'Terça-feira',
        classes: [
          { time: '07h00 - 08h30', subject: 'Biologia', teacher: 'Prof. Tomás Nhaca', room: 'Sala 14' },
          { time: '08h35 - 10h05', subject: 'Inglês Avançado', teacher: 'Prof. David Mabunda', room: 'Sala Multimédia' },
          { time: '10h25 - 11h55', subject: 'TIC / Programação', teacher: 'Eng. Rui Langa', room: 'Lab. Informática' },
          { time: '12h00 - 13h30', subject: 'Natação Curricular', teacher: 'Treinador Zeca', room: 'Piscina Olímpica' }
        ]
      }
    ],
    notices: [
      {
        id: 'not-1',
        date: '2026-02-20',
        title: 'Trabalho de Campo de Biologia e Ecologia na Ponta do Ouro',
        message: 'A aula prática de campo terá lugar no próximo sábado. É obrigatório o envio da autorização assinada.',
        sender: 'Prof. Tomás Nhaca',
        priority: 'Importante'
      },
      {
        id: 'not-2',
        date: '2026-02-15',
        title: 'Olimpíada Provincial de Matemática da Matola',
        message: 'Parabéns à aluna Eliana por ter sido selecionada para representar o Colégio O Paraíso na fase provincial!',
        sender: 'Direção Pedagógica',
        priority: 'Normal'
      }
    ]
  },
  'CP-2026-002': {
    id: 'student-2',
    studentNumber: 'CP-2026-002',
    fullName: 'Mauro André Macamo',
    grade: '3ª Classe',
    cycle: 'Ensino Primário (1º Ciclo)',
    classRoom: 'Turma 3-B (Sala 06)',
    shift: 'Integral',
    campus: 'Matola',
    guardianName: 'Dra. Cláudia Macamo',
    guardianPhone: '+258 82 441 9900',
    guardianEmail: 'claudia.macamo@empresa.co.mz',
    overallAverage: 18.2,
    attendanceRate: 99.1,
    conduct: 'Excelente',
    grades: [
      { subject: 'Língua Portuguesa', test1: 18, test2: 19, assignment: 18, trimestreAverage: 18.3, status: 'Aprovado', teacher: 'Profª. Teresa Nhantumbo' },
      { subject: 'Matemática', test1: 19, test2: 19, assignment: 20, trimestreAverage: 19.3, status: 'Aprovado', teacher: 'Profª. Teresa Nhantumbo' },
      { subject: 'Ciências Naturais', test1: 17, test2: 18, assignment: 18, trimestreAverage: 17.7, status: 'Aprovado', teacher: 'Profª. Teresa Nhantumbo' },
      { subject: 'Ciências Sociais', test1: 18, test2: 17, assignment: 18, trimestreAverage: 17.7, status: 'Aprovado', teacher: 'Profª. Teresa Nhantumbo' },
      { subject: 'Educação Física & Natação', test1: 19, test2: 20, assignment: 19, trimestreAverage: 19.3, status: 'Aprovado', teacher: 'Treinador Paulino' },
      { subject: 'Educação Visual & Artes', test1: 18, test2: 18, assignment: 19, trimestreAverage: 18.3, status: 'Aprovado', teacher: 'Prof. Belmiro' }
    ],
    invoices: [
      { id: 'INV-2026-P01', month: 'Janeiro 2026', amount: 10500, dueDate: '2026-01-10', status: 'Pago', paidDate: '2026-01-05', receiptNumber: 'REC-PRI-4412' },
      { id: 'INV-2026-P02', month: 'Fevereiro 2026', amount: 10500, dueDate: '2026-02-10', status: 'Pago', paidDate: '2026-02-08', receiptNumber: 'REC-PRI-4991' },
      { id: 'INV-2026-P03', month: 'Março 2026', amount: 10500, dueDate: '2026-03-10', status: 'Pendente' }
    ],
    schedule: [
      {
        day: 'Segunda-feira',
        classes: [
          { time: '07h30 - 09h00', subject: 'Português & Ditado', teacher: 'Profª Teresa', room: 'Sala 06' },
          { time: '09h15 - 10h45', subject: 'Matemática e Cálculo Mental', teacher: 'Profª Teresa', room: 'Sala 06' },
          { time: '11h00 - 12h15', subject: 'Natação para Crianças', teacher: 'Treinador Paulino', room: 'Piscina' },
          { time: '12h30 - 14h00', subject: 'Almoço & Descanso no Refeitório', teacher: 'Equipa Cantina', room: 'Refeitório' },
          { time: '14h15 - 16h30', subject: 'Apoio ao Estudo & Robótica LEGO', teacher: 'Prof. Rui', room: 'Lab. Júnior' }
        ]
      }
    ],
    notices: [
      {
        id: 'not-pri-1',
        date: '2026-02-18',
        title: 'Semana da Leitura e Contos Tradicionais de Moçambique',
        message: 'Convidamos os alunos a trazerem o seu livro favorito para a sessão de partilha na biblioteca.',
        sender: 'Coordenação do Ensino Primário',
        priority: 'Normal'
      }
    ]
  }
};

export const FAQS = [
  {
    q: 'Onde ficam localizadas as instalações do Colégio O Paraíso?',
    a: 'Possuímos dois polos de referência: o Campus Principal (Matola-D, Rua Impasse nº 12.208), que acolhe desde o Berçário até ao Ensino Secundário Geral (12ª Classe) com piscina semi-olímpica e complexo desportivo; e o Campus Maputo (Av. Filipe Samuel Magaia, nº 681, Bairro Central), especializado no Centro Infantil e Pré-Escolar.'
  },
  {
    q: 'Qual é a metodologia pedagógica adotada pelo Colégio?',
    a: 'Seguimos rigorosamente as diretrizes curriculares do Ministério da Educação e Desenvolvimento Humano de Moçambique (MINEDH), complementadas por padrões internacionais: iniciação intensiva ao Inglês desde os 3 anos, natação curricular obrigatória, laboratórios experimentais de ciências e robótica STEM, e forte acompanhamento de valores morais e cívicos.'
  },
  {
    q: 'Como funciona o processo de pré-inscrição e matrícula online?',
    a: 'O processo é 100% digital através deste portal. Basta aceder à secção "Matrículas & Admissões", preencher o formulário com os dados do educando e encarregado, submeter os documentos e descarregar o Comprovativo de Candidatura Oficial com o número de processo. A secretaria valida a vaga em 24h a 48h úteis.'
  },
  {
    q: 'O Colégio oferece transporte escolar seguro e refeições?',
    a: 'Sim. Dispomos de frota própria de miniautocarros monitorizados por GPS e acompanhantes para as rotas Matola, Machava, Maputo Central e Zimpeto. O nosso refeitório dispõe de ementas nutritivas elaboradas por especialistas, servindo pequeno-almoço, almoço completo quente e lanche.'
  },
  {
    q: 'Como posso pagar as propinas e serviços escolares?',
    a: 'Aceitamos pagamentos via M-Pesa, E-Mola, depósitos bancários (BCI, Millennium BIM, Standard Bank, Moza Banco) e pagamento direto com cartão na secretaria ou através do nosso Portal do Encarregado com emissão de recibo digital imediato.'
  },
  {
    q: 'Quais são as atividades extracurriculares disponíveis?',
    a: 'Oferecemos Natação Desportiva, Karaté Shotokan, Ballet Clássico, Robótica e Programação, Clube de Xadrez, Música (Piano, Guitarra e Canto) e Teatro Escolar.'
  }
];
