var menu = document.querySelector("#nav i")
var closeIcon = document.querySelector("#full i")

// Timeline starts here 
var tl = gsap.timeline()

tl.to("#full", { //the full is already at -40%, so we have to take it to 0, so we will use to
    right:0,
    duration:0.5
})
tl.from("#full h4",{
    x:150,
    duration:0.6,
    stagger:0.2,
    opacity:0 //the h4s will come from 0 opacity to 1 opacity
})

tl.from("#full i",{
    opacity:0
})
// Timeline ends here 

tl.pause() //it means our timeline is now paused

menu.addEventListener("click",function(){
    tl.play() //Now our timeline will be played
})

closeIcon.addEventListener("click",function(){
    tl.reverse() //It will reverse the timeline and all items will go its initial place
})