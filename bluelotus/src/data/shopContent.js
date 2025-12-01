import lotusBlue from '../assets/lotus-blue.svg';
import lotusViolet from '../assets/lotus-violet.svg';
import lotusAmber from '../assets/lotus-amber.svg';

export const heroContent = {
  accent: 'Limitovaná sklizeň 2024',
  title: 'Modrý lotus',
  strapline: 'Botanická kolekce inspirovaná staroegyptskými rituály.',
  description:
    'Ručně tříděné květy v malých dávkách. Čistý původ, plná barva a vůně, baleno v ČR pro sběratelské a dekorativní účely.',
  primaryCta: 'Prohlédnout nabídku',
  secondaryCta: 'Zeptejte se na dostupnost',
  helper: 'Botanický materiál, nikoli produkt určený ke konzumaci.',
  stats: [
    { label: 'Sklizeň', value: '2024' },
    { label: 'Ručně tříděno', value: '3×' },
    { label: 'Odesíláme', value: '24–48 h' }
  ]
};

export const spotlightCards = [
  {
    title: 'Mystický původ',
    copy: 'Lotus obdivovaný faraony. Každá šarže provoní prostor i rituály.',
    tone: 'blue'
  },
  {
    title: 'Kontrolovaná kvalita',
    copy: 'Tři kroky ručního třídění, žádné příměsi ani barviva. Jen sušený květ.',
    tone: 'violet'
  },
  {
    title: 'Transparentní původ',
    copy: 'Sledovatelná dávka, baleno v ČR a připraveno k bezpečné archivaci.',
    tone: 'amber'
  }
];

export const assurancePoints = [
  {
    title: 'Čistý botanický materiál',
    description: 'Složení na etiketě, bez aromat a barviv. Vhodné pro dekorace a sbírky.',
    icon: 'shield',
    tone: 'amber'
  },
  {
    title: 'Ručně tříděno',
    description: 'Každý květ prochází trojitou kontrolou barvy, tvaru a vůně.',
    icon: 'sparkles',
    tone: 'blue'
  },
  {
    title: 'Rychlá expedice',
    description: 'Bezpečné balení, odeslání do 24–48 hodin po potvrzení objednávky.',
    icon: 'package',
    tone: 'violet'
  }
];

export const productList = [
  {
    id: 'classic',
    name: 'Modrý lotus Classic',
    tone: 'blue',
    description:
      'Ručně tříděné květy s výraznou modrofialovou barvou. Vyvážený tvar i aroma pro dekorativní využití.',
    badges: ['Vhodné pro aromaterapii', 'Stálá barva'],
    image: lotusBlue,
    imageAlt: 'Detail modrého lotosu Classic',
    variants: [
      { id: '5g', label: '5 g', price: 149 },
      { id: '25g', label: '25 g', price: 399 },
      { id: '50g', label: '50 g', price: 699 },
      { id: '100g', label: '100 g', price: 1199 }
    ]
  },
  {
    id: 'premium',
    name: 'Modrý lotus Premium',
    tone: 'violet',
    description:
      'Nejvyšší třída s plnou vůní a tvarem. Pečlivě vybrané květy pro reprezentativní expozice a rituální použití.',
    badges: ['Limitovaná dávka', 'Ruční výběr'],
    image: lotusViolet,
    imageAlt: 'Detail modrého lotosu Premium',
    variants: [
      { id: '5g', label: '5 g', price: 199 },
      { id: '25g', label: '25 g', price: 499 },
      { id: '50g', label: '50 g', price: 899 },
      { id: '100g', label: '100 g', price: 1599 }
    ]
  },
  {
    id: 'collectors',
    name: "Collector's Edition",
    tone: 'amber',
    description:
      'Exkluzivní kusy pro náročné sběratele. Garantovaná čistota, certifikace dávky a podpis kurátora kolekce.',
    badges: ['Garance původu', 'Číslovaná série'],
    image: lotusAmber,
    imageAlt: 'Collector’s Edition balení modrého lotosu',
    variants: [
      { id: '5g', label: '5 g', price: 249 },
      { id: '25g', label: '25 g', price: 599 },
      { id: '50g', label: '50 g', price: 1099 },
      { id: '100g', label: '100 g', price: 1999 }
    ]
  }
];

export const faqItems = [
  {
    question: 'Je modrý lotus legální?',
    answer:
      'Většinou je veden jako botanický sběratelský materiál. Doporučujeme ověřit aktuální legislativu ve vaší zemi a používat jej pouze dekorativně.'
  },
  {
    question: 'Jak lotus skladovat?',
    answer:
      'Ideálně v suchu, temnu a uzavřené nádobě. Skleněná dóza nebo plechová krabička mimo přímé světlo udrží barvu i aroma nejdéle.'
  },
  {
    question: 'Je produkt určen ke konzumaci?',
    answer:
      'Ne. Nabízíme jej výhradně jako sběratelský, dekorativní a aromatický botanický materiál. Není určen k požití ani inhalaci.'
  },
  {
    question: 'Jak dlouho vydrží?',
    answer:
      'Při správném skladování v suchu a temnu si lotus udrží vzhled i vůni po mnoho měsíců až let. Vyhněte se vlhkosti a častému větrání obalu.'
  }
];

export const contactDetails = {
  email: 'info@bluelotus.cz',
  phone: '+420 XXX XXX XXX',
  reasons: [
    'Ověření dostupnosti větších dávek',
    'Speciální balení pro studia a firmy',
    'Informace k původu a testům šarží'
  ]
};
