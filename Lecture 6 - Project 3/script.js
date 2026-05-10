function breakTheText() {
    var h1 = document.querySelector("h1")
    var h1Text = h1.textContent

    //we will split the string: sheryians
    var splittedText = h1Text.split("") //the splitted letters will come in the form of Array elements
    var halfValue = splittedText.length/2 //4.5

    var clutter = "" //by using (empty string) "", undefined will not come in output

    splittedText.forEach(function(elem, idx){ //elem will represent every single element of the [Array: sheryians] 
        if(idx < halfValue){
            clutter = clutter + `<span class="firstPart">${elem}</span>`
        }
        else{
            clutter = clutter + `<span class="secondPart">${elem}</span>`
        }
    })

    h1.innerHTML = clutter
}

breakTheText()

// gsap.from("h1 span", {
//     y:50,
//     opacity:0, //Opacity will come from 0 to 1
//     duration:0.8,
//     delay:0.5,
//     stagger:-0.15 //it will apply animation one by one on each element || becuase of "-0.15" it will run in reverse
// })


// targetting class(firstPart) under h1 
gsap.from("h1 .firstPart", {
    y:80,
    duration:0.6,
    delay:0.5,
    stagger:0.15,
    opacity:0
})

// targetting class(secondPart) under h1 
gsap.from("h1 .secondPart", {
    y:80,
    duration:0.6,
    delay:0.5,
    stagger:-0.15, //Now animaation will run in reverse for secondPart | Important
    opacity:0
})