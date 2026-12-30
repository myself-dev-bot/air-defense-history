/* 对比看板：读取 window.AD_DATA */
(function(){
  const ALL = (window.AD_DATA || []);
  const state = {q:"", domain:"all", country:"all", sort:"range", dir:-1, sel:new Set()};
  const $ = id => document.getElementById(id);
  const fmt = v => (v===null||v===undefined||v==="") ? '<span class="dim">—</span>' : v;
  function filtered(){
    return ALL.filter(x=>{
      if(state.domain!=="all" && x.domain!==state.domain) return false;
      if(state.country!=="all" && x.country!==state.country) return false;
      if(state.q){ const s=(x.name+" "+x.en+" "+x.country+" "+x.role+" "+x.note).toLowerCase(); if(!s.includes(state.q.toLowerCase())) return false; }
      return true;
    }).sort((a,b)=>{
      let va=a[state.sort], vb=b[state.sort];
      if(va===null||va===undefined) va=""; if(vb===null||vb===undefined) vb="";
      if(typeof va==="number" && typeof vb==="number") return (va-vb)*state.dir;
      return String(va).localeCompare(String(vb),"zh")*state.dir;
    });
  }
  function row(x){
    const sel = state.sel.has(x.id) ? " sel" : "";
    const low = x.confidence==="low" ? ' <span class="tag red">low</span>' : '';
    const name = `<a href="${x.url}" onclick="event.stopPropagation()">${x.name}</a>`;
    return `<tr class="row${sel}" data-id="${x.id}"><td>${name} <span class="tag">${x.domainName}</span>${low}</td><td>${x.country}</td><td>${x.role}</td><td>${x.year}</td><td class="num">${fmt(x.range)}</td><td class="num">${fmt(x.altitude)}</td><td class="num">${fmt(x.speed)}</td><td>${x.guidance||"—"}</td><td>${x.platform||"—"}</td></tr>`;
  }
  function render(){
    const rows = filtered();
    $("tbody").innerHTML = rows.map(row).join("");
    $("shown").textContent = rows.length; $("total").textContent = ALL.length; $("selcount").textContent = state.sel.size;
    document.querySelectorAll("#tbody tr").forEach(tr=>{ tr.addEventListener("click", ()=>{ const id=tr.dataset.id; if(state.sel.has(id)) state.sel.delete(id); else { if(state.sel.size>=4) return; state.sel.add(id); } render(); }); });
    bars();
  }
  function bars(){
    const sel = [...state.sel].map(id=>ALL.find(x=>x.id===id)).filter(Boolean);
    if(!sel.length){ $("bars").innerHTML = '<div class="metric"><div class="t">提示</div><div class="lbl"><span>选择 2–4 个型号</span><b>—</b></div><div class="bar"><i style="width:0"></i></div></div>'; $("notes").innerHTML=""; return; }
    const metrics = [{k:"range",t:"射程 / 探测",u:" km"},{k:"altitude",t:"射高 / 升限",u:" km"},{k:"speed",t:"速度",u:" Mach"}];
    $("bars").innerHTML = metrics.map(m=>{ const max=Math.max(...ALL.map(x=>x[m.k]||0)); return `<div class="metric"><div class="t">${m.t}</div>` + sel.map(x=>{ const v=x[m.k], w=(v==null?0:Math.min(100,Math.round(v/max*100))); return `<div class="row"><div class="lbl"><span>${x.name}</span><b>${v==null?"—":v+m.u}</b></div><div class="bar"><i class="${x.domain==='land'?'':x.domain==='naval'?'other':'air'}" style="width:${w}%"></i></div></div>`; }).join("") + `</div>`; }).join("");
    $("notes").innerHTML = "<b>备注：</b><ul>" + sel.map(x=>`<li><b>${x.name}</b>：${x.note||""} <span class="tag">${x.confidence}</span></li>`).join("") + "</ul>";
  }
  document.querySelectorAll(".compare-table th").forEach(th=>{ th.addEventListener("click", ()=>{ const k=th.dataset.k; if(state.sort===k) state.dir*=-1; else {state.sort=k;state.dir=1;} render(); }); });
  $("q").addEventListener("input", e=>{state.q=e.target.value;render();});
  $("domain").addEventListener("change", e=>{state.domain=e.target.value;render();});
  $("country").addEventListener("change", e=>{state.country=e.target.value;render();});
  $("clear").addEventListener("click", ()=>{state.sel.clear();render();});
  render();
})();
