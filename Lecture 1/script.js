// gsap.to("#box1", {
//     x:1200,
//     duration:2, //it will take 2 secs to animate
//     delay:1 //at the interval of 1 sec
// })

// gsap.to("#box2", {
//     x:500,
//     y:500,
//     duration:2,
//     delay:1
// })

// ----------------------------------------

//Initial to final position
// gsap.to("#box1", { 
//     x:1200,
//     duration:2,
//     delay:1
// })

//final to initial position
// gsap.from("#box2",{
//     x:1200,
//     duration:2,
//     delay:1
// })

// ----------------------------------------

// gsap.to("#box1",{
//     x:1200,
//     duration:2,
//     delay:1,
//     rotate:360,

//     //for using css properties, we have to use Camel case
//     backgroundColor: "blue",  //we need to write strings in double coats
//     borderRadius: "50%" // "%"" is a special char, and it needs to be written in double coats
// })

// ----------------------------------------

// gsap.from("h1", {
//     opacity:0, //final is 0, and it will come to opacity 1, because of from
//     y:20,
//     duration:2,
//     delay:1,
//     stagger: 0.3 //0.3 is time(second) //it will used to run all the properties for all the h1, one by one
// })

// ----------------------------------------

// gsap.to("#box", {
//     x:1200,
//     duration:1 ,
//     delay:1,
//     rotate:360,

//     // repeat:1, //it will run two times, by default one time and repeat for one time
//     repeat: -1, //now it will run for infinite times

//     yoyo: true //now it will run from initial and comeback from final
// })

// ----------------------------------------
// GSAP timeline

//here we are manually calculating the duration and timelines 
// gsap.to("#box1", {
//     x:1500,
//     rotate:360,
//     duration:1.5,
//     delay:1
// })
// gsap.to("#box2", {
//     x:1500,
//     backgroundColor:"yellow",
//     duration:1.5,
//     delay:2.5 //we want that first box1 will run then box2 will start moving
// })
// gsap.to("#box3", {
//     x:1500,
//     scale:0.5,
//     borderRadius:"50%",
//     duration:1.5,
//     delay:4
// })

//now we will use timeline
// var tl = gsap.timeline()

// tl.to("#box1", {
//     x:1500,
//     rotate:360,
//     duration:1.5,
//     delay:1
// })

// tl.to("#box2", {
//     x:1500,
//     duration:1.5,
//     // delay:1 //now we dont have to add delay, because we are in timeline and all things will run in sync.
// })
// tl.to("#box3", {
//     x:1500,
//     duration:1.5,
//     // delay:1 //now we dont have to add delay, because we are in timeline and all things will run in sync.
// })
// ----------------------------------------

var tl = gsap.timeline()

tl.from("h2",{
    y:-20, //by using -20 we can move from top to bottom
    opacity:0,
    duration:1,
    delay:0.5
})

tl.from("h4",{
    y:-20,
    opacity:0,
    duration:1,
    // delay:0.5
    stagger: 0.3
})

tl.from("h1", {
    y:20,
    opacity:0,
    duration:0.5,
    scale:0.2
})


