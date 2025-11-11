
const $ = (s,c=document)=>c.querySelector(s);
const $$ = (s,c=document)=>Array.from(c.querySelectorAll(s));

const CARDS = [
  { 
    img: "https://images.unsplash.com/photo-1541343672885-9be0b36b2531?q=80&w=1200&auto=format&fit=crop", 
    title: "Complete Guide to Car Service at Home: Save Money & Time", 
    tag: "BUYER'S GUIDE", 
    duration: "08:45" 
  },
  { 
    img: "https://images.unsplash.com/photo-1525609004556-c46c7d6cf023?q=80&w=1200&auto=format&fit=crop", 
    title: "Professional Car Detailing: Wash, Wax & Polish Like a Pro", 
    tag: "HOW-TO", 
    duration: "12:30" 
  },
  { 
    img: "https://images.unsplash.com/photo-1543466835-00a7907e9de1?q=80&w=1200&auto=format&fit=crop", 
    title: "10 Essential Car Tire Maintenance Tips Before Long Trips", 
    tag: "SAFETY", 
    duration: "06:15" 
  },
  { 
    img: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?q=80&w=1200&auto=format&fit=crop", 
    title: "Best Alloy Wheels 2025: Style Meets Performance", 
    tag: "BUYER'S GUIDE", 
    duration: "10:20" 
  },
  { 
    img: "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?q=80&w=1200&auto=format&fit=crop", 
    title: "Top 10 SUVs Under 15 Lakhs in India 2025", 
    tag: "REVIEWS", 
    duration: "15:40" 
  },
  { 
    img: "https://images.unsplash.com/photo-1583121274602-3e2820c69888?q=80&w=1200&auto=format&fit=crop", 
    title: "Electric Cars 2025: Complete Buyer's Guide for India", 
    tag: "BUYER'S GUIDE", 
    duration: "18:25" 
  },
  { 
    img: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?q=80&w=1200&auto=format&fit=crop", 
    title: "Best Car Modifications Under 50K - Transform Your Ride", 
    tag: "MODIFICATIONS", 
    duration: "11:10" 
  },
  { 
    img: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?q=80&w=1200&auto=format&fit=crop", 
    title: "Mahindra Thar: Ultimate Off-Road Modification Guide", 
    tag: "MODIFICATIONS", 
    duration: "14:55" 
  }
];

function createCard(c, index) {
  const tpl = $("#cardTpl");
  const node = tpl.content.firstElementChild.cloneNode(true);
  node.querySelector(".title").textContent = c.title;
  const img = node.querySelector("img");
  img.src = c.img; 
  img.alt = c.title;
  img.loading = "lazy";
  node.querySelector(".ribbon").textContent = c.tag;
  const dur = node.querySelector(".duration");
  if(c.duration){ 
    dur.textContent = c.duration; 
    dur.hidden = false; 
  }
  node.style.animationDelay = `${index * 0.1}s`;
  return node;
}

function renderCards(){
  const sliderHost = $("#sliderTrack");
  
  CARDS.forEach((c, index) => {
    const card = createCard(c, index);
    sliderHost.appendChild(card);
  });
}

function initSlider() {
  const slider = $("#carSlider");
  const track = $("#sliderTrack");
  const prevBtn = $("#sliderPrev");
  const nextBtn = $("#sliderNext");
  
  if(!slider || !track) return;
  
  let currentIndex = 0;
  const totalCards = CARDS.length;
  
  function updateSlider() {
    const cardWidth = track.querySelector(".card").offsetWidth;
    const gap = 20;
    const offset = currentIndex * (cardWidth + gap);
    track.style.transform = `translateX(-${offset}px)`;
    
    const sliderWidth = slider.offsetWidth;
    const cardsVisible = Math.floor(sliderWidth / (cardWidth + gap));
    const maxIndex = Math.max(0, totalCards - cardsVisible);
    
    prevBtn.disabled = currentIndex === 0;
    nextBtn.disabled = currentIndex >= maxIndex;
    
    prevBtn.style.opacity = currentIndex === 0 ? '0.3' : '1';
    nextBtn.style.opacity = currentIndex >= maxIndex ? '0.3' : '1';
  }
  
  prevBtn.addEventListener("click", () => {
    if(currentIndex > 0) {
      currentIndex--;
      updateSlider();
    }
  });
  
  nextBtn.addEventListener("click", () => {
    const cardWidth = track.querySelector(".card").offsetWidth;
    const gap = 20;
    const sliderWidth = slider.offsetWidth;
    const cardsVisible = Math.floor(sliderWidth / (cardWidth + gap));
    const maxIndex = Math.max(0, totalCards - cardsVisible);
    
    if(currentIndex < maxIndex) {
      currentIndex++;
      updateSlider();
    }
  });
  
  let touchStartX = 0;
  let touchEndX = 0;
  
  track.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
  }, {passive: true});
  
  track.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
  }, {passive: true});
  
  function handleSwipe() {
    const cardWidth = track.querySelector(".card").offsetWidth;
    const gap = 20;
    const sliderWidth = slider.offsetWidth;
    const cardsVisible = Math.floor(sliderWidth / (cardWidth + gap));
    const maxIndex = Math.max(0, totalCards - cardsVisible);
    
    if (touchStartX - touchEndX > 50 && currentIndex < maxIndex) {
      currentIndex++;
      updateSlider();
    }
    if (touchEndX - touchStartX > 50 && currentIndex > 0) {
      currentIndex--;
      updateSlider();
    }
  }
  
  setTimeout(updateSlider, 100);
}

