gsap.to('.parallox-icon',{
    x:'70vw',
    y:'60vh',
    scale:1.15,
    rotate:360,
    scrollTrigger:{
        trigger:'.parallox-icon',
        start:'top top',
        end:'bottom bottom',
        scrub:2.5
    }
})
gsap.from('.card-section .card-container .card',{
    y:80,
    stagger:0.25,
    scrollTrigger:{
        trigger:'.card-section .card-container .card',
        scroller:'.card-section',
        start:'top top'
    }
})