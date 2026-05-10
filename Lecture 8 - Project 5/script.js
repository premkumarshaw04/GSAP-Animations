function page1Animation(){
    var tl = gsap.timeline()

    tl.from("nav h1, nav h4, nav button",{
        y:-40,
        opacity:0,
        delay:0.5,
        duration:0.3,
        stagger:0.15
    })
    tl.from(".center_part1 h1", {
        x:-200,
        opacity:0,
        duration:0.4
    })
    tl.from(".center_part1 p",{
        x:-100,
        opacity:0,
        duration:0.4
    })
    tl.from(".center_part1 button",{
        opacity:0,
        duration:0.4
    })

    tl.from(".center_part2 img",{
        opacity:0,
        duration:0.5,
        x:200
    },"-=0.7") //Important: "-=0.5"
}
page1Animation()


gsap.from(".section1bottom img",{
    opacity:0,
    y:30,
    stagger:0.15,
    duration:0.6,
    scrollTrigger:{
        trigger:".section1bottom img",
        scroller:"body"
    }
})

function page2Animation(){
    var tl2 = gsap.timeline({
        scrollTrigger:{
            trigger:".section2",
            scroller:"body",
            start:"top 75%",
            end:"top -50",
            scrub:2
        }
    })
    tl2.from(".services",{
        y:30,
        opacity:0,
        duration:0.3
    })

    //line1 left and line1 right------
    tl2.from(".elem.line1.left",{ //we are targeting that entity which has .elem class, also has line1 class and has also class left
        x:-300,
        opacity:0,
        duration:1
    },"anim1") // because of "anim1", they will run together, we can pass any word instead of "anim1"
    tl2.from(".elem.line1.right",{
        x:300,
        opacity:0,
        duration:1
    },"anim1")
    //------------------------------------

    //line2 left and line2 right------
    tl2.from(".elem.line2.left",{
        x:-300,
        opacity:0,
        duration:1
    },"anim2")
    tl2.from(".elem.line2.right",{
        x:300,
        opacity:0,
        duration:1
    },"anim2")
    //------------------------------------

}

page2Animation()
