(function(){
var b=document.querySelector('.menu-toggle'),m=document.getElementById('mobilemenu');
if(b&&m){b.addEventListener('click',function(){var o=m.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');b.textContent=o?'Close':'Menu';});}
var drops=document.querySelectorAll('.has-drop');
drops.forEach(function(d){var a=d.querySelector('a');d.addEventListener('focusin',function(){d.classList.add('open')});d.addEventListener('focusout',function(e){if(!d.contains(e.relatedTarget))d.classList.remove('open')});});
})();
