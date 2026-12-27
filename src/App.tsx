import { useMemo, useState } from 'react'
import { ShoppingBag, Menu, X, Plus, Minus, ArrowRight, Leaf, Flame, Star, Instagram, Play, Check, Globe2, ChefHat, Gift, Clock3, Sparkles } from 'lucide-react'

type Product = { id:number; name:string; ar:string; desc:string; price:number; size:string; category:string; color:string; tag?:string; image:string }
type CartItem = { product:Product; qty:number }
const products:Product[] = [
  {id:1,name:'Smoky Harissa',ar:'هريسة مدخّنة',desc:'A warm North African kick with a deep smoky finish.',price:8.5,size:'250 ml',category:'Spicy',color:'#b64d2e',tag:'Bestseller',image:'🌶️'},
  {id:2,name:'Garlic Toum',ar:'ثوم',desc:'Fluffy, creamy Lebanese garlic sauce made for dipping.',price:7,size:'250 ml',category:'Classic',color:'#e8dfc8',tag:'Local favorite',image:'🧄'},
  {id:3,name:'Green Zaatar Pesto',ar:'بيستو الزعتر الأخضر',desc:'A fresh twist of wild zaatar, herbs, and olive oil.',price:9,size:'200 ml',category:'Herbal',color:'#78865b',image:'🌿'},
  {id:4,name:'Sweet Chili Glaze',ar:'صلصة الفلفل الحلو',desc:'Sweet, tangy, and gently spicy. Your new table favorite.',price:8,size:'250 ml',category:'Sweet & spicy',color:'#d58b46',image:'🍯'},
  {id:5,name:'Truffle Mayo',ar:'مايونيز الترافل',desc:'Silky mayo with an earthy truffle aroma.',price:10.5,size:'200 ml',category:'Signature',color:'#b9a77d',tag:'Chef’s pick',image:'🍄'},
  {id:6,name:'Lemon Herb Marinade',ar:'تتبيلة الليمون والأعشاب',desc:'Bright citrus and garden herbs for effortless flavor.',price:7.5,size:'300 ml',category:'Marinade',color:'#a5a45c',image:'🍋'}
]
const categories = ['All','Classic','Spicy','Herbal','Sweet & spicy','Signature','Marinade']
const money = (n:number) => `$${n.toFixed(2)}`

