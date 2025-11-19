// ===== Typing animation =====

var typed = new Typed(".typing", {
  strings: ["", "Fullstack developer", "Intern", "Student"],
  typeSpeed: 100,
  BackSpeed: 80,
  loop: true
})

// function darkmode() {
//  var body= document.body;
// var icon=document.getElementById("darkmode-icon");

//  if (body.classList.toggle("dark-mode")) {
//     icon.classList.remove("fa-cloud-moon");
//     icon.classList.add("fa-sun");
//  }
//  else{
//     icon.classList.remove("fa-sun");
//     icon.classList.add("fa-cloud-moon");
//  }
// }

//navmenu
const toggle = document.getElementById('nav-toggle');
const menu = document.getElementById('nav-menu');

toggle.addEventListener('click', () => {
  menu.classList.toggle('show-menu');
});

const close = document.getElementById('nav-close');

close.addEventListener('click', () => {
  menu.classList.remove('show-menu');
});


//=====hidden theame open 

// function toggleThemeSettings() {
//   var themePanel = document.getElementById('change_theame');
//   (themePanel.style.display === 'none' || themePanel.style.display === '') ? themePanel.style.display = 'block' : themePanel.style.display = 'none';
// }

// // Function to change the value of a CSS variable
// function changeCSSVariable(variable, value) {
//   document.documentElement.style.setProperty(variable, value);
// }

// // Function to toggle the theme settings bar visibility
// function toggleThemeSettings() {
//   var themeBar = document.getElementById('theme-settings-bar');
//   themeBar.classList.toggle('active');
// }

// // Theme change functions
// function bluetheame() {
//   changeCSSVariable('--first-color', 'hsl(var(--hue-color), 89%, 60%)');
//   changeCSSVariable('--second-color', ' hsl(var(--hue-color), 76%, 60%)');
// }

// function redtheame() {
//   changeCSSVariable('--first-color', 'red');
//   changeCSSVariable('--second-color', 'lightcoral');
// }

// function purpletheame() {
//   changeCSSVariable('--first-color', 'purple');
//   changeCSSVariable('--second-color', '#9867C6');
// }

// function greentheame() {
//   changeCSSVariable('--first-color', 'green');
//   changeCSSVariable('--second-color', '#00563F');
// }



// skill

const aboutTabs = document.querySelectorAll('.qualification_button');
const aboutContents = document.querySelectorAll('[data-content]');

aboutTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    const target = document.querySelector(tab.dataset.target);

    aboutContents.forEach(content => {
      content.classList.remove('about_active');
    });

    target.classList.add('about_active');
    aboutTabs.forEach(t => {
      t.classList.remove('qualification_active');
    });

    tab.classList.add('qualification_active');
  });
});

//acriv skill button
const skillTabs = document.querySelectorAll('.skills__button');
const skillContents = document.querySelectorAll('[data-content]');

skillTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    const target = document.querySelector(tab.dataset.target);

    skillContents.forEach(content => {
      content.classList.remove('front_active');
    });

    target.classList.add('front_active');

    skillTabs.forEach(btn => {
      btn.classList.remove('skill_active');
    });

    tab.classList.add('skill_active');
  });
});

// =====photo move=====

let constrain = 90;
let mouseOverContainer = document.getElementById("ex1");
let ex1Layer = document.getElementById("ex1-layer");

let pos1 = 0, pos2 = 0, pos3 = 0, pos4 = 0;

ex1Layer.onmousedown = dragMouseDown;

function dragMouseDown(e) {
  e = e || window.event;
  e.preventDefault();
  pos3 = e.clientX;
  pos4 = e.clientY;
  document.onmouseup = closeDragElement;
  document.onmousemove = elementDrag;
}

function elementDrag(e) {
  e = e || window.event;
  e.preventDefault();

  pos1 = pos3 - e.clientX;
  pos2 = pos4 - e.clientY;
  pos3 = e.clientX;
  pos4 = e.clientY;
  if (e.target == ex1Layer) {
    e.target.style.top = (e.target.offsetTop - pos2) + "px";
    e.target.style.left = (e.target.offsetLeft - pos1) + "px";
  }
}
function closeDragElement() {
  document.onmouseup = null;
  document.onmousemove = null;
}

