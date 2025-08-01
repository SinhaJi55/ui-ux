function locomotiveAnimation() {
  gsap.registerPlugin(ScrollTrigger);

  const locoScroll = new LocomotiveScroll({
      el: document.querySelector("#main"),
      smooth: true,

      // for tablet smooth
      tablet: { smooth: true },

      // for mobile
      smartphone: { smooth: true }
  });
  locoScroll.on("scroll", ScrollTrigger.update);

  ScrollTrigger.scrollerProxy("#main", {
      scrollTop(value) {
          return arguments.length
              ? locoScroll.scrollTo(value, 0, 0)
              : locoScroll.scroll.instance.scroll.y;
      },
      getBoundingClientRect() {
          return {
              top: 0,
              left: 0,
              width: window.innerWidth,
              height: window.innerHeight
          };
      }
  });

  ScrollTrigger.addEventListener("refresh", () => locoScroll.update());

  ScrollTrigger.refresh();
}

function loadingAnimation() {

  var tl = gsap.timeline()
  tl.from("body", {
      opacity: 0,
      duration: 0.2,
      delay: 0.2
  })
  tl.from("body", {
      transform: "scaleX(0.7) scaleY(0.2) translateY(80%)",
      borderRadius: "150px",
      duration: 2,
      ease: "expo.out"
  })
  tl.from("nav", {
      opacity: 0,
      delay: -0.2
  })
  tl.from("#body h1, body p, #body div", {
      opacity: 0,
      duration: 0.5,
      stagger: 0.2
  })
}

function navAnimation() {
  var nav = document.querySelector("nav");
  nav.addEventListener("mouseenter", function () {
    let t = gsap.timeline();
    t.to("#nav-bottom", {
      height: "21vh",
      duration: 0.5,
    });
    t.to(".navpart2 h5", {
      display: "block",
      duration: 0.1,
    });
    t.to(".navpart2 h5 span", {
      y: 0,

      stagger: {
        amount: 0.5,
      },
    });
  });

  nav.addEventListener("mouseleave", function () {
    let t1 = gsap.timeline();

    t1.to(".navpart2 h5 span", {
      y: 25,
      stagger: {
        amount: 0.2,
      },
    });
    t1.to(".navpart2 h5", {
      display: "none",
      duration: 0.1,
    });

    t1.to("#nav-bottom", {
      height: 0,
      duration: 0.2,
    });
  });
}

function page2kaanimation() {
  var rightele = document.querySelectorAll(".right-element");
  rightele.forEach(function (elem) {
    elem.addEventListener("mouseenter", function () {
      gsap.to(elem.childNodes[3], {
        opacity: 1,
        scale: 1,
      });
    });

    elem.addEventListener("mouseleave", function () {
      gsap.to(elem.childNodes[3], {
        opacity: 0,
        scale: 0,
      });
    });

    elem.addEventListener("mousemove", function (dets) {
      gsap.to(elem.childNodes[3], {
        x: dets.x - elem.getBoundingClientRect().x - 90,
        y: dets.y - elem.getBoundingClientRect().y - 215,
      });
    });
  });
}
function videoanimation() {
  var page3center = document.querySelector(".page3icon");
  var video = document.querySelector(".page3 video");

  page3center.addEventListener("click", function () {
    video.play();
    gsap.to(video, {
      transform: "scaleX(1) scaleY(1)",
      opacity: 1,
      borderRadius: 0,
    });
  });
  video.addEventListener("click", function () {
    video.pause();
    gsap.to(video, {
      transform: "scaleX(0) scaleY(0)",
      opacity: 0,
      borderRadius: "30px",
    });
  });
  var sections = document.querySelectorAll(".section-right");
  sections.forEach(function (elem) {
    elem.addEventListener("mouseenter", function () {
      elem.childNodes[3].style.opacity = 1;
      elem.childNodes[3].play();
    });
    elem.addEventListener("mouseleave", function () {
      elem.childNodes[3].style.opacity = 0;
      elem.childNodes[3].load();
    });
  });
}

// loadingAnimation();
navAnimation();
page2kaanimation();
videoanimation();
function page6animation() {
  gsap.from(".btn6-part2 h4", {
    x: 0,
    duration: 1,

    scrollTrigger: {
      trigger: ".btn6-part2",
      scroller: "body",

      start: "top 80%",
      end: "top -80%",
      scrub: true,
    },
  });
}
page6animation();