export default function App() {
  const [lang,setLang] = useState<'en'|'ar'>('en')
  const [cart,setCart] = useState<CartItem[]>([])
  const [cartOpen,setCartOpen] = useState(false)
  const [mobileOpen,setMobileOpen] = useState(false)
  const [category,setCategory] = useState('All')
  const [quiz,setQuiz] = useState('')
  const [quizResult,setQuizResult] = useState<Product|null>(null)
  const [notice,setNotice] = useState('')
  const isAr = lang === 'ar'
  const filtered = useMemo(()=>category==='All'?products:products.filter(p=>p.category===category),[category])
  const count = cart.reduce((s,i)=>s+i.qty,0)
  const subtotal = cart.reduce((s,i)=>s+i.product.price*i.qty,0)
  const add = (product:Product) => { setCart(old=>{const found=old.find(i=>i.product.id===product.id); return found?old.map(i=>i.product.id===product.id?{...i,qty:i.qty+1}:i):[...old,{product,qty:1}]}); setNotice(`${product.name} added to your bag`); window.setTimeout(()=>setNotice(''),2200) }
  const changeQty = (id:number,delta:number) => setCart(old=>old.map(i=>i.product.id===id?{...i,qty:i.qty+delta}:i).filter(i=>i.qty>0))
  const checkout = () => {
    if(!cart.length) return
    const lines = cart.map(i=>`${i.qty} x ${i.product.name} (${money(i.product.price*i.qty)})`).join('\n')
    const message = `Hello Chef's Secret! I'd like to order:\n${lines}\nSubtotal: ${money(subtotal)}\nPlease confirm availability and delivery.`
    window.open(`https://wa.me/?text=${encodeURIComponent(message)}`,'_blank')
  }
  const nav = [{label:isAr?'قصتنا':'Our Story',href:'#story'},{label:isAr?'المتجر':'Shop',href:'#shop'},{label:isAr?'اكتشف نكهتك':'Flavor Quiz',href:'#quiz'},{label:isAr?'تواصل معنا':'Contact',href:'#contact'}]
  return <div className={isAr?'app rtl':'app'} dir={isAr?'rtl':'ltr'}>
    <div className="announcement"><Sparkles size={14}/>{isAr?'نكهة مميزة، تُحضّر بحب في لبنان':'Small-batch flavor, lovingly made in Lebanon'}<span>•</span>{isAr?'توصيل متاح':'Delivery available'}</div>
    <header className="header">
      <button className="mobile-toggle icon-btn" onClick={()=>setMobileOpen(!mobileOpen)} aria-label="Toggle menu">{mobileOpen?<X/>:<Menu/>}</button>
      <a className="logo" href="#"><span className="logo-mark"><ChefHat size={23}/></span><span>CHEF’S<span className="logo-light">SECRET</span><small>SAUCES • FLAVOR • JOY</small></span></a>
      <nav className={mobileOpen?'nav open':'nav'}>{nav.map(n=><a key={n.href} href={n.href} onClick={()=>setMobileOpen(false)}>{n.label}</a>)}</nav>
      <div className="header-actions"><button className="language" onClick={()=>setLang(isAr?'en':'ar')}><Globe2 size={16}/>{isAr?'EN':'عربي'}</button><button className="bag-btn" onClick={()=>setCartOpen(true)}><ShoppingBag size={18}/><span>{isAr?'الحقيبة':'Bag'}</span><b>{count}</b></button></div>
    </header>

    <main>
      <section className="hero">
        <div className="hero-copy"><div className="eyebrow"><span/> THE SECRET IS IN THE SAUCE</div><h1>{isAr?<>أضف لمسة<br/><em>استثنائية.</em></>:<>A little secret.<br/><em>A lot of flavor.</em></>}</h1><p>{isAr?'صلصات وتتبيلات مصنوعة بعناية لتحوّل كل وجبة إلى تجربة لا تُنسى.':'Handcrafted sauces and marinades that turn everyday meals into something worth remembering.'}</p><div className="hero-actions"><a className="button primary" href="#shop">{isAr?'تسوّق الآن':'Explore the sauces'} <ArrowRight size={17}/></a><a className="text-link" href="#story"><Play size={15}/> {isAr?'اكتشف قصتنا':'Our story'}</a></div><div className="hero-proof"><div className="proof-avatars"><span>🌿</span><span>🍋</span><span>🌶️</span></div><div><strong>Made with care</strong><small>Fresh ideas. Honest ingredients.</small></div></div></div>
        <div className="hero-art"><div className="hero-circle"></div><div className="hero-stamp">A LITTLE<br/>SECRET<br/><b>✳</b></div><div className="hero-bottle bottle-one"><span>🌶️</span><small>SMOKY<br/>HARISSA</small></div><div className="hero-bottle bottle-two"><span>🧄</span><small>GARLIC<br/>TOUM</small></div><div className="hero-bottle bottle-three"><span>🌿</span><small>GREEN<br/>ZAATAR</small></div><div className="herb herb-a">✳</div><div className="herb herb-b">✦</div><div className="art-caption">FLAVOR THAT<br/>BRINGS US TOGETHER</div></div>
      </section>

      <section className="benefits"><div><Leaf/><span><b>Real ingredients</b><small>Good things only</small></span></div><div><ChefHat/><span><b>Made in small batches</b><small>Care in every jar</small></span></div><div><Flame/><span><b>Big, bold flavor</b><small>Made to be shared</small></span></div><div><Gift/><span><b>Perfect for gifting</b><small>A tasty little surprise</small></span></div></section>

      <section className="section shop-section" id="shop"><div className="section-heading"><div><div className="eyebrow">FIND YOUR NEW FAVORITE</div><h2>{isAr?'نكهات تستحق التجربة':'The sauce collection'}</h2><p>{isAr?'كل مرطبان يحمل نكهة مختلفة وقصة صغيرة.':'A jar for every craving, craving for every occasion.'}</p></div><a className="text-link desktop-link" href="#contact">Need a recommendation? <ArrowRight size={16}/></a></div>
        <div className="filters">{categories.map(c=><button key={c} className={category===c?'filter active':'filter'} onClick={()=>setCategory(c)}>{c}</button>)}</div>
        <div className="product-grid">{filtered.map(p=><article className="product-card" key={p.id}><div className="product-image" style={{background:p.color}}><div className="product-orbit"></div><span className="product-emoji">{p.image}</span>{p.tag&&<span className="product-tag">{p.tag}</span>}<span className="product-size">{p.size}</span></div><div className="product-info"><div className="product-title"><h3>{p.name}</h3><span>{money(p.price)}</span></div><div className="arabic-name">{p.ar}</div><p>{p.desc}</p><button className="add-button" onClick={()=>add(p)}><Plus size={16}/> Add to bag</button></div></article>)}</div>
      </section>

      <section className="story" id="story"><div className="story-art"><div className="story-sun"></div><div className="story-plate">🥗</div><span className="story-note note-one">FRESH<br/>IDEAS</span><span className="story-note note-two">MADE IN<br/>LEBANON ♡</span></div><div className="story-copy"><div className="eyebrow">A TABLE FULL OF STORIES</div><h2>Good food is<br/><em>better shared.</em></h2><p>Chef’s Secret started with a simple idea: the right sauce can bring a whole meal to life. Inspired by the flavors we grew up with and curious about the ones still waiting to be discovered, we make little batches with a whole lot of heart.</p><p>From a quick weekday sandwich to a table full of friends, there’s always room for one more delicious detail.</p><a className="button dark" href="#shop">Find your flavor <ArrowRight size={17}/></a></div></section>

      <section className="quiz-section" id="quiz"><div className="quiz-card"><div className="quiz-copy"><div className="eyebrow">A TINY TASTE TEST</div><h2>What’s your<br/><em>flavor mood?</em></h2><p>Pick the vibe and we’ll point you to a sauce worth trying.</p></div><div className="quiz-options"><button className={quiz==='heat'?'quiz-option chosen':'quiz-option'} onClick={()=>{setQuiz('heat');setQuizResult(products[0])}}><span>🌶️</span><b>Bring the heat</b><small>Bold & spicy</small></button><button className={quiz==='fresh'?'quiz-option chosen':'quiz-option'} onClick={()=>{setQuiz('fresh');setQuizResult(products[2])}}><span>🌿</span><b>Keep it fresh</b><small>Herby & bright</small></button><button className={quiz==='comfort'?'quiz-option chosen':'quiz-option'} onClick={()=>{setQuiz('comfort');setQuizResult(products[1])}}><span>🧄</span><b>Comfort, please</b><small>Creamy & classic</small></button>{quizResult&&<div className="quiz-result"><Check size={17}/><span>Your match: <b>{quizResult.name}</b></span><button onClick={()=>add(quizResult)}>Add it <Plus size={14}/></button></div>}</div></div></section>

      <section className="extras"><div className="extra-card meal"><div className="extra-icon">🍽️</div><div className="eyebrow">MAKE IT A MEAL</div><h3>Build your<br/>flavor combo.</h3><p>Pair sauces, marinades, and finishing touches for a table that feels like you.</p><a href="#shop">Explore pairings <ArrowRight size={15}/></a></div><div className="extra-card bundles"><div className="extra-icon">🎁</div><div className="eyebrow">THE GIFT OF GOOD TASTE</div><h3>Little jars.<br/>Big happy moments.</h3><p>Make a bundle of favorites for the host, the foodie, or yourself.</p><a href="#contact">Ask about gift boxes <ArrowRight size={15}/></a></div><div className="extra-card wholesale"><div className="extra-icon">👨‍🍳</div><div className="eyebrow">FOR THE PROFESSIONALS</div><h3>Good flavor<br/>in bigger batches.</h3><p>Restaurants, cafés, and shops — let’s make something delicious together.</p><a href="#contact">Wholesale enquiries <ArrowRight size={15}/></a></div></section>

      <section className="newsletter" id="contact"><div><div className="eyebrow">LET’S KEEP IN TOUCH</div><h2>A little flavor in<br/>your inbox.</h2><p>Follow along for new drops, serving ideas, and delicious inspiration.</p></div><div className="newsletter-action"><a className="button primary" href="https://www.instagram.com/" target="_blank" rel="noreferrer"><Instagram size={18}/> Follow our Instagram</a><small>For orders, custom bundles, and wholesale questions, message us directly.</small><a className="contact-link" href="https://wa.me/?text=Hello%20Chef's%20Secret!">Chat with us on WhatsApp <ArrowRight size={15}/></a></div></section>
    </main>
    <footer><a className="logo footer-logo" href="#"><span className="logo-mark"><ChefHat size={22}/></span><span>CHEF’S<span className="logo-light">SECRET</span><small>SAUCES • FLAVOR • JOY</small></span></a><span>Made with care in Lebanon · © 2026 Chef’s Secret</span><div><a href="#shop">Shop</a><a href="#story">Our story</a><a href="#contact">Contact</a></div></footer>

    {notice&&<div className="toast"><Check size={16}/>{notice}</div>}
    {cartOpen&&<div className="overlay" onMouseDown={e=>{if(e.target===e.currentTarget)setCartOpen(false)}}><aside className="cart-drawer"><div className="drawer-head"><div><div className="eyebrow">YOUR SELECTION</div><h2>Your bag <span>({count})</span></h2></div><button className="icon-btn" onClick={()=>setCartOpen(false)}><X/></button></div>{!cart.length?<div className="empty-cart"><span>🛍️</span><h3>Your bag is waiting.</h3><p>Find a little something to make your next meal special.</p><button className="button dark" onClick={()=>setCartOpen(false)}>Explore sauces</button></div>:<><div className="cart-items">{cart.map(i=><div className="cart-item" key={i.product.id}><div className="cart-thumb" style={{background:i.product.color}}>{i.product.image}</div><div className="cart-item-info"><b>{i.product.name}</b><small>{i.product.size} · {money(i.product.price)}</small><div className="quantity"><button onClick={()=>changeQty(i.product.id,-1)}><Minus size={13}/></button><span>{i.qty}</span><button onClick={()=>changeQty(i.product.id,1)}><Plus size={13}/></button></div></div><strong>{money(i.product.price*i.qty)}</strong></div>)}</div><div className="cart-bottom"><div className="subtotal"><span>Subtotal</span><b>{money(subtotal)}</b></div><small>Delivery fees are confirmed when you place your order.</small><button className="button primary checkout" onClick={checkout}>Continue with WhatsApp <ArrowRight size={17}/></button></div></>}</aside></div>}
  </div>
}