function transforms(x, y, el) {
  let box = el.getBoundingClientRect();
  let calcX = -(y - window.innerHeight / 2) / constrain;
  let calcY = (x - window.innerWidth / 2) / constrain;

  return "perspective(100px) "
    + "   rotateX(" + calcX + "deg) "
    + "   rotateY(" + calcY + "deg) ";
};

function transformElement(el, xyEl) {
  el.style.transform = transforms.apply(null, xyEl);
}

mouseOverContainer.onmousemove = function (e) {
  let xy = [e.clientX, e.clientY];
  let position = xy.concat([ex1Layer]);

  window.requestAnimationFrame(function () {
    transformElement(ex1Layer, position);
  });
};

// =====skills=====

const buttons = document.querySelectorAll('.skills__button');
const groups = document.querySelectorAll('.skills__group');

buttons.forEach(button => {
  button.addEventListener('click', () => {
    groups.forEach(group => group.style.display = 'none');
    document.querySelector(button.dataset.target).style.display = 'block';
  });
});

// Show default tab
document.querySelector('#frontend').style.display = 'block';


// project
const modalViews = document.querySelectorAll('.projects_modal'),
  modalBtns = document.querySelectorAll('.projects_button'),
  modalCloses = document.querySelectorAll('.projects_modal-close');

let modal = function (modalClick) {
  modalViews[modalClick].classList.add('active-modal');
}

modalBtns.forEach((btn, i) => {
  btn.addEventListener('click', () => {
    modal(i);
  });
});

modalCloses.forEach(close => {
  close.addEventListener('click', () => {
    modalViews.forEach(view => {
      view.classList.remove('active-modal');
    });
  });
});

//contact

document.querySelector('.contact__form').addEventListener('submit', function (e) {
  e.preventDefault();
  alert("Message sent! I'll get back to you soon.");
  this.reset();
});

// Bulb
const {
  gsap: { registerPlugin, set, to, timeline },
  MorphSVGPlugin,
  Draggable } =
  window;
registerPlugin(MorphSVGPlugin);


let startX;
let startY;

const AUDIO = {
  CLICK: new Audio('https://assets.codepen.io/605876/click.mp3')
};

const STATE = {
  ON: false
};

const CORD_DURATION = 0.1;

const CORDS = document.querySelectorAll('.toggle-scene__cord');
const HIT = document.querySelector('.toggle-scene__hit-spot');
const DUMMY = document.querySelector('.toggle-scene__dummy-cord');
const DUMMY_CORD = document.querySelector('.toggle-scene__dummy-cord line');
const PROXY = document.createElement('div');
// set init position
const ENDX = DUMMY_CORD.getAttribute('x2');
const ENDY = DUMMY_CORD.getAttribute('y2');
const RESET = () => {
  set(PROXY, {
    x: ENDX,
    y: ENDY
  });

};

RESET();

function darkmode() {
  let body = document.body;
  body.classList.toggle("dark-mode")
}

const CORD_TL = timeline({
  paused: true,
  onStart: () => {
    STATE.ON = !STATE.ON;
    set(document.documentElement, { '--on': STATE.ON ? 1 : 0 });
    set([DUMMY, HIT], { display: 'none' });
    set(CORDS[0], { display: 'block' });
    AUDIO.CLICK.play();
  },
  onComplete: () => {
    set([DUMMY, HIT], { display: 'block' });
    set(CORDS[0], { display: 'none' });
    darkmode();
    RESET();
  }
});


for (let i = 1; i < CORDS.length; i++) {
  CORD_TL.add(
    to(CORDS[0], {
      morphSVG: CORDS[i],
      duration: CORD_DURATION,
      repeat: 1,
      yoyo: true
    }));


}

Draggable.create(PROXY, {
  trigger: HIT,
  type: 'x,y',
  onPress: e => {
    startX = e.x;
    startY = e.y;
  },
  onDrag: function () {
    set(DUMMY_CORD, {
      attr: {
        x2: this.x,
        y2: this.y
      }
    });


  },
  onRelease: function (e) {
    const DISTX = Math.abs(e.x - startX);
    const DISTY = Math.abs(e.y - startY);
    const TRAVELLED = Math.sqrt(DISTX * DISTX + DISTY * DISTY);
    to(DUMMY_CORD, {
      attr: { x2: ENDX, y2: ENDY },
      duration: CORD_DURATION,
      onComplete: () => {
        if (TRAVELLED > 50) {
          CORD_TL.restart();
        } else {
          RESET();
        }
      }
    });

  }
});