import type { Metadata } from "next";

export const defaultMetadata: Metadata = {
  title: "OR-Edu Library",
  description:
    "Domine Pesquisa Operacional com modelos Pyomo prontos, documentação detalhada e planos premium para universidades.",
  keywords: [
    "operations research",
    "pesquisa operacional",
    "pyomo",
    "otimização",
    "biblioteca open source"
  ],
  openGraph: {
    title: "OR-Edu Library",
    description:
      "Modelos clássicos de Pesquisa Operacional, notebooks interativos e trilhas premium para instituições de ensino.",
    url: "https://or-edu-library.example",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    creator: "@oredu",
    title: "OR-Edu Library",
    description:
      "Modelos pronta para OR com Pyomo, documentação e suporte educacional.",
    site: "@oredu"
  },
  metadataBase: new URL("https://or-edu-library.example")
};

export const marketingCanonical = "https://or-edu-library.example";
