let sliderNum = document.querySelector('.slider-num');
let prev =document.querySelector('.prev')
let btnNext =document.querySelector('.controls .next')
let indicators =document.querySelector('.indicators');
let images = document.querySelectorAll('.slider-info img');
let currentIndex =0;
prev.classList.add('finished');




btnNext.addEventListener('click' , ()=>{
    theNextImage(images);
    // prev.classList.remove('finished')
})
prev.addEventListener('click' , ()=>{
    thePrevImage(images);
})



    images.forEach((img , index) =>{
        for(let i = 0 ; i<images.length ; i++){
            if(currentIndex ===index){
            sliderNum.innerHTML = `Slider #${index + 1}`
            images[i].classList.add('active')
        }else{
            images[i].classList.remove('active');
        }

        if(i===0){
            images[i].classList.add('active')
        }
        }
    })



function theNextImage(imgs) {
    if(currentIndex<(imgs.length) - 1){
        currentIndex++;
        prev.classList.remove('finished')
        images.forEach((img , index) =>{
        if(currentIndex ===index){
            sliderNum.innerHTML = `Slider #${currentIndex + 1}`
            images[currentIndex].classList.add('active');
            console.log(currentIndex)
        }else{
            img.classList.remove('active');
        }
        if(currentIndex === (imgs.length) - 1){
            btnNext.classList.add('finished');
        }
        
    })
    spans()
}
}




function thePrevImage(imgs){
    if(currentIndex>0){
                    currentIndex--;
                    btnNext.classList.remove('finished')
            console.log(currentIndex)
            images.forEach((img , index) =>{
                if(currentIndex ===index){
                    images[currentIndex].classList.add('active');
                    sliderNum.innerHTML = `Slider #${currentIndex + 1}`
                }else{
                    img.classList.remove('active');
                }
                if(currentIndex ===0){
            prev.classList.add('finished');
        }

    })
    }
    spans()  
}

for(let i=0 ; i<images.length ; i++){
    let span =document.createElement('span');
    span.appendChild(document.createTextNode((i + 1)));
    span.className ='the-span';
    indicators.appendChild(span);
    if(i ===0){
        span.classList.add('active')
    }
}

let theSpans = document.querySelectorAll('.the-span');
function spans(){
    console.log(currentIndex)
    theSpans.forEach((span , index) =>{
        if(index ===currentIndex){
            span.classList.add('active')
        }else{
            theSpans[index].classList.remove('active')
        }
    })
    
}

indicators.addEventListener("click", (e) => {
    if (!e.target.classList.contains("the-span")) return;

    const index = Array.from(theSpans).indexOf(e.target);

    currentIndex = index;

    
    images.forEach((img, i) => {
        img.classList.toggle("active", i === currentIndex);
    });

    
    sliderNum.innerHTML = `Slider #${currentIndex + 1}`;

    
    spans();


    prev.classList.toggle("finished", currentIndex === 0);
    btnNext.classList.toggle("finished", currentIndex === images.length - 1);
});