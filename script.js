const games = [
  {id:"neon-dodge",name:"Neon Dodge",category:"Arcade",description:"Dodge the glowing obstacles and see how long you can last.",art:"art-dodge",symbol:"✦",file:"games/neon-dodge.html",type:"local"},
  {id:"memory-flip",name:"Memory Flip",category:"Puzzle",description:"Flip the cards, find every matching pair, and beat your time.",art:"art-memory",symbol:"◇",file:"games/memory-flip.html",type:"local"},
  {id:"neon-tennis",name:"Neon Tennis",category:"Sports",description:"A quick arcade tennis rally. First to five points wins.",art:"art-tennis",symbol:"◉",file:"games/neon-tennis.html",type:"local"}
];
// Add games you own or are authorized to distribute here.
// For a permitted third-party embed, set type:"embed" and file to the provider's official embed URL.
let activeCategory = "All";
const grid = document.getElementById("gameGrid");
const search = document.getElementById("searchInput");
const modal = document.getElementById("gameModal");
const frame = document.getElementById("gameFrame");
const modalTitle = document.getElementById("modalTitle");
function renderGames(){
  const query = search.value.trim().toLowerCase();
  const filtered = games.filter(g => (activeCategory==="All" || g.category===activeCategory) && (g.name.toLowerCase().includes(query) || g.description.toLowerCase().includes(query)));
  grid.innerHTML = filtered.map(g => `<article class="game-card" data-id="${g.id}" tabindex="0" role="button" aria-label="Play ${g.name}">
    <div class="game-art ${g.art}"><span class="art-symbol">${g.symbol}</span></div>
    <div class="game-info"><div class="game-info-top"><h3>${g.name}</h3><span class="game-category">${g.category}</span></div>
    <p>${g.description}</p><div class="play-row"><span class="play-label"><span class="status-dot"></span> PLAY IN BROWSER</span><span class="play-arrow">↗</span></div></div></article>`).join("");
  document.getElementById("gameCount").textContent=String(games.length).padStart(2,"0");
  document.getElementById("emptyState").hidden=filtered.length!==0;
  grid.querySelectorAll(".game-card").forEach(card=>{
    const launch=()=>openGame(games.find(g=>g.id===card.dataset.id));
    card.addEventListener("click",launch);
    card.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();launch();}});
  });
}
function openGame(game){if(!game)return;modalTitle.textContent=game.name;frame.src=game.file;modal.classList.add("open");modal.setAttribute("aria-hidden","false");document.body.style.overflow="hidden";}
function closeGame(){modal.classList.remove("open");modal.setAttribute("aria-hidden","true");frame.src="about:blank";document.body.style.overflow="";}
document.querySelectorAll("[data-close]").forEach(el=>el.addEventListener("click",closeGame));
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeGame();if(e.key==="/" && !["INPUT","TEXTAREA"].includes(document.activeElement.tagName)){e.preventDefault();search.focus();}});
document.getElementById("fullscreenBtn").addEventListener("click",()=>{const win=document.querySelector(".game-window");if(win.requestFullscreen)win.requestFullscreen();});
document.querySelectorAll(".filter").forEach(btn=>btn.addEventListener("click",()=>{document.querySelectorAll(".filter").forEach(b=>b.classList.remove("active"));btn.classList.add("active");activeCategory=btn.dataset.category;renderGames();}));
search.addEventListener("input",renderGames);
document.getElementById("year").textContent=new Date().getFullYear();
renderGames();
