// Entrar no site
function enterSite(){
  const opening=document.getElementById("opening");
  const main=document.getElementById("mainContent");
  const tunnel=document.getElementById("tunnel");
  const music=document.getElementById("bgMusic");

  opening.style.display="none";
  tunnel.style.display="block";
  startTunnel();

  setTimeout(()=>{
    tunnel.style.display="none";
    main.style.display="block";
    startCinematicReveal();

    if(music){
      music.volume=0;
      music.play();
      let vol=0;
      const fade=setInterval(()=>{
        if(vol<0.4){vol+=0.02; music.volume=vol;}else clearInterval(fade);
      },200);
    }
  },3000);
}

// Tunnel 3D
function startTunnel(){
  const tunnel=document.getElementById("tunnel");
  tunnel.innerHTML="";
  for(let i=0;i<50;i++){
    const ring=document.createElement("div");
    ring.className="tunnel-ring";
    const speed=4-i*0.05;
    ring.style.animationDuration=speed+"s";
    ring.style.animationDelay=i*0.06+"s";
    ring.style.opacity=1-i*0.015;
    tunnel.appendChild(ring);
  }
}

// Reveal
function startCinematicReveal(){
  document.querySelectorAll(".reveal").forEach((el,index)=>{
    setTimeout(()=>{el.classList.add("active");}, index*400);
  });
}

// Partículas
function createParticles(){
  const container=document.getElementById("particles");
  if(!container)return;
  for(let i=0;i<40;i++){
    const p=document.createElement("div");
    p.className="particle";
    p.style.left=Math.random()*100+"vw";
    p.style.animationDuration=(6+Math.random()*6)+"s";
    p.style.animationDelay=Math.random()*5+"s";
    container.appendChild(p);
  }
}
window.addEventListener("load",createParticles);

// Objetos flutuantes
const wonderImages=[
  "imagens/card1.png",
  "imagens/card2.png",
  "imagens/whatch.png",
  "imagens/key.png",
  "imagens/teacup1.png",
  "imagens/teacup2.png"
];
function createWonderObject(){
  const container=document.getElementById("wonderland-objects");
  const img=document.createElement("img");
  img.src=wonderImages[Math.floor(Math.random()*wonderImages.length)];
  img.className="wonder-object";
  img.style.left=Math.random()*80+"vw";
  const size=30+Math.random()*50;
  img.style.width=size+"px";
  img.style.height="auto";
  const duration=10+Math.random()*10;
  img.style.animationDuration=duration+"s";
  container.appendChild(img);
  setTimeout(()=>{img.remove();},duration*1000);
}
setInterval(createWonderObject,1800);

// Contagem regressiva em bloco
function startCountdown(targetDateStr){
  const daysEl=document.getElementById("days");
  const hoursEl=document.getElementById("hours");
  const minutesEl=document.getElementById("minutes");
  const secondsEl=document.getElementById("seconds");
  const targetDate=new Date(targetDateStr).getTime();

  function updateCountdown(){
    const now=new Date().getTime();
    const distance=targetDate-now;
    if(distance<0){
      daysEl.innerHTML="00"; hoursEl.innerHTML="00"; minutesEl.innerHTML="00"; secondsEl.innerHTML="00";
      clearInterval(interval); return;
    }
    const days=Math.floor(distance/(1000*60*60*24));
    const hours=Math.floor((distance%(1000*60*60*24))/(1000*60*60));
    const minutes=Math.floor((distance%(1000*60*60))/(1000*60));
    const seconds=Math.floor((distance%(1000*60))/1000);

    daysEl.innerHTML=days.toString().padStart(2,'0');
    hoursEl.innerHTML=hours.toString().padStart(2,'0');
    minutesEl.innerHTML=minutes.toString().padStart(2,'0');
    secondsEl.innerHTML=seconds.toString().padStart(2,'0');
  }

  updateCountdown();
  const interval=setInterval(updateCountdown,1000);
}

// Inicializa contagem para 24 de Outubro
window.addEventListener("load",()=>{ startCountdown("2026-10-24T00:00:00"); });