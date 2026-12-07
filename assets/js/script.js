// ===========nav================
document.addEventListener("DOMContentLoaded", function() {
  const hamburger = document.getElementById("hamburger");
  const navbar = document.getElementById("navbar");
  const dropdowns = document.querySelectorAll(".dropdown");

  // 1. Toggle Main Mobile Menu
  if (hamburger) {
    hamburger.addEventListener("click", function() {
      navbar.classList.toggle("active");
      // Change icon from ☰ to ✕
      this.innerHTML = navbar.classList.contains("active") ? "✕" : "☰";
    });
  }

  // 2. Handle Dropdowns on Mobile
  dropdowns.forEach(dropdown => {
    const link = dropdown.querySelector("a");
    
    link.addEventListener("click", function(e) {
      // Only trigger if screen is small
      if (window.innerWidth < 992) {
        // If the link has a dropdown, prevent jumping to page immediately
        if (dropdown.querySelector(".dropdown-menu")) {
          e.preventDefault(); 
          dropdown.classList.toggle("open");
        }
      }
    });
  });

  // 3. Close menu if window is resized above mobile width
  window.addEventListener("resize", function() {
    if (window.innerWidth > 991) {
      navbar.classList.remove("active");
      if(hamburger) hamburger.innerHTML = "☰";
    }
  });
});





// =========================================
// CONTACT PAGE
// ==============================================
// ============contact=================
const contact = document.querySelector(".contact");

window.addEventListener("scroll", ()=>{

let top = contact.getBoundingClientRect().top;

if(top < window.innerHeight - 120){
    contact.classList.add("show");
}

});

// ================back to top==================

const topBtn = document.getElementById("topBtn");

window.onscroll = function(){
  if(document.documentElement.scrollTop > 300){
    topBtn.style.display = "block";
  }else{
    topBtn.style.display = "none";
  }
};

topBtn.onclick = function(){
  window.scrollTo({
    top:0,
    behavior:"smooth"
  });
};

// ====================================
// ADMINPAGE
// ===============================



/* HOME BUTTON */
document.getElementById("homeBtn").onclick = ()=>{
    window.location.href="index.html";
};


/* LOGOUT */
document.getElementById("logout").onclick = ()=>{
    localStorage.clear();
    window.location.href="login.html";
};


/* CHART */
new Chart(document.getElementById("revenueChart"),{

type:'bar',

data:{
labels:['Jan','Feb','Mar','Apr','May'],
datasets:[{
label:'Revenue',
data:[80000,95000,70000,120000,124000],
backgroundColor:'#f5b921'
}]
}

});


/* MODAL */
const modal = document.getElementById("modal");

document.getElementById("addMember").onclick = ()=>{
    modal.style.display="flex";
};


/* SAVE MEMBER */
document.getElementById("save").onclick = ()=>{

let name = document.getElementById("name").value;
let plan = document.getElementById("plan").value;

if(name==="" || plan===""){
alert("Enter details");
return;
}

const row = `
<tr>
<td>${name}</td>
<td>${plan}</td>
<td class="active-member">Active</td>
</tr>
`;

document.getElementById("memberList")
.insertAdjacentHTML("beforeend",row);

modal.style.display="none";

};


// ==========================================
          //  HOME1
          // ==============================================
  document.addEventListener("DOMContentLoaded",()=>{
  // HERO SLIDER
let slides = document.querySelectorAll(".slide");
let currentSlide = 0;
const nextBtn = document.getElementById("next");
const prevBtn = document.getElementById("prev");

if(slides.length>0){
  function showSlide(index){
    slides.forEach((slide, i)=>{
      slide.classList.remove("active");
      if(i===index) slide.classList.add("active");
    });
  }

  // AUTO SLIDE
  setInterval(()=>{
    currentSlide = (currentSlide+1)%slides.length;
    showSlide(currentSlide);
  },5000);

  // NEXT / PREV
  if(nextBtn && prevBtn){
    nextBtn.addEventListener("click", ()=>{
      currentSlide = (currentSlide+1)%slides.length;
      showSlide(currentSlide);
    });
    prevBtn.addEventListener("click", ()=>{
      currentSlide = (currentSlide-1+slides.length)%slides.length;
      showSlide(currentSlide);
    });
  }
}


  // SCROLL ANIMATION
  function scrollAnimate(selector){
    const elements = document.querySelectorAll(selector);
    if(elements.length>0){
      window.addEventListener("scroll",()=>{
        elements.forEach(el=>{
          const top = el.getBoundingClientRect().top;
          if(top<window.innerHeight-100){
            el.classList.add("show");
          }
        });
      });
    }
  }
  scrollAnimate(".service-card");
  scrollAnimate(".trainer-card");
  scrollAnimate(".transformation-card");


  // MOBILE NAVBAR
  const hamburger = document.querySelector(".hamburger");
  const navbar = document.querySelector(".navbar");
  if(hamburger && navbar){
    hamburger.addEventListener("click",()=>{navbar.classList.toggle("active");});
  }

  // MOBILE DROPDOWN
  const dropdowns = document.querySelectorAll(".dropdown");
  dropdowns.forEach(drop=>{
    const link = drop.querySelector("a");
    link.addEventListener("click",(e)=>{
      if(window.innerWidth<768){
        e.preventDefault();
        drop.classList.toggle("active");
      }
    });
  });

});