let observer;
function observe(){
  if(observer) observer.disconnect();
  
  observer = new IntersectionObserver((entries)=>{
    for(const e of entries){
      if(e.isIntersecting){
        e.target.classList.add("is-visible");
        observer.unobserve(e.target);
      }
    }
  }, { 
    threshold: 0.1, 
    rootMargin: "0px 0px -10% 0px" 
  });
  
  $$(".reveal").forEach(el => observer.observe(el));
}

const followBtn = $("#followBtn");
if(followBtn){
  followBtn.addEventListener("click", (e)=>{
    const btn = e.currentTarget;
    const isFollowing = btn.textContent.includes("Following");
    
    btn.innerHTML = isFollowing 
      ? '<i class="fas fa-user-plus"></i> Follow' 
      : '<i class="fas fa-check"></i> Following';
    
    btn.animate([
      {transform:"scale(1)"},
      {transform:"scale(1.15)"},
      {transform:"scale(0.95)"},
      {transform:"scale(1)"}
    ],{
      duration:400,
      easing:"cubic-bezier(0.4, 0, 0.2, 1)"
    });
  });
}

const hamb = $("#hamburger");
const tabs = $("#tabs");
const sidebar = $(".sidebar");
const mobileMenuBtn = $("#mobileMenuBtn");

const overlay = document.createElement("div");
overlay.className = "sidebar-overlay";
document.body.appendChild(overlay);

const closeSidebar = ()=>{
  if(sidebar){
    sidebar.classList.remove("open");
    overlay.classList.remove("active");
  }
  document.body.style.overflow = "";
  if(hamb) hamb.setAttribute("aria-expanded", "false");
};

const closeTabs = ()=>{
  if(tabs){
    tabs.removeAttribute("style");
  }
  if(hamb) hamb.setAttribute("aria-expanded", "false");
};

if(mobileMenuBtn){
  mobileMenuBtn.addEventListener("click", ()=>{
    if(sidebar){
      const isOpen = sidebar.classList.contains("open");
      if(isOpen){
        closeSidebar();
      } else {
        sidebar.classList.add("open");
        overlay.classList.add("active");
        document.body.style.overflow = "hidden";
      }
    }
  });
}

if(hamb && tabs){
  
  const toggleMenu = ()=>{
    const expanded = hamb.getAttribute("aria-expanded")==="true";
    hamb.setAttribute("aria-expanded", String(!expanded));
    
    closeSidebar();
    if(!expanded){
      tabs.style.display = "grid";
      tabs.style.gridAutoRows = "minmax(0,1fr)";
      tabs.style.position = "absolute";
      tabs.style.top = "58px";
      tabs.style.left = "12px";
      tabs.style.right = "12px";
      tabs.style.padding = "12px";
      tabs.style.borderRadius = "16px";
      tabs.style.background = "rgba(10,21,37,.95)";
      tabs.style.backdropFilter = "blur(20px)";
      tabs.style.border = "1px solid rgba(255,255,255,.12)";
      tabs.style.boxShadow = "0 20px 60px rgba(0,0,0,.5)";
      tabs.style.zIndex = "999";
      tabs.style.animation = "slideDown .3s ease-out";
      hamb.setAttribute("aria-expanded", "true");
    }else{
      closeTabs();
    }
  };
  
  hamb.addEventListener("click", toggleMenu);
  
  window.addEventListener("resize", ()=>{
    const hasOpenTabs = tabs.style.display === "grid";
    const hasOpenSidebar = sidebar && sidebar.classList.contains("open");
    
    if(hasOpenSidebar){
      closeSidebar();
    }
    if(hasOpenTabs && window.innerWidth > 900){
      closeTabs();
    }
  });
}

overlay.addEventListener("click", ()=>{
  if(sidebar && sidebar.classList.contains("open")){
    closeSidebar();
  }
  if(tabs && tabs.style.display === "grid"){
    closeTabs();
  }
});

