if('IntersectionObserver' in window){document.documentElement.classList.add('js');
const o=new IntersectionObserver(a=>a.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');o.unobserve(e.target)}}));
document.querySelectorAll('.rv2').forEach(e=>o.observe(e));}
