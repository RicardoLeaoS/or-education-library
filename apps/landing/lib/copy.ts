export type PersonaKey = "student" | "professor" | "developer";

export interface HeroCopy {
  eyebrow: string;
  heading: string;
  subheading: string;
  primaryCta: string;
  secondaryCta: string;
  tertiaryCta: string;
}

export interface AudienceItem {
  persona: PersonaKey;
  title: string;
  description: string;
  icon: string;
}

export interface ProblemCluster {
  title: string;
  items: string[];
  icon: string;
}

export interface ResourceItem {
  title: string;
  description: string;
  icon: string;
}

export interface ProblemLibrariesSection {
  headline: string;
  description: string;
  clusters: ProblemCluster[];
  cta: { label: string; href: string };
}

export interface ResourceSection {
  headline: string;
  description: string;
  items: ResourceItem[];
}

export interface HowItWorksSection {
  headline: string;
  steps: string[];
  installCommand: string;
  exampleCaption: string;
}

export interface PremiumPlan {
  slug: string;
  title: string;
  price: string;
  description: string[];
  ctaLabel: string;
  ctaHref: string;
  supportLevel: "community" | "email" | "dedicated";
}

export interface PremiumSection {
  headline: string;
  subheading: string;
  freePlan: string[];
  plans: PremiumPlan[];
}

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
  avatar?: string;
  logo?: string;
}

export interface TestimonialsSection {
  headline: string;
  testimonials: Testimonial[];
}

export interface FaqEntry {
  question: string;
  answer: string;
  anchor: string;
}

export interface FaqSection {
  headline: string;
  entries: FaqEntry[];
}

export interface LeadFormCopy {
  headline: string;
  description: string;
  consentLabel: string;
  successMessage: string;
  errorMessage: string;
}

export interface FooterCopy {
  headline: string;
  docLabel: string;
  githubLabel: string;
  contactLabel: string;
  links: Array<{ label: string; href: string }>;
  legal: string;
}

export interface CopyShape {
  hero: HeroCopy;
  audiences: AudienceItem[];
  problems: ProblemLibrariesSection;
  resources: ResourceSection;
  howItWorks: HowItWorksSection;
  premium?: PremiumSection;
  testimonials?: TestimonialsSection;
  faq?: FaqSection;
  leadForm?: LeadFormCopy;
  footer: FooterCopy;
}

