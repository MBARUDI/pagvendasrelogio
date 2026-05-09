export const connectivityCards = [
  { icon: "chat", title: "WhatsApp", description: "Leia mensagens completas e mantenha suas conversas em dia com alertas instantâneos." },
  { icon: "photo_camera", title: "Instagram", description: "Fique por dentro das interações sociais, curtidas e DMs sem interrupções." },
  { icon: "call", title: "Chamadas", description: "Visualize quem está ligando e rejeite chamadas indesejadas com um simples toque." }
];

export function renderConnectivityCards() {
  return connectivityCards.map(card => `
    <article class="motion-stagger-item-conn bg-surface-container-low/60 backdrop-blur-xl border border-white/5 rounded-xl p-stack-md hover:border-primary-container/30 transition-colors group opacity-0 transform translate-y-8">
      <div class="w-12 h-12 rounded-full bg-surface-container flex items-center justify-center mb-stack-sm group-hover:bg-primary-container/10 transition-colors">
        <span aria-hidden="true" class="material-symbols-outlined text-on-surface group-hover:text-primary-container transition-colors">${card.icon}</span>
      </div>
      <h3 class="font-headline-md text-headline-md text-on-surface mb-unit">${card.title}</h3>
      <p class="font-body-md text-body-md text-on-surface-variant">${card.description}</p>
    </article>
  `).join('');
}
