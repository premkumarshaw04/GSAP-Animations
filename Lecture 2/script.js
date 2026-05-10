// gsap.from("#page1 #box",{ //box which is in page 1
//     scale:0,
//     duartion:2,
//     delay:1,
//     rotate:360
// })

// gsap.from("#page2 #box",{ //box which is in page 2
//     scale:0,
//     duartion:2,
//     rotate:360,

//     // scrollTrigger:"#page2 #box" //this is the shortest way

//     //Recommended way
//     scrollTrigger:{
//         //scrollTrigger specific properties
//         trigger: "#page2 #box",//starting point of my Animation
//         scroller: "body", //Mostly body is written in scroller
//         markers:true,
//         start:"top 60%"

//     }
// })

// gsap.from("#page3 #box",{ //box which is in page 3 
//     scale:0,
//     duartion:2,
//     delay:1,
//     rotate:360
// })

//----------------------------------------------
// gsap.from("#page2 h1", {
//     opacity:0,
//     duration:2,
//     x:500,
//     scrollTrigger:{
//         trigger:"#page2 h1",
//         scroller:"body",
//         markers:true,
//         start:"top 50%"
//     }
// })

// gsap.from("#page2 h2", {
//     opacity:0,
//     duration:2,
//     x:-500,
//     scrollTrigger:{
//         trigger:"#page2 h2",
//         scroller:"body",
//         markers:true,
//         start:"top 50%"
//     }
// })
//----------------------------------------------

// gsap.from("page2, #box", {
//     scale: 0,
//     opacity:0,
//     rotate:720,
//     duration:1,
//     scrollTrigger:{
//         trigger:"#page2 #box", //box of page2 is the trigger point
//         scroller: "body",
//         markers: true,
//         start:"top 60%",
//         end:"top 30%",
//         // scrub:true //But it will be rough
//         scrub:2, //Now it will be smooty, smoothness will depend on the numbers
//         pin:true

//     }
// })

//----------------------------------------------
gsap.to("#page2 h1", {
    transform:"translateX(-150%)", //the h1 content will move behind 
    scrollTrigger:{
        trigger:"#page2", //whenever we will use pin property, we will trigger the parent which is page2, this is rule
        scroller:"body",
        markers:true,
        start:"top 0%",
        end:"top -100%", //above the 0% of the screen
        scrub:2,
        pin:true //Now the page(animation) will be stoped and move according to the scroll
    }
})
