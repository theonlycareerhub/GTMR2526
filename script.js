(function(){
  "use strict";
  function keepTimerVisible(){
    var t=document.getElementById("examTimer");
    if(!t) return;
    t.style.setProperty("position","fixed","important");
    t.style.setProperty("display","block","important");
    t.style.setProperty("visibility","visible","important");
    t.style.setProperty("opacity","1","important");
    t.style.setProperty("z-index","2147483000","important");
    t.setAttribute("role","timer");
    t.setAttribute("aria-live","polite");
  }
  function initIndexSearch(){
    var box=document.getElementById("searchBox");
    if(!box) return;
    var cards=[].slice.call(document.querySelectorAll(".card[data-title]"));
    var count=document.getElementById("paperCount");
    function run(){
      var q=(box.value||"").toLowerCase().trim(), n=0;
      cards.forEach(function(card){
        var ok=!q || (card.getAttribute("data-title")||"").toLowerCase().indexOf(q)!==-1;
        card.style.display=ok?"":"none";
        if(ok) n++;
      });
      if(count) count.textContent=n+" paper"+(n===1?"":"s");
    }
    box.addEventListener("input",run);
    run();
  }
  document.addEventListener("DOMContentLoaded",function(){
    keepTimerVisible();
    initIndexSearch();
    window.addEventListener("scroll",keepTimerVisible,{passive:true});
    window.addEventListener("resize",keepTimerVisible,{passive:true});
    setInterval(keepTimerVisible,1500);
  });
})();
