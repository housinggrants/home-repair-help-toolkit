(function(){
  const form = document.getElementById('urgencyForm');
  const out = document.getElementById('urgencyResult');

  function labelFor(score){
    if(score >= 10) return {label:'High urgency', note:'Treat this as urgent. Focus on health and safety pathways and local programs first.'};
    if(score >= 6) return {label:'Medium urgency', note:'Prioritize program matching and document prep. Seek local and category-based options.'};
    return {label:'Lower urgency', note:'You can take a structured approach. Prepare documents and compare local pathways.'};
  }

  if(form){
    form.addEventListener('submit', function(e){
      e.preventDefault();
      const data = new FormData(form);
      let score = 0;
      for (const v of data.values()){
        score += Number(v || 0);
      }
      const l = labelFor(score);
      out.innerHTML = `
        <div class="score">Score: ${score}</div>
        <div class="label">${l.label}</div>
        <p class="muted" style="margin:10px 0 0;line-height:1.55">${l.note}</p>
        <p class="tiny muted" style="margin:10px 0 0">Start here: <a href="https://housinggrantsfinder.com/" target="_blank" rel="noopener">housinggrantsfinder.com</a></p>
      `;
      out.classList.add('show');
    });
  }

  const copyBtn = document.getElementById('copyChecklist');
  const dlBtn = document.getElementById('downloadChecklist');
  const checklist = document.getElementById('docChecklist');

  function checklistText(){
    const items = Array.from(checklist.querySelectorAll('label')).map(l => `- ${l.textContent.trim()}`);
    return [
      'Document Prep Checklist (Home Repair Assistance)',
      '',
      ...items,
      '',
      'Educational resource: https://housinggrantsfinder.com/',
      'Disclaimer: Informational only. Not a government agency.'
    ].join('\n');
  }

  if(copyBtn){
    copyBtn.addEventListener('click', async function(){
      try{
        await navigator.clipboard.writeText(checklistText());
        copyBtn.textContent = 'Copied';
        setTimeout(()=>copyBtn.textContent='Copy Checklist', 1200);
      }catch(err){
        alert('Copy failed. Please select and copy manually.');
      }
    });
  }

  if(dlBtn){
    dlBtn.addEventListener('click', function(){
      const blob = new Blob([checklistText()], {type:'text/plain;charset=utf-8'});
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'document-prep-checklist.txt';
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    });
  }

  const stateSelect = document.getElementById('stateSelect');
  const stateGo = document.getElementById('stateGo');
  const stateMap = {
    texas: 'https://housinggrantsfinder.com/texas-home-repair-grants/',
    pennsylvania: 'https://housinggrantsfinder.com/pennsylvania-home-repair-grants/',
    georgia: 'https://housinggrantsfinder.com/georgia-home-repair-grants/',
    california: 'https://housinggrantsfinder.com/california-home-repair-grants/'
  };

  function setStateLink(){
    const key = (stateSelect.value || '').trim();
    const href = stateMap[key] || '#';
    stateGo.href = href;
    const ok = href !== '#';
    stateGo.setAttribute('aria-disabled', String(!ok));
    stateGo.style.opacity = ok ? '1' : '.6';
    stateGo.style.pointerEvents = ok ? 'auto' : 'none';
  }

  if(stateSelect){
    stateSelect.addEventListener('change', setStateLink);
    setStateLink();
  }
})();