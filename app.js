
console.log('Mintrey City Loaded');

window.addEventListener('scroll',()=>{
document.querySelector('nav').classList.toggle('active',window.scrollY > 50);
});
