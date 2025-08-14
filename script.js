function locomotiveAnimation(){
  gsap.registerPlugin(ScrollTrigger);

// Using Locomotive Scroll from Locomotive https://github.com/locomotivemtl/locomotive-scroll

const locoScroll = new LocomotiveScroll({
  el: document.querySelector("#main"),
  smooth: true
});
// each time Locomotive Scroll updates, tell ScrollTrigger to update too (sync positioning)
locoScroll.on("scroll", ScrollTrigger.update);

// tell ScrollTrigger to use these proxy methods for the "#main" element since Locomotive Scroll is hijacking things
ScrollTrigger.scrollerProxy("#main", {
  scrollTop(value) {
    return arguments.length ? locoScroll.scrollTo(value, 0, 0) : locoScroll.scroll.instance.scroll.y;
  }, // we don't have to define a scrollLeft because we're only scrolling vertically.
  getBoundingClientRect() {
    return {top: 0, left: 0, width: window.innerWidth, height: window.innerHeight};
  },
  // LocomotiveScroll handles things completely differently on mobile devices - it doesn't even transform the container at all! So to get the correct behavior and avoid jitters, we should pin things with position: fixed on mobile. We sense it by checking to see if there's a transform applied to the container (the LocomotiveScroll-controlled element).
  pinType: document.querySelector("#main").style.transform ? "transform" : "fixed"
});



// each time the window updates, we should refresh ScrollTrigger and then update LocomotiveScroll. 
ScrollTrigger.addEventListener("refresh", () => locoScroll.update());

// after everything is set up, refresh() ScrollTrigger and update LocomotiveScroll because padding may have been added for pinning, etc.
ScrollTrigger.refresh();

}

function loadingAnimation(){
  var load=document.querySelector("#loader")
  load.style.overflow="hidden"
  var tl = gsap.timeline();
tl.from(".line h1", {
  y: 160,
  stagger: 0.2,
  duration: 0.6,
  delay: 0.5,
});
tl.from(".line h2", {
  y: 160,
  stagger: 0.2,
  duration: 0.6,
  delay: -0.6,
});
tl.from("#countLine", {
  opacity:0,
  onStart: function () {
    var h5Timer = document.querySelector("#countLine h5");
    var grow = 0;
    setInterval(function () {
      if (grow < 100) {
        h5Timer.innerHTML = grow++;
      } else {
        h5Timer.innerHTML = grow;
      }
    }, 30);
  },
});

tl.to(".line,#remark", {
  opacity: 0,
  duration: 0.5,
  delay: 3.3,
});

tl.to("#loader", {
  // opacity: 0,
  zIndex:0,
  duration: 0.5,
  delay: 0.3,
});

tl.from("#page1",{
  y:1000,
  duration:0.5,
  ease:Power4
})
tl.from("#nav",{
  opacity:0
})

tl.from(".lineUp h4,h3",{
   y: 120,
  stagger: 0.1,
  duration: 0.4,
  delay: -0.4,
})
tl.from("#line1 h5",{
  opacity:0,
},"-=1.3");

// tl.from("#heading h4,h1",{
//   y:120,
//   duration:0.4
// })
// tl.from("#partition-line",{
//   x:200,
//   duration:0.3
// })

}

function cursorAnimation(){
  document.addEventListener("mousemove",function(dets){
  // console.log(dets.x)
  gsap.to("#crsr",{
    left:dets.x,
    top:dets.y
  })
})

Shery.makeMagnet("#side h4,#menubar img");

}

 document.addEventListener("mousemove",function(dets){
  // console.log(dets.x)
  gsap.to("#video-crsr",{
    left:dets.x,
    top:dets.y
  })
})





locomotiveAnimation();
loadingAnimation()
cursorAnimation();





// var tl1=gsap.timeline();
// tl1.from(".lineUp",{
//   y:150,
//   stagger:0.2,
//   duration:0.5,
//   delay:0.5
// })