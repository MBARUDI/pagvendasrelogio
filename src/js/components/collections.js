export const collectionCards = [
  {
    title: "Classic Gold Edition",
    description: "O ápice da sofisticação. Acabamento em ouro para quem não abre mão do luxo no dia a dia.",
    image: "/images/classic_gold.png"
  },
  {
    title: "Coleção Skeleton",
    description: "Engenharia à mostra. Um tributo à precisão mecânica e ao design atemporal.",
    image: "/images/skeleton_edition.png"
  },
  {
    title: "Midnight Stealth",
    description: "Discrição e poder. Acabamento preto fosco com interface luminescente para missões noturnas.",
    image: "/images/midnight_edition.png"
  },
  {
    title: "Titanium Silver",
    description: "Ultra resistente. Construído em titânio de grau aeroespacial para performance extrema.",
    image: "/images/titanium_silver.png"
  },
  {
    title: "Luxury Classic",
    description: "Elegância atemporal. Design minimalista com pulseira em malha de ouro rose, perfeito para ocasiões formais.",
    image: "/images/luxury_classic.png"
  },
  {
    title: "Rose Gold Smart",
    description: "Estilo e inteligência. O equilíbrio perfeito entre a moda feminina e as funcionalidades de saúde mais avançadas.",
    image: "/images/rose_gold_smart.png"
  },
  {
    title: "Digital Cosmos",
    description: "Prontidão tática. Display digital de alto contraste e resistência militar para o seu treino mais pesado.",
    image: "/images/digital_cosmos.png"
  }
];

export function renderCollectionCards() {
  return collectionCards.map(card => `
    <article class="motion-stagger-item group relative overflow-hidden bg-surface-container-low rounded-xl border border-white/5 hover:border-primary-container/30 transition-all duration-500">
      <figure class="aspect-[4/5] w-full overflow-hidden m-0">
        <img alt="${card.title}" loading="lazy" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" src="${card.image}"/>
      </figure>
      <div class="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent flex flex-col justify-end p-stack-md">
        <h3 class="font-headline-md text-headline-md text-on-surface">${card.title}</h3>
        <p class="font-body-md text-body-md text-on-surface-variant mt-2 mb-stack-sm">${card.description}</p>
        <button aria-label="Ver Detalhes sobre ${card.title}" class="flex items-center gap-2 text-primary-container font-label-caps text-label-caps uppercase tracking-widest group/btn">
            Ver Detalhes
            <span aria-hidden="true" class="material-symbols-outlined text-[18px] group-hover/btn:translate-x-1 transition-transform">arrow_forward</span>
        </button>
      </div>
    </article>
  `).join('');
}
