(function(){
var d=document,r=d.documentElement;r.className+=' js';
var dr=d.getElementById('mobdrawer'),ov=d.getElementById('mobover'),hb=d.getElementById('hamburger');
function open(){dr.classList.add('open');ov.classList.add('open');hb.setAttribute('aria-expanded','true');r.style.overflow='hidden';}
function close(){dr.classList.remove('open');ov.classList.remove('open');hb.setAttribute('aria-expanded','false');r.style.overflow='';}
if(hb&&dr&&ov){
hb.addEventListener('click',open);ov.addEventListener('click',close);
var c=d.getElementById('mobclose');if(c)c.addEventListener('click',close);
dr.addEventListener('click',function(e){if(e.target.tagName==='A')close();});
d.addEventListener('keydown',function(e){if(e.key==='Escape')close();});
window.matchMedia('(min-width:769px)').addEventListener('change',function(m){if(m.matches)close();});
}
d.querySelectorAll('.faq-q').forEach(function(b){
b.addEventListener('click',function(){
var a=b.nextElementSibling,o=b.getAttribute('aria-expanded')==='true';
b.setAttribute('aria-expanded',o?'false':'true');
a.style.maxHeight=o?'0px':a.scrollHeight+'px';
});
});
})();
