// js/projects.js
document.addEventListener('DOMContentLoaded', async () => {
  const containers = document.querySelectorAll('[data-projects]');
  if (!containers.length) return;
  let projects = [];
  try { const r = await fetch('data/projects.json'); if (r.ok) projects = await r.json(); else throw 0; }
  catch { projects = fallback(); }

  containers.forEach(c => {
    const limit = c.dataset.projects === 'preview' ? 2 : projects.length;
    c.innerHTML = projects.slice(0, limit).map(renderCard).join('');
    c.querySelectorAll('.proj-card').forEach(card => window._bindGlow?.(card));
    c.querySelectorAll('.reveal').forEach(el => {
      const io = new IntersectionObserver(e => { e.forEach(x => { if (x.isIntersecting) { x.target.classList.add('visible'); io.unobserve(x.target); } }); }, { threshold: 0.08 });
      io.observe(el);
    });
  });
});

function renderCard(p) {
  const tc = { featured: 'tag-a', wip: 'tag-g', default: 'tag-d' }[p.tagType] || 'tag-d';
  const hi = p.highlights.map(h => `<li>${h}</li>`).join('');
  const tc2 = (p.tech||[]).map(t => `<span class="pill">${t}</span>`).join('');
  let acts = '';
  if (p.links?.resumo)    acts += `<button onclick="openPDF('${p.links.resumo}','Resumo — ${p.title}')" class="btn btn-ghost btn-sm"><span class="lbl">Resumo</span><div class="sp"></div></button>`;
  if (p.links?.relatorio) acts += `<button onclick="openPDF('${p.links.relatorio}','Relatório — ${p.title}')" class="btn btn-ghost btn-sm"><span class="lbl">Relatório</span><div class="sp"></div></button>`;
  if (p.links?.banner)    acts += `<button onclick="openPDF('${p.links.banner}','Banner — ${p.title}')" class="btn btn-ghost btn-sm"><span class="lbl">Banner</span><div class="sp"></div></button>`;
  if (p.links?.live)      acts += `<a href="${p.links.live}" target="_blank" class="btn btn-green btn-sm"><span class="lbl">🚀 Abrir →</span></a>`;

  return `<div class="proj-card ${p.tagType==='featured'?'feat':''} reveal">
    <div class="proj-num">${p.number}</div>
    <div style="margin-bottom:1.3rem;display:flex;align-items:center;gap:.7rem;flex-wrap:wrap">
      <span class="tag ${tc}">${p.tag}</span>
      <span style="font-family:var(--ff-m);font-size:.58rem;color:var(--dim)">${p.year}</span>
    </div>
    <h3 class="proj-title">${p.title}</h3>
    <p class="proj-sub">${p.subtitle}</p>
    <p class="proj-desc">${p.description}</p>
    <ul class="proj-hi">${hi}</ul>
    <div class="proj-techs">${tc2}</div>
    <div class="proj-acts">${acts}</div>
  </div>`;
}

function fallback() {
  return [
    { id:1, number:'01', title:'Gerenciamento de Processos', subtitle:'Maquete Didática — Feicnova 2025', tag:'Feicnova 2025', tagType:'featured', year:'2025',
      description:'Maquete interativa para ensinar algoritmos de escalonamento (FIFO, Round Robin, SJF e Prioridade) de forma visual e prática no IFMS — Nova Andradina.',
      highlights:['90% de engajamento nas simulações','85% de compreensão dos algoritmos','88% de retenção pós-atividade','Orientação: Profa. Lilian Arruda Marques','Co-autores: Milena Pereira e Blaynne Yamashita'],
      tech:['Python','Hardware','Didática','Sistemas Operacionais'],
      links:{ resumo:'assets/docs/Resumo_Gerencia_de_processos.pdf', relatorio:'assets/docs/Relatorio_Processos.pdf', banner:'assets/docs/Banner_Processos.pdf', live:null } },
    { id:2, number:'02', title:'AgroSense', subtitle:'Monitoramento de Gado com Arduino', tag:'Em desenvolvimento', tagType:'wip', year:'2025',
      description:'Sistema IoT com sensores DHT22, LM35 e GPS para monitorar o rebanho da Fazenda IFMS. Dashboard web com dados em tempo real e autenticação segura.',
      highlights:['Sensores DHT22 + LM35 integrados','Rastreamento GPS com Leaflet.js','Dashboard com Chart.js em tempo real','Backend Node.js + SQLite + JWT'],
      tech:['Arduino','JavaScript','Node.js','IoT','Leaflet','SQLite'],
      links:{ live:'agrosense/frontend/pages/login.html', resumo:null, relatorio:null, banner:null } }
  ];
}
