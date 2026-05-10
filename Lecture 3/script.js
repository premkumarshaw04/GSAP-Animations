var path = `M 10 100 Q 500 100 990 100`

var finalPath = `M 10 100 Q 500 100 990 100`

var string = document.querySelector("#string") // we are targeting the string

// string.addEventListener("mouseenter",function(){
//     console.log("entered")
// })
// string.addEventListener("mouseleave",function(){
//     console.log("leaved")
// })

//whenever mouse will move on path value of string the below alteration will be performed according to x and y axis
string.addEventListener("mousemove",function(dets){
    path = `M 10 100 Q ${dets.x} ${dets.y} 990 100` //changing the path values via y-axis{dets.y} and x-axis{dets.x}

    //targeting path variable of svg tag
    gsap.to("svg path",{
        //we are changing the attributes of path varaible
        attr: {d:path},
        duration:0.2,
        ease:"power3.out" // gsap easing website
    })
})

// we want after leaving the string, the string should go to its final position
string.addEventListener("mouseleave", function(){
    gsap.to("svg path", {
        attr:{d:finalPath},
        duration:1.5,
        ease:"elastic.out(1,0.2)"
    })
})