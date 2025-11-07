// const scroll = new LocomotiveScroll({
//   el: document.querySelector(""),
//   smooth: true
// });
  
gsap.to(".nav", {
    // y:-150,
    
     
    backgroundColor:"black",
    duration:.5,
    height:'100px',
 scrollTrigger:{
    trigger:'.nav',
    scroller:'body',
   //  markers:true,
    start:"top -10%"
  
 }

   
})
 
gsap.to(".main", {
    // y:-150,
    
     
    backgroundColor:"black",
    duration:1,
   //  minHeight:'100vh',
 scrollTrigger:{
    trigger:'.main',
    scroller:'body',
    markers:true,
    start:"top -25%",
    end:'top -70%',
    scrub:2,
  
 }

   
})

  
// gsap.to('.video video', {
//     // y:-150,
   
    
//     duration:.02,
//      opaccity:0,
//     backgroundColor:"black",
//     duration:2,
//     minHeight:'100vh',
//  scrollTrigger:{
   
//     trigger:'.video video',
//     scroller:'body',
//     markers:true,
//     start:"top -10%",
//     end:'bottom 5%',
//     scrub:1,
  


//  }

   
// })



gsap.to(" .image2 img", {
    // y:-150,
    
     
     x:-122,
     y:-125,
   //   y:50,
    duration:1,
   //  minHeight:'100vh',
 scrollTrigger:{
    trigger:' .image2 img',
    scroller:'body',
    markers:true,
    start:"top 150%",
    end:'top 88%',
    scrub:2,
  
 }

   
})
gsap.to(" .image1 img", {
    // y:-150,
    
     
     x:95,
     y:115,
   //   y:50,
    duration:.5,
   //  minHeight:'100vh',
 scrollTrigger:{
    trigger:' .image1 img',
    scroller:'body',
    markers:true,
    start:"top 80%",
    end:'top 30%',
    scrub:2,
  
 }

   
})