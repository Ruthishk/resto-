/* SHARED HEADER, FOOTER AND DISH CARD (used by both pages) */
const $=s=>document.querySelector(s);
const brand=`<a class="brand" href="index.html"><img src="assets/logo/logo.jpg" alt="">${SITE.name}</a>`;
/* HEADER + MOBILE MENU */
$('header').innerHTML=`${brand}<button class="burger" aria-expanded="false" aria-controls="nav">Menu</button>
<nav id="nav"><a href="index.html">Home</a><a href="menu.html">Our Menu</a><a href="index.html#story">Our Story</a><a href="#contact">Contact</a><a class="btn" href="menu.html">Explore Menu</a></nav>`;
$('.burger').onclick=e=>e.target.setAttribute('aria-expanded',$('#nav').classList.toggle('open'));
$('#nav').onclick=()=>$('#nav').classList.remove('open');
/* FOOTER */
const tel=SITE.phone.replace(/[^\d+]/g,'');
$('footer').id='contact';
$('footer').innerHTML=`<div>${brand}<p>${SITE.about}</p><p><i>${SITE.tagline}</i></p></div>
<div><h3>Location</h3><p>${SITE.address}</p></div>
<div><h3>Contact</h3><p>${tel?`<a href="tel:${tel}">${SITE.phone}</a>`:SITE.phone}</p>
<p>${SITE.instagramUrl?`<a href="${SITE.instagramUrl}" target="_blank" rel="noopener">@${SITE.instagramName}</a>`:'Instagram: '+SITE.instagramName}</p></div>
<div><h3>Explore</h3><p><a href="index.html">Home</a><br><a href="menu.html">Menu</a><br><a href="#contact">Contact</a></p></div>`;
/* DISH CARD - a missing photo shows the placeholder behind it */
const TYPE={veg:'Veg',nonveg:'Non-Veg',review:'To be confirmed'};
const card=d=>`<article class="card"><div class="photo"><span>Photo coming soon</span><img src="${d.image}" alt="${d.name}" loading="lazy" onerror="this.remove()"></div>
<div class="info"><h3>${d.name}</h3><p>${d.category}</p><div><span class="tag ${d.type}">${TYPE[d.type]}</span><b>₹${d.price}</b></div></div></article>`;
