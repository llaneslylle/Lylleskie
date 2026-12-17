(() => {
 const menu=document.querySelector('.menu'),panel=document.querySelector('.menu-panel');
 if(menu&&panel){menu.addEventListener('click',()=>{const open=panel.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Close menu':'Open menu')});panel.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{panel.classList.remove('open');menu.setAttribute('aria-expanded','false')}))}
 const work=document.querySelector('#work');
 if(work){
  const oldProjects=work.querySelector('.projects');if(oldProjects)oldProjects.remove();
  const oldCqi=work.querySelector('.cqi-project');if(oldCqi)oldCqi.remove();
  const grid=document.createElement('div');grid.id='github-repos';grid.className='github-repos';
  const intro=work.querySelector('.section-intro');if(intro)intro.insertAdjacentElement('afterend',grid);
  grid.innerHTML='<p class="repo-status">LOADING PUBLIC GITHUB REPOSITORIES…</p>';
  fetch('https://api.github.com/users/llaneslylle/repos?type=owner&sort=updated&direction=desc&per_page=100')
   .then(r=>{if(!r.ok)throw new Error('GitHub API '+r.status);return r.json()})
   .then(repos=>{const owned=repos.filter(repo=>!repo.fork);if(!owned.length){grid.innerHTML='<p class="repo-status">No public repositories found.</p>';return}
    grid.innerHTML=owned.map((repo,i)=>{const desc=repo.description||'No description provided yet.';const lang=repo.language||'Repository';const updated=new Date(repo.updated_at).toLocaleDateString(undefined,{year:'numeric',month:'short'});return '<a class="repo-card" href="'+repo.html_url+'" target="_blank" rel="noreferrer"><div class="repo-card-top"><span>REPOSITORY / '+String(i+1).padStart(2,'0')+'</span><span>↗</span></div><h3>'+escapeHTML(repo.name)+'</h3><p>'+escapeHTML(desc)+'</p><div class="repo-card-meta"><span>'+escapeHTML(lang)+'</span><span>★ '+repo.stargazers_count+'</span><span>UPDATED '+updated.toUpperCase()+'</span></div></a>'}).join('');
   }).catch(()=>{grid.innerHTML='<p class="repo-status">Could not load repositories. <a href="https://github.com/llaneslylle" target="_blank" rel="noreferrer">Visit GitHub directly ↗</a></p>'});
 }
 function escapeHTML(v){return String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
 const items=document.querySelectorAll('.section-intro,.project,.about-main,.tool-group,.contact-main,.contact-mark');
 items.forEach(el=>el.classList.add('reveal'));
 if('IntersectionObserver'in window){const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');io.unobserve(e.target)}}),{threshold:.12});items.forEach(el=>io.observe(el))}else items.forEach(el=>el.classList.add('visible'));
 document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{const t=document.querySelector(a.getAttribute('href'));if(t){e.preventDefault();t.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'})}}));
})();