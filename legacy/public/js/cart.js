(() => {
  const KEY = 'inj-calcium-booster-cart';
  const read = () => { try { return JSON.parse(localStorage.getItem(KEY) || '[]'); } catch { return []; } };
  const save = (items) => { localStorage.setItem(KEY, JSON.stringify(items)); render(); };
  const price = 499;
  let items = read();
  const money = n => '₹' + Number(n).toLocaleString('en-IN');
  function mount(){
    if(document.getElementById('inj-cart-backdrop')) return;
    document.body.insertAdjacentHTML('beforeend', `
      <div class="cart-backdrop" id="inj-cart-backdrop"></div>
      <aside class="cart-drawer" id="inj-cart-drawer" aria-label="Shopping cart" aria-hidden="true">
        <div class="cart-drawer-header"><h2 class="cart-drawer-title">Your Cart</h2><button class="cart-close-btn" id="inj-cart-close" aria-label="Close cart">×</button></div>
        <div class="cart-drawer-body" id="inj-cart-items"></div>
        <div class="cart-drawer-footer"><div class="cart-total-line"><strong>Subtotal</strong><strong id="inj-cart-total">₹0</strong></div><button class="btn btn-primary" id="inj-checkout" style="width:100%">Prepare Order Summary</button><p class="notice" id="inj-cart-message">Payment gateway is not connected. No payment will be collected.</p></div>
      </aside>`);
    document.getElementById('inj-cart-close').onclick=close;
    document.getElementById('inj-cart-backdrop').onclick=close;
    document.getElementById('inj-checkout').onclick=checkout;
    document.getElementById('buy-now')?.addEventListener('click',()=>{addProduct(1);open();});
    render();
  }
  function render(){
    const count=items.reduce((n,x)=>n+x.qty,0);
    const badge=document.getElementById('header-cart-count'); if(badge) badge.textContent=count;
    const box=document.getElementById('inj-cart-items'); if(!box) return;
    if(!items.length){box.innerHTML='<p>Your cart is empty. Add INJ Calcium Booster to get started.</p>';}
    else box.innerHTML=items.map((x,i)=>`<div class="cart-item-row"><img src="/assets/inj-product.webp" alt=""><div class="cart-item-info"><strong>INJ Calcium Booster</strong><p>250 gm · ${money(price)}</p><div class="cart-qty"><button data-dec="${i}">−</button><span>${x.qty}</span><button data-inc="${i}">+</button><button data-remove="${i}" class="cart-remove">Remove</button></div></div></div>`).join('');
    const total=items.reduce((n,x)=>n+x.qty*price,0); const t=document.getElementById('inj-cart-total');if(t)t.textContent=money(total);
    box.querySelectorAll('[data-inc]').forEach(b=>b.onclick=()=>{items[+b.dataset.inc].qty++;save(items)});
    box.querySelectorAll('[data-dec]').forEach(b=>b.onclick=()=>{const i=+b.dataset.dec;items[i].qty--;if(items[i].qty<=0)items.splice(i,1);save(items)});
    box.querySelectorAll('[data-remove]').forEach(b=>b.onclick=()=>{items.splice(+b.dataset.remove,1);save(items)});
  }
  function addProduct(qty=1){const found=items.find(x=>x.id==='inj-calcium-booster-250g');if(found)found.qty+=qty;else items.push({id:'inj-calcium-booster-250g',qty});save(items);}
  function open(){mount();document.getElementById('inj-cart-backdrop').classList.add('is-open');document.getElementById('inj-cart-drawer').classList.add('is-open');document.getElementById('inj-cart-drawer').setAttribute('aria-hidden','false');}
  function close(){document.getElementById('inj-cart-backdrop')?.classList.remove('is-open');document.getElementById('inj-cart-drawer')?.classList.remove('is-open');document.getElementById('inj-cart-drawer')?.setAttribute('aria-hidden','true');}
  async function checkout(){const msg=document.getElementById('inj-cart-message');if(!items.length){msg.textContent='Your cart is empty.';return;}try{const r=await fetch('/api/checkout/prepare',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({items})});const data=await r.json();msg.textContent=data.message||'Order summary prepared.';}catch(e){msg.textContent='Could not reach the local order service. Please ensure the local server is running.';}}
  window.INJ_CART={addProduct,open,close};
  document.addEventListener('DOMContentLoaded',mount);
})();