// ====================ABOUT PAGE===================
document.addEventListener("DOMContentLoaded", () => {

  const testimonialSection = document.querySelector(".gym-auto-testimonial");
  if (!testimonialSection) return;

  const track = testimonialSection.querySelector(".gym-testimonial-track");
  const cards = track.children;

  // duplicate content for seamless scroll
  track.innerHTML += track.innerHTML;

});
// ====================number count about====================

const counters = document.querySelectorAll('.counter');

const startCounting = (counter) => {
  const target = +counter.getAttribute('data-target');
  let count = 0;

  const speed = target / 200; // smaller = faster

  const updateCount = () => {
    if(count < target){
      count += speed;
      counter.innerText = Math.ceil(count);
      requestAnimationFrame(updateCount);
    } else {
      counter.innerText = target;
    }
  };

  updateCount();
};

// Trigger when section enters screen
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      counters.forEach(counter => startCounting(counter));
      observer.disconnect(); // run only once
    }
  });
});

observer.observe(document.querySelector('.gym-stats-section'));



// =====================SERVICE PAGE=================
document.getElementById("gymBmiBtn")?.addEventListener("click", () => {
  const w = document.getElementById("gymBmiWeight").value;
  const h = document.getElementById("gymBmiHeight").value / 100;
  if (!w || !h) return;
  const bmi = (w / (h * h)).toFixed(1);
  document.getElementById("gymBmiResult").innerText = `Your BMI: ${bmi}`;
});

// ==============videomodel============

const gxModal = document.getElementById("gxModal");
const gxPlayBtn = document.getElementById("gxPlayBtn");
const gxClose = document.getElementById("gxClose");
const gxFrame = document.getElementById("gxFrame");

gxPlayBtn.addEventListener("click", function(){
    gxModal.style.display = "flex";

    // This link points to an Old-School Gym Push Day workout
    // The "?autoplay=1" parameter ensures it starts playing as soon as the modal opens
    gxFrame.src = "https://www.youtube.com/embed/lQ5SAeg7JVk?autoplay=1";
});

gxClose.addEventListener("click", function(){
    gxModal.style.display = "none";
    
    // Clearing the src stops the video audio from playing in the background
    gxFrame.src = "";
});
// =====================transformation=============service page=======


const gxTrack = document.getElementById("gxTrack");
const gxSlides = document.querySelectorAll(".gx-transform-card");

let gxIndex = 0;

// NEXT
document.querySelector(".gx-t-next").onclick = () =>{
    gxIndex++;

    if(gxIndex >= gxSlides.length){
        gxIndex = 0;
    }

    gxTrack.style.transform =
    `translateX(-${gxIndex * 100}%)`;
}

// PREV
document.querySelector(".gx-t-prev").onclick = () =>{
    gxIndex--;

    if(gxIndex < 0){
        gxIndex = gxSlides.length - 1;
    }

    gxTrack.style.transform =
    `translateX(-${gxIndex * 100}%)`;
}


// AUTO SLIDE
setInterval(()=>{

    gxIndex++;

    if(gxIndex >= gxSlides.length){
        gxIndex = 0;
    }

    gxTrack.style.transform =
    `translateX(-${gxIndex * 100}%)`;

},1000);

// ==============================================
                    // USER PAGE
                    // ===========================================
                    const ctx = document.getElementById('weightChart');

