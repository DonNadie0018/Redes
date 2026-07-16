/*======================================
      DON NADIE - SCRIPT
======================================*/

/*=============================
      DATOS
=============================*/

const EPIC_ID = "DonNadie0018";
const STEAM_CODE = "1170842605";
const VALORANT_ID = "Juanito愛#SHARK";
const DISCORD_USER = "donnadie0018";
const FREEFIRE_ID = "337627434";



/*=============================
      ELEMENTOS
=============================*/

const gaming = document.getElementById("gaming");
const social = document.getElementById("social");

const card = document.getElementById("card");

const toast = document.getElementById("toast");

/*=============================
      CAMBIO DE TARJETAS
=============================*/

function showSocial(){

    gaming.classList.remove("active");

    social.classList.add("active");

}

function showGaming(){

    social.classList.remove("active");

    gaming.classList.add("active");

}

/*=============================
      COPIAR
=============================*/

function copy(text,message){

    navigator.clipboard.writeText(text)

    .then(()=>{

        showToast(message);

    })

    .catch(()=>{

        showToast("No se pudo copiar");

    });

}

function copyEpic(){

    copy(EPIC_ID,"🎮 Epic Games copiado");

}

function copySteam(){

    copy(STEAM_CODE,"🕹 Steam copiado");

}

function copyValorant(){

    copy(VALORANT_ID,"🎯 Riot ID copiado");

}

function copyDiscord(){

    copy(DISCORD_USER,"💬 Discord copiado");

}

function copyFreeFire(){
  copy(FREEFIRE_ID, "🔥 Vamos a jugar, Id copiada")
}

/*=============================
      TOAST
=============================*/

function showToast(text){

    toast.innerHTML=text;

    toast.classList.add("show");

    clearTimeout(toast.timer);

    toast.timer=setTimeout(()=>{

        toast.classList.remove("show");

    },2200);

}

/*=============================
      EFECTO 3D
=============================*/

card.addEventListener("mousemove",(e)=>{

    const rect=card.getBoundingClientRect();

    const x=e.clientX-rect.left;

    const y=e.clientY-rect.top;

    const centerX=rect.width/2;

    const centerY=rect.height/2;

    const rotateX=((y-centerY)/22);

    const rotateY=((centerX-x)/22);

    card.style.transform=

    `perspective(1000px)
     rotateX(${rotateX}deg)
     rotateY(${rotateY}deg)
     translateY(-6px)`;

});

card.addEventListener("mouseleave",()=>{

    card.style.transform=

    "perspective(1000px) rotateX(0) rotateY(0)";

});

/*=============================
      BRILLO
=============================*/

card.addEventListener("mousemove",(e)=>{

    const rect=card.getBoundingClientRect();

    const x=((e.clientX-rect.left)/rect.width)*100;

    const y=((e.clientY-rect.top)/rect.height)*100;

    card.style.background=

`radial-gradient(circle at ${x}% ${y}%,
rgba(33,212,253,.18),
rgba(15,20,35,.65) 55%)`;

});

card.addEventListener("mouseleave",()=>{

    card.style.background="";

});

/*=============================
      ENTRADA
=============================*/

window.addEventListener("load",()=>{

    card.animate(

    [

        {

            opacity:0,

            transform:"translateY(60px) scale(.85)"

        },

        {

            opacity:1,

            transform:"translateY(0) scale(1)"

        }

    ],

    {

        duration:900,

        easing:"ease-out"

    }

    );

});

/*=============================
      EFECTO RIPPLE
=============================*/

document.querySelectorAll("button").forEach(btn=>{

    btn.addEventListener("click",function(e){

        const ripple=document.createElement("span");

        ripple.className="ripple";

        this.appendChild(ripple);

        const rect=this.getBoundingClientRect();

        ripple.style.left=(e.clientX-rect.left)+"px";

        ripple.style.top=(e.clientY-rect.top)+"px";

        setTimeout(()=>{

            ripple.remove();

        },600);

    });

});