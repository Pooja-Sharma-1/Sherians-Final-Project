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
  // delay:-0.4,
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

tl.to("#loader", {
  opacity: 0,
  duration: 0.4,
  delay: 3.3,
});

tl.from("page1",{
  y:1500,
  duration:1,
  delay:1,
  opacity:0

})
tl.to("#loader",{
  display:none
})
