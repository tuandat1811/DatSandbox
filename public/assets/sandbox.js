/* Dat's Sandbox — phần dùng chung: đổi ngày/đêm, lá vàng rơi, ánh đèn đêm. */
(function(){
  var KEY="sandbox-theme",root=document.documentElement;
  function apply(t){root.setAttribute("data-theme",t);
    document.querySelectorAll(".theme-btn").forEach(function(b){
      b.textContent=t==="night"?"☀":"☾";
      b.setAttribute("aria-label",t==="night"?"Chuyển sang ban ngày":"Chuyển sang ban đêm");
      b.title=b.getAttribute("aria-label");});}
  apply(root.getAttribute("data-theme")||"day");
  document.addEventListener("click",function(e){
    var b=e.target.closest(".theme-btn");if(!b)return;
    var t=root.getAttribute("data-theme")==="night"?"day":"night";
    try{localStorage.setItem(KEY,t)}catch(_){}
    apply(t);});

  /* Dropdown "Các phố": đóng khi bấm ra ngoài hoặc nhấn Esc */
  document.addEventListener("click",function(e){
    document.querySelectorAll("details.streets[open]").forEach(function(d){if(!d.contains(e.target))d.open=false;});});
  document.addEventListener("keydown",function(e){
    if(e.key!=="Escape")return;
    document.querySelectorAll("details.streets[open]").forEach(function(d){d.open=false;d.querySelector("summary").focus();});});

  function sprinkle(sel,n,make){document.querySelectorAll(sel).forEach(function(box){
    for(var i=0;i<n;i++){var e=document.createElement("i");make(e,i);box.appendChild(e);}});}
  sprinkle(".seeds",9,function(e){
    e.style.left=Math.random()*90+"%";
    e.style.animationDuration=(14+Math.random()*12)+"s";
    e.style.animationDelay=(-Math.random()*20)+"s";
    var s=6+Math.random()*7;e.style.width=e.style.height=s+"px";});
  sprinkle(".flies",14,function(e){
    e.style.left=Math.random()*100+"%";e.style.top=(35+Math.random()*60)+"%";
    e.style.animationDuration=(4+Math.random()*5)+"s";
    e.style.animationDelay=(-Math.random()*6)+"s";});
})();
