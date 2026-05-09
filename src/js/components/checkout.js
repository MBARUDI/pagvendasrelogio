export function renderCheckoutModal() {
  return `
    <div id="checkout-modal" class="fixed inset-0 z-[100] hidden flex items-center justify-center p-4 sm:p-6">
      <!-- Backdrop -->
      <div id="modal-backdrop" class="absolute inset-0 bg-black/80 backdrop-blur-md opacity-0 transition-opacity duration-500"></div>
      
      <!-- Modal Content -->
      <div id="modal-content" class="relative w-full max-w-lg bg-[#0D0E12] border border-white/10 rounded-2xl p-8 shadow-2xl transform scale-95 opacity-0 transition-all duration-500 overflow-hidden">
        <!-- Decoration -->
        <div class="absolute -top-24 -right-24 w-48 h-48 bg-primary-container/10 blur-[80px] rounded-full"></div>
        
        <!-- Header -->
        <div class="flex justify-between items-center mb-8 relative z-10">
          <div>
            <h2 class="font-headline-md text-headline-md text-white mb-1">Finalizar Compra</h2>
            <p class="font-body-md text-body-md text-white/60">Pagamento seguro via PIX</p>
          </div>
          <button id="close-checkout" class="p-2 hover:bg-white/5 rounded-full transition-colors">
            <span class="material-symbols-outlined text-white">close</span>
          </button>
        </div>
        
        <!-- PIX Flow -->
        <div class="flex flex-col items-center gap-6 relative z-10">
          <!-- QR Code Container -->
          <div class="bg-white p-4 rounded-xl shadow-[0_0_30px_rgba(0,240,255,0.2)]">
            <img src="https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=00020126360014BR.GOV.BCB.PIX0114+55119999999995204000053039865405187.005802BR5920AERO_PRO_SMARTWATCH6009SAO_PAULO62070503***6304ABCD" 
                 alt="QR Code PIX" 
                 class="w-48 h-48">
          </div>
          
          <div class="text-center">
            <p class="font-body-md text-white/80 mb-2">Escaneie o código acima ou copie a chave abaixo</p>
            <div class="bg-white/5 border border-white/10 rounded-lg p-3 flex items-center justify-between gap-4 group cursor-pointer hover:border-primary-container/50 transition-colors" id="copy-pix-key">
              <code class="text-primary-container text-xs truncate">00020126360014BR.GOV.BCB.PIX0114+5511999999999...</code>
              <span class="material-symbols-outlined text-white/40 group-hover:text-primary-container transition-colors">content_copy</span>
            </div>
            <p id="copy-status" class="text-[10px] text-primary-container mt-2 opacity-0 transition-opacity uppercase tracking-widest font-bold">Chave copiada!</p>
          </div>
          
          <div class="w-full bg-surface-container-high/50 rounded-xl p-4 border border-white/5">
            <div class="flex justify-between items-center mb-2">
              <span class="text-white/60 text-sm">Valor total:</span>
              <span class="text-white font-bold text-lg">R$ 187,00</span>
            </div>
            <div class="flex items-center gap-2 text-primary-container/80 text-[10px] uppercase tracking-tighter">
              <span class="material-symbols-outlined text-[14px]">timer</span>
              Expira em: <span id="pix-timer">15:00</span>
            </div>
          </div>
          
          <button class="w-full bg-primary-container text-black font-bold py-4 rounded-xl hover:bg-primary-fixed-dim transition-all shadow-[0_0_20px_rgba(0,240,255,0.2)]" id="confirm-payment-sim">
            Já realizei o pagamento
          </button>
        </div>
      </div>
    </div>
  `;
}
