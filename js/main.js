
// Simple JS for mobile nav toggling
document.addEventListener('DOMContentLoaded', function(){
  const btn = document.getElementById('menuBtn');
  const nav = document.getElementById('navlinks');
  if(btn && nav){
    btn.addEventListener('click', ()=>{
      nav.classList.toggle('open');
    });
  }
});
