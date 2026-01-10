var content=document.querySelector("nav .content")
var menu=document.querySelector("nav .tog h5")
menu.addEventListener("click",function(){
    content.classList.toggle("open")
})