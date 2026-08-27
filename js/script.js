// Date & Time
  function updateDateTime(){
    const now = new Date();
    document.getElementById('infoDate').textContent = now.toLocaleDateString();
    document.getElementById('infoTime').textContent = now.toLocaleTimeString();
  }
  setInterval(updateDateTime, 1000);
  updateDateTime();

  // Location using Geolocation API
  if(navigator.geolocation){
    navigator.geolocation.getCurrentPosition(pos=>{
      const lat = pos.coords.latitude.toFixed(4);
      const lon = pos.coords.longitude.toFixed(4);
      document.getElementById('infoLocation').textContent = `${lat}, ${lon}`;
    }, err=>{
      document.getElementById('infoLocation').textContent = "Location unavailable";
    });
  } else {
    document.getElementById('infoLocation').textContent = "Geolocation not supported";
  }

// Home slide
  const slides = document.querySelectorAll('.hero .slide');
  const dotsWrap = document.getElementById('heroDots');
  let activeIndex = 0;

function createDots() {
  slides.forEach((s, i) => {
    const d = document.createElement('div');
    d.className = 'dot'; // <- active ki zarurat nahi
    d.dataset.index = i;
    d.addEventListener('click', () => showSlide(i));
    dotsWrap.appendChild(d);
  });
}

  function showSlide(i){
    slides.forEach(s => s.classList.remove('active'));
    dotsWrap.querySelectorAll('.dot').forEach(d => d.classList.remove('active'));
    slides[i].classList.add('active');
    dotsWrap.querySelectorAll('.dot')[i].classList.add('active');
    activeIndex = i;
  }

  function nextSlide(){
    let next = (activeIndex + 1) % slides.length;
    showSlide(next);
  }

  // init
  createDots();
  showSlide(0);
let slideInterval = setInterval(nextSlide, 3000);
  
