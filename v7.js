/* Luton Blinds V7 — inspiration gallery: group (Blinds / Shutters / Curtains) + product-type filters */
(function(){
  var grid=document.getElementById('inspo-grid');
  if(!grid)return;
  var tiles=[].slice.call(grid.querySelectorAll('.inspo-tile'));
  var typeBtns=[].slice.call(document.querySelectorAll('[data-type-filter]'));
  var groupBtns=[].slice.call(document.querySelectorAll('.filter-btn[data-filter]'));
  var count=document.getElementById('inspo-count');
  var group='All', type='All';
  function slug(t){return t.toLowerCase().replace(/&/g,'and').replace(/[^a-z]+/g,'-').replace(/^-|-$/g,'')}
  function groupOf(t){var b=typeBtns.filter(function(x){return x.dataset.typeFilter===t})[0];return b?b.dataset.group:'All'}
  function render(){
    tiles.forEach(function(t){
      t.hidden=!((group==='All'||t.dataset.cat===group)&&(type==='All'||t.dataset.type===type));
    });
    groupBtns.forEach(function(b){var on=b.dataset.filter===group;b.classList.toggle('active',on);b.setAttribute('aria-pressed',String(on))});
    typeBtns.forEach(function(b){
      var tf=b.dataset.typeFilter;
      b.hidden=!(tf==='All'||group==='All'||b.dataset.group===group);
      b.setAttribute('aria-pressed',String(tf===type));
    });
    var shown=tiles.filter(function(t){return !t.hidden}).length;
    if(count)count.textContent='Showing '+shown+' photograph'+(shown===1?'':'s');
  }
  // run after the original handler in interactions.js so this state wins
  groupBtns.forEach(function(b){b.addEventListener('click',function(){group=b.dataset.filter;type='All';setTimeout(render,0);if(history.replaceState)history.replaceState(null,'',location.pathname)})});
  typeBtns.forEach(function(b){b.addEventListener('click',function(){
    type=b.dataset.typeFilter;
    if(type!=='All')group=groupOf(type);
    render();
    if(history.replaceState)history.replaceState(null,'',type==='All'?location.pathname:'#'+slug(type));
  })});
  var h=decodeURIComponent((location.hash||'').slice(1));
  if(h){
    var m=typeBtns.filter(function(b){return slug(b.dataset.typeFilter)===h})[0];
    if(m){type=m.dataset.typeFilter;group=groupOf(type);var row=m.parentNode;if(row&&row.scrollWidth>row.clientWidth)row.scrollLeft=m.offsetLeft-row.offsetLeft-16}
    else{var g=groupBtns.filter(function(b){return slug(b.dataset.filter)===h})[0];if(g)group=g.dataset.filter}
  }
  render();
})();
