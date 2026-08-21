// Cole o link do checkout da Kiwify entre as aspas abaixo.
const CHECKOUT_KIWIFY = "https://pay.kiwify.com.br/6CXSgc7";
document.querySelectorAll('[data-checkout]').forEach(btn=>btn.addEventListener('click',e=>{if(!CHECKOUT_KIWIFY){e.preventDefault();alert('Página pronta! Agora falta inserir o link do checkout da Kiwify no arquivo script.js.');}else btn.href=CHECKOUT_KIWIFY;}));