$$(".like-btn").forEach(btn => {
  btn.addEventListener("click", function(e){
    e.preventDefault();
    const icon = this.querySelector("i");
    const currentCount = parseInt(this.textContent.match(/\d+/)[0]);
    const isLiked = icon.classList.contains("fas");
    
    if(isLiked){
      icon.classList.remove("fas");
      icon.classList.add("far");
      this.innerHTML = `<i class="far fa-heart"></i> ${currentCount - 1}`;
    } else {
      icon.classList.remove("far");
      icon.classList.add("fas");
      this.innerHTML = `<i class="fas fa-heart"></i> ${currentCount + 1}`;
      
      this.animate([
        {transform:"scale(1)"},
        {transform:"scale(1.3)"},
        {transform:"scale(1)"}
      ],{
        duration:300,
        easing:"cubic-bezier(0.4, 0, 0.2, 1)"
      });
    }
  });
});

$$(".action-btn").forEach(btn => {
  if(!btn.classList.contains("like-btn")){
    btn.addEventListener("click", function(){
      this.animate([
        {transform:"scale(1)"},
        {transform:"scale(0.95)"},
        {transform:"scale(1)"}
      ],{
        duration:200
      });
    });
  }
});

$$(".expand-btn").forEach(btn => {
  btn.addEventListener("click", function(e){
    e.stopPropagation();
    const img = this.closest(".post-image").querySelector("img");
    
    if(img){
      const modal = document.createElement("div");
      modal.style.cssText = `
        position:fixed; inset:0; z-index:9999; 
        background:rgba(0,0,0,.95); backdrop-filter:blur(20px);
        display:grid; place-items:center; padding:2rem;
        animation:fadeIn .3s ease-out; cursor:pointer;
      `;
      
      const modalImg = document.createElement("img");
      modalImg.src = img.src;
      modalImg.style.cssText = `
        max-width:90%; max-height:90%; border-radius:16px;
        box-shadow:0 30px 80px rgba(0,0,0,.8);
        animation:zoomIn .4s cubic-bezier(0.4,0,0.2,1);
      `;
      
      modal.appendChild(modalImg);
      document.body.appendChild(modal);
      
      modal.addEventListener("click", ()=>{
        modal.style.animation = "fadeOut .3s ease-out";
        setTimeout(()=> modal.remove(), 300);
      });
    }
  });
});

const style = document.createElement("style");
style.textContent = `
  @keyframes fadeIn{from{opacity:0} to{opacity:1}}
  @keyframes fadeOut{from{opacity:1} to{opacity:0}}
  @keyframes zoomIn{from{opacity:0; transform:scale(.8)} to{opacity:1; transform:scale(1)}}
`;
document.head.appendChild(style);

$$(".menu li").forEach(item => {
  item.addEventListener("click", function(){
    $$(".menu li").forEach(li => li.classList.remove("active"));
    this.classList.add("active");
    
    this.animate([
      {transform:"translateX(0)"},
      {transform:"translateX(8px)"},
      {transform:"translateX(0)"}
    ],{
      duration:300,
      easing:"cubic-bezier(0.4, 0, 0.2, 1)"
    });
  });
});

$$(".trend").forEach(trend => {
  trend.addEventListener("click", function(){
    this.animate([
      {transform:"translateX(0) scale(1)"},
      {transform:"translateX(-8px) scale(1.02)"},
      {transform:"translateX(0) scale(1)"}
    ],{
      duration:400,
      easing:"cubic-bezier(0.4, 0, 0.2, 1)"
    });
  });
});

$$(".chip").forEach(chip => {
  chip.addEventListener("click", function(){
    this.animate([
      {transform:"translateY(0) scale(1)"},
      {transform:"translateY(-4px) scale(1.05)"},
      {transform:"translateY(0) scale(1)"}
    ],{
      duration:300
    });
  });
});

let lastScrollTop = 0;
const header = $(".topbar");

window.addEventListener("scroll", ()=>{
  const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
  
  if(scrollTop > lastScrollTop && scrollTop > 100){
    header.style.transform = "translateY(-100%)";
  } else {
    header.style.transform = "translateY(0)";
  }
  
  header.style.transition = "transform .3s cubic-bezier(0.4,0,0.2,1)";
  lastScrollTop = scrollTop;
}, {passive: true});

const heroParticles = $$(".particle");
heroParticles.forEach((particle, i) => {
  particle.style.animationDelay = `${i * 0.5}s`;
});

document.addEventListener("mousemove", (e)=>{
  const cards = $$(".card");
  cards.forEach(card => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    if(x >= 0 && x <= rect.width && y >= 0 && y <= rect.height){
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = (y - centerY) / 20;
      const rotateY = (centerX - x) / 20;
      
      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px) scale(1.02)`;
    } else {
      card.style.transform = "";
    }
  });
});

renderCards();
initSlider();
observe();

setTimeout(()=>{
  observe();
}, 100);

console.log("🚗 CAABAA Premium Community - Loaded Successfully!");
console.log("💫 Advanced animations and interactions enabled");