export const copy: CopyShape = {
  hero: {
    eyebrow: "OR-Edu Library",
    heading: "Domine Operations Research com Modelos Prontos",
    subheading:
      "Biblioteca Python com implementações clássicas usando Pyomo. Referência confiável para estudantes, professores e equipes que precisam entregar resultados rápidos.",
    primaryCta: "Ver Documentação",
    secondaryCta: "⭐ Ver no GitHub",
    tertiaryCta: "pip install oredu-library"
  },
  audiences: [
    {
      persona: "student",
      title: "🎓 Estudantes & Pesquisadores",
      description: "Aprenda OR na prática com código real, explicações passo a passo e exercícios guiados.",
      icon: "GraduationCap"
    },
    {
      persona: "professor",
      title: "👨‍🏫 Professores & Universidades",
      description: "Use em aula exemplos prontos, slides e atividades avaliativas inspiradas em casos reais.",
      icon: "Presentation"
    },
    {
      persona: "developer",
      title: "💻 Desenvolvedores & Analistas",
      description: "Implemente modelos complexos rapidamente com base sólida e padrões produtivos.",
      icon: "Laptop"
    }
  ],
  problems: {
    headline: "15+ Problemas Clássicos de OR",
    description:
      "Coleção crescente de modelos com dados de exemplo, visualizações e guias para adaptação em projetos acadêmicos ou corporativos.",
    clusters: [
      {
        title: "📊 Otimização Linear",
        icon: "LineChart",
        items: [
          "Problema de Transporte",
          "Problema de Designação",
          "Problema da Mochila",
          "Diet Problem"
        ]
      },
      {
        title: "🛣️ Problemas de Rede",
        icon: "Share2",
        items: ["Caixeiro Viajante (TSP)", "Shortest Path", "Maximum Flow", "Minimum Spanning Tree"]
      },
      {
        title: "🔢 Programação Inteira/Mista",
        icon: "Binary",
        items: ["Set Cover Problem", "Facility Location", "Lot Sizing", "Workforce Scheduling"]
      }
    ],
    cta: { label: "Ver Lista Completa", href: "https://github.com/oredu/oredu-library" }
  },
  resources: {
    headline: "Tudo que você precisa para aprender",
    description: "Documentação acessível, notebooks interativos e datasets reais para experimentar sem fricção.",
    items: [
      {
        title: "📚 Documentação Completa",
        description: "Explicações detalhadas sobre teoria, implementação e customização de cada modelo.",
        icon: "BookOpen"
      },
      {
        title: "🎯 Jupyter Notebooks",
        description: "Tutoriais interativos prontos para rodar em sala de aula ou laboratório.",
        icon: "NotebookPen"
      },
      {
        title: "🧪 Datasets Reais",
        description: "Coleções de dados para validar e comparar diferentes estratégias de otimização.",
        icon: "Beaker"
      },
      {
        title: "🔍 Código Aberto",
        description: "Transparência total com contribuições revisadas pela comunidade.",
        icon: "Github"
      }
    ]
  },
  howItWorks: {
    headline: "Instale e use em minutos",
    steps: [
      "Instale a biblioteca via pip ou adicione ao seu requirements.txt.",
      "Importe o modelo desejado e configure parâmetros de oferta, demanda ou restrições.",
      "Resolva o problema com solver favorito e exporte resultados com funções utilitárias."
    ],
    installCommand: "pip install oredu-library",
    exampleCaption: "Crie e resolva um modelo de transporte em 3 linhas."
  },
  premium: {
    headline: "Planos para Instituições de Ensino",
    subheading: "Escolha o pacote ideal para implementar OR em disciplinas, labs ou programas de extensão.",
    freePlan: [
      "Acesso completo à biblioteca open source",
      "Documentação pública e comunidade GitHub",
      "Atualizações contínuas com novos modelos"
    ],
    plans: [
      {
        slug: "course-edition",
        title: "Course Edition",
        price: "US$99 / semestre",
        description: [
          "Material didático com slides editáveis",
          "Casos de estudo estendidos",
          "Conjunto de exercícios com solução",
          "Suporte dedicado por e-mail em 24h"
        ],
        ctaLabel: "Falar com Vendas",
        ctaHref: "#lead-form",
        supportLevel: "email"
      },
      {
        slug: "custom-workshop",
        title: "Workshops Personalizados",
        price: "Sob consulta",
        description: [
          "Sessões ao vivo com especialistas",
          "Mentoria para projetos de alunos",
          "Integração com datasets proprietários"
        ],
        ctaLabel: "Solicitar Demonstração",
        ctaHref: "#lead-form",
        supportLevel: "dedicated"
      }
    ]
  },
  testimonials: {
    headline: "O que a comunidade diz",
    testimonials: [
      {
        quote:
          "Finalmente uma biblioteca OR que entende as necessidades educacionais. Meus alunos focam na teoria sem se perder na implementação.",
        author: "Prof. Carlos Silva",
        role: "Universidade de São Paulo"
      },
      {
        quote:
          "Como desenvolvedora, economizo horas usando os modelos da OR-Edu como base para soluções customizadas.",
        author: "Ana Costa",
        role: "Data Scientist"
      }
    ]
  },
  faq: {
    headline: "Perguntas Frequentes",
    entries: [
      {
        question: "É realmente gratuito?",
        answer: "Sim. A biblioteca core é open-source sob licença MIT e permanece gratuita para uso individual.",
        anchor: "faq-gratuito"
      },
      {
        question: "Preciso saber Pyomo?",
        answer: "Não. Os guias cobrem o básico e cada modelo inclui comentários para iniciantes.",
        anchor: "faq-pyomo"
      },
      {
        question: "Posso usar comercialmente?",
        answer: "Pode, seguindo os termos da licença MIT. Para suporte dedicado, veja os planos premium.",
        anchor: "faq-licenca"
      },
      {
        question: "Como contribuir?",
        answer: "Envie um pull request ou abra uma issue no GitHub. Disponibilizamos guia de contribuição e board de roadmap.",
        anchor: "faq-contribuir"
      }
    ]
  },
  leadForm: {
    headline: "Pronto para levar OR ao próximo nível?",
    description: "Preencha seus dados para receber demonstração, materiais de aula e condições especiais para instituições.",
    consentLabel: "Autorizo contato por e-mail com materiais e propostas da OR-Edu Library.",
    successMessage: "Obrigado! Entraremos em contato em até 2 dias úteis.",
    errorMessage: "Algo deu errado. Revise os campos ou tente novamente mais tarde."
  },
  footer: {
    headline: "Comece a usar hoje mesmo",
    docLabel: "📖 Ler Documentação",
    githubLabel: "🐙 Ver no GitHub",
    contactLabel: "📧 Contato para Universidades",
    links: [
      { label: "Blog", href: "https://oredu.dev/blog" },
      { label: "Documentação", href: "https://oredu.dev/docs" },
      { label: "GitHub", href: "https://github.com/oredu/oredu-library" },
      { label: "Twitter", href: "https://twitter.com/oredu" },
      { label: "LinkedIn", href: "https://www.linkedin.com/company/oredu" }
    ],
    legal: "© 2024 OR-Edu Library. Open source MIT License."
  }
};
