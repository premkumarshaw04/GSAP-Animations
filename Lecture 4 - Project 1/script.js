var main = document.querySelector("#main")
var cursor = document.querySelector("#cursor")
var imageDiv = document.querySelector("#image")

main.addEventListener("mousemove", function(dets){
    gsap.to(cursor, {
        x:dets.x,
        y:dets.y,
        duration:0.6
        // ease:"back.out" //gsap easing
    })
})

//dets is an object
//dets parameter will represent mouse events
//dets value depends on events like click, mousemove etc.

imageDiv.addEventListener("mouseenter", function(){
    cursor.innerHTML = "View more"
    gsap.to(cursor,{
        scale:4,
        backgroundColor:"#ffffff8a"
    })
})
imageDiv.addEventListener("mouseleave",function(){
    cursor.innerHTML = ""
    gsap.to(cursor,{
        scale:1,
        backgroundColor:"#fff"
    })
})
