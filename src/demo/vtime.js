(()=>{let vt=1000,id=0;const q=new Map();
performance.now=()=>vt;
window.requestAnimationFrame=cb=>{q.set(++id,cb);return id};
window.cancelAnimationFrame=k=>{q.delete(k)};
window.__tick=ms=>{vt+=ms;const cbs=[...q.values()];q.clear();for(const cb of cbs){try{cb(vt)}catch(e){console.error(e)}}};
})();
