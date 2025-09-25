const burger=document.querySelector(".burger");
const menu=document.querySelector("nav ul");
burger.addEventListener("click",()=>
{
   setTimeout(() => {
    burger.classList.toggle("transform");
     menu.classList.toggle("visible");
   }, 50);
})

const liens=document.querySelectorAll("nav ul li a");
liens.forEach(lien=>
{
 lien.addEventListener("click",()=>
{
    liens.forEach(lien1=>{
      lien1.classList.remove("active");
    })
    lien.classList.add("active")
})
}
);
const sections=document.querySelectorAll("main section");
/*pageYoffset represente la distance entre le haut de la page et la partie visible de la fenetre windows*/
/*offsetTop te donne la position verticale de la section par rapport au haut de la page
offsetHeight te donne la hauteur totale d'un bloc y compris les paddings les bordures mais pas les marges          */
window.addEventListener("scroll",()=>
{
  sections.forEach(section=>{
   const hauteur_Section_par_rapport_haut_de_la_page = section.offsetTop;
   if(pageYOffset >= hauteur_Section_par_rapport_haut_de_la_page){
     let attribut_id_section=section.getAttribute("id");
     liens.forEach(lien=>{
      let id=lien.getAttribute("href");
      if(id=="#"+attribut_id_section){
          liens.forEach(lien1=>{
      lien1.classList.remove("active");
    })
         lien.classList.add("active");
      }
     })
   }
  })
})