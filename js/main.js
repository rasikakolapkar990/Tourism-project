(() => {
  const links = [
    ["Home","index.html"],["Explore","destinations.html"],["Heritage","heritage.html"],
    ["Trip Planner","planner.html"],["Gallery","gallery.html"],["Travel Guide","travel-guide.html"],["About","about.html"]
  ];
  function currentPage(){return location.pathname.split("/").pop() || "index.html";}
  function createHeader(){
    const host=document.getElementById("site-header"); if(!host)return;
    const page=currentPage();
    host.className="site-header";
    host.innerHTML=`<div class="container nav-wrap">
      <a class="brand" href="index.html">EXPLORE MAHARASHTRA<small>BEYOND DESTINATIONS. INTO STORIES.</small></a>
      <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="primaryNav">Menu</button>
      <nav class="nav-links" id="primaryNav" aria-label="Main navigation">
      ${links.map(([label,url])=>`<a href="${url}" ${page===url?'aria-current="page"':''}>${label}</a>`).join("")}
      </nav></div>`;
    const toggle=host.querySelector(".menu-toggle"), nav=host.querySelector(".nav-links");
    toggle.addEventListener("click",()=>{const open=nav.classList.toggle("is-open");toggle.setAttribute("aria-expanded",String(open));});
  }
  function createFooter(){
    const host=document.getElementById("site-footer");if(!host)return;
    host.className="site-footer";
    host.innerHTML=`<div class="container"><div class="footer-inner"><div><div class="footer-logo">Explore Maharashtra</div><p>Beyond Destinations. Into Stories. A discovery project focused on the Akole region.</p></div>
    <nav class="footer-links" aria-label="Footer navigation">${links.slice(1).map(([label,url])=>`<a href="${url}">${label}</a>`).join("")}</nav></div>
    <div class="footer-bottom">© ${new Date().getFullYear()} Explore Maharashtra · Verify local information before travelling.</div></div>`;
  }
  document.addEventListener("DOMContentLoaded",()=>{createHeader();createFooter();});
})();
