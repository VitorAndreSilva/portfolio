export const socials = [
  { name: 'GitHub', label: 'gh', url: 'https://github.com/VitorAndreSilva' },
  {
    name: 'LinkedIn',
    label: 'in',
    url: 'https://www.linkedin.com/in/vitor-andr%C3%A9-da-silva-9360a32b9/',
  },
  { name: 'Instagram', label: 'ig', url: 'https://www.instagram.com/iamvitorandredasilva/' },
  { name: 'WhatsApp', label: 'wa', url: 'https://wa.me/5547991578502' },
  { name: 'E-mail', label: 'email', url: 'mailto:davitorandre@gmail.com' },
]

export const projectGroups = [
  {
    id: 'pessoais',
    title: 'Projetos pessoais',
    subtitle: 'Da ideia à prática, por conta própria.',
    projects: [
      {
        name: 'Downloader',
        image: 'pessoal/downloader_example.png',
        url: 'https://downloader-project-96e6.vercel.app/',
        category: 'Aplicação web',
        description:
          'Um projeto pessoal para explorar o desenvolvimento de uma ferramenta de downloads na web.',
      },
      {
        name: 'Lamin Instalações',
        image: 'pessoal/lamin_example.png',
        url: 'https://lamin-instalacoes-dev.vercel.app/',
        category: 'Site institucional',
        description:
          'Um serviço digital para apresentar a Lamin Instalações e conectar seus serviços a novos clientes.',
      },
      {
        name: 'FootballHub',
        image: 'pessoal/footbalhub_example.png',
        url: 'https://footballhub-front-cq2rhamiu-vitorandresilvas-projects.vercel.app/#/',
        category: 'Aplicação web',
        description: 'Uma aplicação que une aprendizados sobre interfaces a machine learning visando a previsão de resultados de jogos de futebol'
      }
    ],
  },
  {
    id: 'em-grupo',
    title: 'Projetos em grupo',
    subtitle: 'Ideias compartilhadas. Construção em equipe.',
    projects: [
      {
        name: 'Aqua',
        image: 'grupo/aqua_example.png',
        url: 'https://aqua.michalski.app/',
        category: 'Plataforma web',
        description:
          'Plataforma de gestão de monitoramento pluviomátrico em Joinville e região, prevendo e analisando em tempo real a ocorrência de eventos climáticos extremos.',
      },
      {
        name: 'Portal do Corpo Humano',
        image: 'grupo/pch_example.png',
        url: 'https://front-end-body-human-portal.vercel.app/',
        category: 'Educação',
        description:
          'Um portal dedicado ao estudo do corpo humano, unindo desenvolvimento web e conteúdo educativo em um projeto colaborativo.',
      },
      {
        name: 'Inceptum',
        image: 'grupo/inceptum_example.png',
        url: 'https://4000.michalski.app/',
        category: 'Aplicação web',
        description:
          'Um projeto de gestão de equipes e eventos, reunindo diferentes ideias e aprendizados em uma experiência para a web.',
      },
    ],
  },
]

export const education = {
  degree: 'Técnico em Informática para Internet',
  institution: 'Instituto Federal Catarinense (IFC)',
  campus: 'Campus Araquari',
}

export const services = [
  {
    title: 'Sites e landing pages',
    icon: 'window',
    description: 'Páginas para apresentar sua marca, seus serviços e suas ideias na internet.',
  },
  {
    title: 'Sistemas web',
    icon: 'code',
    description: 'Aplicações para organizar processos e atender às necessidades do seu negócio.',
  },
  {
    title: 'Backend e APIs',
    icon: 'server',
    description: 'Estrutura, regras de negócio e APIs para conectar os dados à sua aplicação.',
  },
  {
    title: 'Automações e integrações',
    icon: 'connect',
    description: 'Conexões entre ferramentas e automação de tarefas para simplificar a rotina.',
  },
]
