/* HOMEPAGE - HERO IMAGE AND TEXT FROM CONFIG */
$('#heroImg').src=SITE.heroImage;
$('#heroTitle').textContent=SITE.name;
$('#heroTag').textContent=SITE.tagline;
$('#closing').textContent=SITE.secondary;
/* HOMEPAGE - FEATURED DISHES FUNCTION */
$('#featured').innerHTML=FEATURED.map(n=>MENU.find(d=>d.name===n)).filter(Boolean).map(card).join('');