new Chart(ctx,{
    type:'line',
    data:{
        labels:['Jan','Feb','Mar','Apr','May','Jun'],
        datasets:[{
            label:'Weight Progress',
            data:[82,80,78,76,74,72],
            borderColor:'#ff0033',
            tension:.4
        }]
    },
    options:{
        plugins:{
            legend:{
                labels:{color:'white'}
            }
        },
        scales:{
            x:{ticks:{color:'white'}},
            y:{ticks:{color:'white'}}
        }
    }
});

// ======================LOGIN===================
function togglePassword(){

    const pass = document.getElementById("password");

    if(pass.type === "password"){
        pass.type = "text";
    }else{
        pass.type = "password";
    }
}

// ====================LIVE COUNTER===============
const gx2Counters=document.querySelectorAll('.gx2-stat h2');

gx2Counters.forEach(counter=>{

let target=+counter.getAttribute('data-target');

let count=0;

let update=()=>{

let increment=target/120;

if(count<target){
count+=increment;
counter.innerText=Math.floor(count);
requestAnimationFrame(update);
}
else{
counter.innerText=target+"+";
}

}

update();

});
// ==================DRAG SLIDER===============
const slider=document.querySelector(".gx3-slider");
const before=document.querySelector(".gx3-before");

slider.oninput=()=>{
before.style.width=slider.value+"%";
}

// ============STATS ON SCROLL================
const nums=document.querySelectorAll("[data-num]");

const start=()=>{
nums.forEach(n=>{
let target=+n.dataset.num;
let count=0;

let update=()=>{
count+=target/100;

if(count<target){
n.innerText=Math.floor(count);
requestAnimationFrame(update);
}else{
n.innerText=target+"+";
}
}

update();
});
}

window.addEventListener("scroll",start,{once:true});

// ===================FITNESS==============
document.getElementById("gx4-generate").onclick=function(){

let goal=document.getElementById("gx4-goal").value;
let level=document.getElementById("gx4-level").value;
let days=document.getElementById("gx4-days").value;

const result=document.getElementById("gx4-result");

if(!goal || !level || !days){
result.style.display="block";
result.innerHTML="⚠️ Please select all options!";
return;
}

let plan="";

if(goal==="Weight Loss"){
plan="🔥 Focus on HIIT workouts + calorie deficit diet.";
}
else if(goal==="Muscle Gain"){
plan="💪 Prioritize heavy strength training + high protein intake.";
}
else if(goal==="Body Tone"){
plan="⚡ Mix cardio with resistance training.";
}
else{
plan="✅ Follow a balanced workout routine.";
}

result.style.display="block";

result.innerHTML=`
<h3>Your Smart Plan</h3>
<p><b>Goal:</b> ${goal}</p>
<p><b>Level:</b> ${level}</p>
<p><b>Workout:</b> ${days}</p>
<br>
<p>${plan}</p>
`;
}

// =================home2 pring plan=========
// Reveal cards on scroll
const gx3Cards = document.querySelectorAll('.gx3-animate');

function gx3Reveal() {
  const triggerBottom = window.innerHeight * 0.85;
  gx3Cards.forEach(card => {
    const cardTop = card.getBoundingClientRect().top;
    if(cardTop < triggerBottom){
      card.classList.add('gx3-visible');
    }
  });
}

window.addEventListener('scroll', gx3Reveal);
gx3Reveal();

// =======trainer===================

document.querySelectorAll(".gym-trainer-img").forEach(card=>{

    card.addEventListener("click",()=>{

        card.classList.toggle("show-social");

    });

});
// =============LOGIN===================
function togglePassword(){
const pass = document.getElementById("password");

pass.type === "password"
? pass.type = "text"
: pass.type = "password";
}

// ===========signup==========
// SHOW PASSWORD
function togglePassword(){

const pass = document.getElementById("password");

pass.type === "password"
? pass.type = "text"
: pass.type = "password";

}


// PASSWORD STRENGTH

const password = document.getElementById("password");
const bar = document.getElementById("strength-bar");

password.addEventListener("input", ()=>{

let val = password.value;
let strength = 0;

if(val.length > 5) strength += 25;
if(val.match(/[A-Z]/)) strength += 25;
if(val.match(/[0-9]/)) strength += 25;
if(val.match(/[^A-Za-z0-9]/)) strength += 25;

bar.style.width = strength + "%";

if(strength <= 25) bar.style.background = "red";
else if(strength <= 50) bar.style.background = "orange";
else if(strength <= 75) bar.style.background = "yellow";
else bar.style.background = "limegreen";

});
