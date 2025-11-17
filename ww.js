function renderList(list){
      eventsEl.innerHTML = ''
      // sort by date ascending
      const sorted = list.slice().sort((a,b)=> new Date(a.date) - new Date(b.date))
      sorted.forEach((ev,i)=>{
        const div = document.createElement('article')
        div.className = 'event fade-in'
        div.innerHTML = `\n          <div class="dot">${i+1}</div>\n          <h3>${ev.title}</h3>\n          <time>${ev.date}</time>\n          <p class="muted" style="margin-top:8px">${ev.text.slice(0,140)}${ev.text.length>140?'…':''}</p>\n        `
        div.addEventListener('click',()=> showDetail(ev))
        eventsEl.appendChild(div)
      })
    }

    function showDetail(ev){
      summaryEl.innerHTML = `\n        <h4>${ev.title}</h4>\n        <p class="muted">${ev.date}</p>\n        <p style="margin-top:8px">${ev.text}</p>\n      `
      // focus for accessibility
      summaryEl.scrollIntoView({behavior:'smooth',block:'center'})
    }

    // controls
    document.getElementById('ww1').addEventListener('click',()=> renderList(DATA.WW1))
    document.getElementById('ww2').addEventListener('click',()=> renderList(DATA.WW2))
    document.getElementById('reset').addEventListener('click',()=>{eventsEl.innerHTML=''; summaryEl.innerHTML='<h4>Summary</h4><p class="muted">Select an event to see details here.</p>'})
    document.getElementById('find').addEventListener('click',()=> search())
    q.addEventListener('keydown',(e)=>{if(e.key==='Enter') search()})

    function search(){
      const term = q.value.trim().toLowerCase()
      if(!term) return alert('Type a keyword to search')
      // search both wars
      const found = [...DATA.WW1,...DATA.WW2].filter(ev=> (ev.title+ev.text+ev.date).toLowerCase().includes(term))
      if(found.length===0){eventsEl.innerHTML='<p class="muted">No events found.</p>'; summaryEl.innerHTML='<h4>Summary</h4><p class="muted">No event selected.</p>'; return}
      renderList(found)
      showDetail(found[0])
    }

    // initial view
    renderList(DATA.WW2)