const navigation = document.querySelector('.tp-menu');
if(navigation){
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && navigation.open) {
      navigation.open = false;
      navigation.querySelector('summary').focus();
    }
  });
  document.addEventListener('click', event => {
    if (!navigation.contains(event.target) || event.target.closest('.tp-menu a')) navigation.open = false;
  });
  document.addEventListener('focusin',event => {
    if(!navigation.contains(event.target)) navigation.open = false;
  });
}
document.querySelectorAll('#current-year').forEach(el => el.textContent = new Date().getFullYear());
const reveals = document.querySelectorAll('[data-reveal]');
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const appear = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('arrived');
      appear.unobserve(entry.target);
    }
  });
  reveals.forEach(el => appear.observe(el));
}

document.querySelector('#tp-request')?.addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const body = ['Hallo Tijdspoort,', '', 'Ik ontvang graag informatie over een groepsbezoek.',
    'Aantal personen: '+data.get('aantal'), 'Periode: '+data.get('periode'),
    'Wensen: '+data.get('wensen'), '', 'Met vriendelijke groet,'].join('\r\n');
  location.href='mailto:info@tijdspoort.nl?subject=Groepsbezoek%20Amersfoort%201787&body='+encodeURIComponent(body);
});

function openSources(){
  const sources=document.querySelector('#bronnen details');
  if(sources && location.hash==='#bronnen') sources.open=true;
}
window.addEventListener('hashchange',openSources);
document.querySelectorAll('a[href$="#bronnen"]').forEach(link=>link.addEventListener('click',()=>{
  const sources=document.querySelector('#bronnen details');
  if(sources) sources.open=true;
}));
openSources();
