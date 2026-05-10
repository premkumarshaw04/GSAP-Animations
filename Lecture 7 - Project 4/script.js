function marqueAnimation(){

    window.addEventListener("wheel",function(dets){ //dets will represent the events performed on the window
        if(dets.deltaY > 0){
            gsap.to(".marque",{
                transform:'translateX(-200%)',
                duration:4,
                repeat:-1, //the same animation will run infinitely
                ease:"none" //It will not change the speed(stuck) at the time of running the animation
            })

            gsap.to(".marque img",{
                rotate:180
            })
        }
        else{
            gsap.to(".marque",{
                transform:'translateX(0%)',
                duration:4,
                repeat:-1, //the same animation will run infinitely
                ease:"none" //It will not change the speed(stuck) at the time of running the animation
            })

            gsap.to(".marque img",{
                rotate:0
            })
        }
    })

}

marqueAnimation() //function call