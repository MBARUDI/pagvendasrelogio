export const reminders = [
  { icon: "water_drop", title: "Hidratação", subtitle: "A CADA 2 HORAS", iconColor: "text-primary-fixed", bgClass: "bg-primary-fixed/10" },
  { icon: "medication", title: "Medicação", subtitle: "ALERTAS DIÁRIOS", iconColor: "text-error", bgClass: "bg-error-container/20" }
];

export function renderReminders() {
  return reminders.map(reminder => `
    <article class="flex-1 bg-surface border border-white/5 rounded-lg p-4 flex items-center gap-4">
      <div class="w-10 h-10 rounded-full ${reminder.bgClass} flex items-center justify-center">
        <span aria-hidden="true" class="material-symbols-outlined ${reminder.iconColor}">${reminder.icon}</span>
      </div>
      <div>
        <h4 class="font-headline-md text-headline-md text-on-surface text-[20px]">${reminder.title}</h4>
        <div class="font-label-caps text-label-caps text-on-surface-variant mt-1">${reminder.subtitle}</div>
      </div>
    </article>
  `).join('');
}
