// script.js
document.addEventListener("DOMContentLoaded", () => {
  // =======================
  // ELEMENTS (BY YOUR IDs)
  // =======================
  const poster      = document.getElementById("poster");
  const envelopeBtn = document.getElementById("envelopeBtn");

  const letterScene = document.getElementById("letterScene");
  const closeLetter = document.getElementById("closeLetter");
  const ticketTab   = document.getElementById("ticketTab");

  const ticketScene = document.getElementById("ticketScene");
  const closeTicket = document.getElementById("closeTicket");

  const yesBtn      = document.getElementById("yesBtn");
  const noBtn       = document.getElementById("noBtn");
  const acceptedMsg = document.getElementById("acceptedMsg");
  const afterYesHeart = document.getElementById("afterYesHeart");

  const finalScene  = document.getElementById("finalScene");
  const closeFinal  = document.getElementById("closeFinal");

  const heartRainHost = document.getElementById("heartRain");

  // =======================
  // START STATES
  // =======================
  // slide-in animation trigger
  requestAnimationFrame(() => {
    if (poster) poster.classList.add("arrive");
  });

  // ensure scenes are closed on load
  closeAllScenes();

  // ✅ MUST NOT SHOW AT FIRST
  if (afterYesHeart) afterYesHeart.hidden = true;

  // =======================
  // HELPERS
  // =======================
  function openScene(sceneEl) {
    if (!sceneEl) return;
    sceneEl.classList.add("open");
    sceneEl.setAttribute("aria-hidden", "false");
  }

  function closeScene(sceneEl) {
    if (!sceneEl) return;
    sceneEl.classList.remove("open");
    sceneEl.setAttribute("aria-hidden", "true");
  }

  function closeAllScenes() {
    closeScene(letterScene);
    closeScene(ticketScene);
    closeScene(finalScene);
  }

  // =======================
  // POSTER → LETTER
  // =======================
  if (envelopeBtn) {
    envelopeBtn.addEventListener("click", () => {
      openScene(letterScene);
    });
  }

  if (closeLetter) {
    closeLetter.addEventListener("click", () => {
      closeScene(letterScene);
    });
  }

  // =======================
  // LETTER → TICKET
  // =======================
  if (ticketTab) {
    ticketTab.addEventListener("click", () => {
      closeScene(letterScene);
      openScene(ticketScene);
    });
  }

  if (closeTicket) {
    closeTicket.addEventListener("click", () => {
      closeScene(ticketScene);
    });
  }

  // =======================
  // TICKET ACTIONS
  // =======================
  if (noBtn) {
    noBtn.addEventListener("click", () => {
      noBtn.classList.add("is-crossed");
      noBtn.classList.remove("shake");
      void noBtn.offsetWidth; // restart animation
      noBtn.classList.add("shake");
    });
  }

  if (yesBtn) {
    yesBtn.addEventListener("click", () => {
      if (acceptedMsg) acceptedMsg.classList.add("show");

      // ✅ ONLY show heart AFTER YES
      if (afterYesHeart) {
        afterYesHeart.hidden = false;

        // ensure only one realHeart inside (your HTML already has one)
        // but this prevents duplicates if you ever edit later
       const hearts = afterYesHeart.querySelectorAll(".heartImg");
        if (hearts.length > 1) {
          for (let i = 1; i < hearts.length; i++) hearts[i].remove();
        }

        // pop animation restart
        afterYesHeart.classList.remove("pop");
        void afterYesHeart.offsetWidth;
        afterYesHeart.classList.add("pop");
      }

      // rain AFTER it pops
      setTimeout(() => spawnHeartsBurst(34), 700);
    });
  }

  // =======================
  // HEART → FINAL
  // =======================
  if (afterYesHeart) {
    afterYesHeart.addEventListener("click", () => {
      closeScene(ticketScene);
      openScene(finalScene);

      // extra burst when heart is tapped
      spawnHeartsBurst(40);
    });
  }

  if (closeFinal) {
    closeFinal.addEventListener("click", () => {
      closeScene(finalScene);
    });
  }

  // =======================
  // HEART RAIN
  // =======================
  function spawnHeartsBurst(count = 28) {
    if (!heartRainHost) return;

    // keep performance stable
    if (heartRainHost.childElementCount > 160) {
      heartRainHost.innerHTML = "";
    }

    for (let i = 0; i < count; i++) {
      const h = document.createElement("span");
      h.className = "rainHeart";
      h.setAttribute("aria-hidden", "true");

      const size = rand(10, 22);
      const startX = rand(0, window.innerWidth);
      const drift = rand(-140, 140);
      const dur = rand(2200, 4200);

      h.style.left = `${startX}px`;
      h.style.width = `${size}px`;
      h.style.height = `${size}px`;
      h.style.setProperty("--drift", `${drift}px`);
      h.style.animationDuration = `${dur}ms`;

      // base heart (square rotated)
      h.style.background = "radial-gradient(circle at 30% 30%, #ff9aa9, #d61e2b)";
      h.style.transform = "rotate(45deg)";
      h.style.borderRadius = "4px";

      // two bumps using child circles
      const b1 = document.createElement("i");
      const b2 = document.createElement("i");
      b1.style.cssText = bumpStyle(size, -size / 2, 0);
      b2.style.cssText = bumpStyle(size, 0, -size / 2);
      h.appendChild(b1);
      h.appendChild(b2);

      heartRainHost.appendChild(h);

      setTimeout(() => h.remove(), dur + 300);
    }
  }

  function bumpStyle(size, left, top) {
    return `
      position:absolute;
      width:${size}px;
      height:${size}px;
      left:${left}px;
      top:${top}px;
      background:inherit;
      border-radius:50%;
      display:block;
    `;
  }
  /* Spawn floating hearts */
function spawnHearts(count = 25){
  const rain = document.getElementById("heartRain");

  for(let i=0;i<count;i++){
    const h = document.createElement("div");
    h.className = "heart";

    h.style.left = Math.random()*100 + "%";
    h.style.animationDuration = (6 + Math.random()*6) + "s";
    h.style.animationDelay = Math.random()*6 + "s";

    rain.appendChild(h);
  }
}

spawnHearts();
  function rand(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }
});
/* ---------- Nonstop falling petals ---------- */
(function startPetals(){
  const wrap = document.getElementById("petalRain");
  if(!wrap) return;

  function spawnPetal(){
    const p = document.createElement("div");
    p.className = "petal";

    const size = 10 + Math.random()*10; // 10-20px
    p.style.width = size + "px";
    p.style.height = (size * 0.7) + "px";

    p.style.left = (Math.random()*100) + "vw";
    p.style.animationDuration = (6 + Math.random()*7) + "s";
    p.style.animationDelay = (Math.random()*1.5) + "s";
    p.style.opacity = (0.55 + Math.random()*0.35).toFixed(2);

    wrap.appendChild(p);
    setTimeout(() => p.remove(), 15000);
  }

  // steady stream
  setInterval(spawnPetal, 220);
})();
/* ---------- Heart trail on click / tap ---------- */
(function heartTrail(){
  function popHeart(x, y){
    const h = document.createElement("div");
    h.className = "clickHeart";
    h.style.left = x + "px";
    h.style.top = y + "px";
    document.body.appendChild(h);
    setTimeout(() => h.remove(), 950);
  }

  // click
  document.addEventListener("click", (e) => {
    popHeart(e.clientX, e.clientY);
  });

  // touch (mobile)
  document.addEventListener("touchstart", (e) => {
    const t = e.touches && e.touches[0];
    if(t) popHeart(t.clientX, t.clientY);
  }, { passive:true });
})();
/* ---------- Start music on first click ---------- */
const music = document.getElementById("bgMusic");

function startMusic(){
  if(music){
    music.volume = 0.6; // adjust volume (0–1)
    music.play().catch(()=>{});
  }
  document.removeEventListener("click", startMusic);
}

document.addEventListener("click", startMusic);
music.volume = 0.3; // softer
music.volume = 1.0; // loud
const muteBtn = document.getElementById("muteBtn");

muteBtn.addEventListener("click", ()=>{
  music.muted = !music.muted;
  muteBtn.textContent = music.muted ? "🔇" : "🔊";
});