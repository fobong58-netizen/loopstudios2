
let clickme = document.getElementById("menu")
let close = document.getElementById("close")
let show = document.getElementById("show");

clickme.addEventListener( "click", function(){
    show.style.display = "block";
})

close.addEventListener("click", function(){
   show.style.display = "none"; 
})
