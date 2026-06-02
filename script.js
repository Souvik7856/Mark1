function openFetures(){
    var allElems =document.querySelectorAll(".elem");
    var fullElemsPage = document.querySelectorAll(".fullElem");
    var allfullElemsBackbtn = document.querySelectorAll(".fullElem .back"); 
    allElems.forEach(function(elem){
    elem.addEventListener("click", function(){
        fullElemsPage[elem.id].style.display = "block";
        
    })
})

allfullElemsBackbtn.forEach(function(back,index){
    back.addEventListener("click", function(){
        //console.log(back.id);
        fullElemsPage[index].style.display = "none";
        
    })
})
}
openFetures();