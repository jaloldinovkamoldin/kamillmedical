
const services = [
  ["❤️","Kardiologiya","Yurak va qon tomir kasalliklari","Kardiolog"],
  ["🧠","Nevrologiya","Asab tizimi va miya faoliyati","Nevrolog"],
  ["🦷","Stomatologiya","Tish va og‘iz bo‘shlig‘i kasalliklari","Stomatolog"],
  ["👁️","Oftalmologiya","Ko‘z va ko‘rish bilan bog‘liq muammolar","Oftalmolog"],
  ["🦴","Ortopediya","Suyak, bo‘g‘im va mushak kasalliklari","Ortoped"],
  ["🫁","Pulmonologiya","O‘pka va nafas olish tizimi","Pulmonolog"],
  ["🧬","Endokrinologiya","Qalqonsimon bez va gormonal kasalliklar","Endokrinolog"],
  ["🩺","Gastroenterologiya","Oshqozon va ichak kasalliklari","Gastroenterolog"],
  ["🧴","Dermatologiya","Teri va soch kasalliklari","Dermatolog"],
  ["👶","Pediatriya","Bolalar salomatligi","Pediatr"],
  ["🩻","Urologiya","Siydik chiqarish tizimi kasalliklari","Urolog"],
  ["🩸","Gematologiya","Qon va qon hosil qiluvchi tizim","Gematolog"]
];

// Namunaviy doktor profillari.
// Haqiqiy shifokorlarning ismlari, tajribasi va yutuqlari
// sayt egasi tomonidan tasdiqlangan ma'lumotlar bilan almashtiriladi.

const doctors = [
 ["Dr. Aziz Karimov","Kardiolog","12 yil tajriba","Yurak kasalliklari", "photo-1612349317150-e413f6a5b16d"],
 ["Dr. Madina Aliyeva","Nevrolog","10 yil tajriba","Asab tizimi", "photo-1559839734-2b71ea197ec2"],
 ["Dr. Jasur Rahimov","Stomatolog","9 yil tajriba","Tish davolash", "photo-1622253692010-333f2da6031d"],
 ["Dr. Dilnoza Umarova","Oftalmolog","11 yil tajriba","Ko‘z salomatligi", "photo-1594824476967-48c8b964273f"],
 ["Dr. Bekzod Sobirov","Ortoped","14 yil tajriba","Bo‘g‘im va suyak", "photo-1622902046580-2b47f47f5471"],
 ["Dr. Mohira Ismoilova","Pulmonolog","8 yil tajriba","Nafas olish tizimi", "photo-1594824476967-48c8b964273f"],
 ["Dr. Sardor Qodirov","Endokrinolog","13 yil tajriba","Gormonal tizim", "photo-1612349317150-e413f6a5b16d"],
 ["Dr. Sevara Abdullayeva","Gastroenterolog","9 yil tajriba","Ovqat hazm qilish", "photo-1559839734-2b71ea197ec2"],
 ["Dr. Kamron Saidov","Dermatolog","7 yil tajriba","Teri kasalliklari", "photo-1622253692010-333f2da6031d"],
 ["Dr. Nargiza Tursunova","Pediatr","12 yil tajriba","Bolalar salomatligi", "photo-1594824476967-48c8b964273f"],
 ["Dr. Diyorbek Hasanov","Urolog","11 yil tajriba","Urologik kasalliklar", "photo-1612349317150-e413f6a5b16d"],
 ["Dr. Malika Ergasheva","Gematolog","10 yil tajriba","Qon kasalliklari", "photo-1559839734-2b71ea197ec2"]
];

const serviceGrid=document.getElementById("serviceGrid");
const doctorGrid=document.getElementById("doctorGrid");

function showToast(message){
 const toast=document.getElementById("toast");
 toast.textContent=message;
 toast.classList.add("show");
 clearTimeout(window.toastTimer);
 window.toastTimer=setTimeout(()=>toast.classList.remove("show"),3500);
}

// Tibbiy yo'nalishlar
services.forEach((s,index)=>{
 const card=document.createElement("article");
 card.className="service-card";
 card.innerHTML=`
  <div class="service-icon">${s[0]}</div>
  <h3>${s[1]}</h3>
  <p>${s[2]}</p>
  <button type="button" data-index="${index}">Doktor tanlash →</button>
 `;
 card.querySelector("button").addEventListener("click",()=>{
  document.getElementById("patientDepartment").value=s[1];
  updateDoctorOptions();
  document.getElementById("appointment").scrollIntoView({behavior:"smooth"});
 });
 serviceGrid.appendChild(card);
});

// Doktorlar
doctors.forEach((d,index)=>{
 const card=document.createElement("article");
 card.className="doctor-card";
 card.innerHTML=`
  <img src="https://images.unsplash.com/${d[4]}?w=600&h=600&fit=crop"
       alt="${d[1]} namunaviy doktor portreti"
       loading="lazy">
  <div class="doctor-info">
   <h3>${d[0]}</h3>
   <div class="specialty">${d[1]}</div>
   <p>⌛ ${d[2]}</p>
   <p>✚ Mutaxassislik: ${d[3]}</p>
   <button type="button">Qabulga yozilish ↗</button>
  </div>
 `;
 card.querySelector("button").addEventListener("click",()=>{
  document.getElementById("patientDepartment").value=
   services.find(s=>s[3]===d[1])?.[1]||"";
  updateDoctorOptions();
  document.getElementById("patientDoctor").value=d[0];
  document.getElementById("appointment").scrollIntoView({behavior:"smooth"});
 });
 doctorGrid.appendChild(card);
});

// Qabul formasidagi yo'nalishlar
const departmentSelect=document.getElementById("patientDepartment");
const doctorSelect=document.getElementById("patientDoctor");

services.forEach(s=>{
 const option=document.createElement("option");
 option.value=s[1];
 option.textContent=s[1];
 departmentSelect.appendChild(option);
});

function updateDoctorOptions(){
 const selected=departmentSelect.value;
 doctorSelect.innerHTML='<option value="">Doktorni tanlang</option>';

 doctors.forEach(d=>{
  const option=document.createElement("option");
  option.value=d[0];
  option.textContent=d[0]+" — "+d[1];
  option.disabled=selected && !services.some(s=>s[1]===selected && s[3]===d[1]);
  if(!option.disabled)doctorSelect.appendChild(option);
 });
}

departmentSelect.addEventListener("change",updateDoctorOptions);
updateDoctorOptions();

// Carousel
const track=document.getElementById("carouselTrack");
const slides=Array.from(track.children);
const dots=document.getElementById("carouselDots");
let currentSlide=0;
let autoSlide;

slides.forEach((slide,index)=>{
 const dot=document.createElement("button");
 dot.type="button";
 dot.setAttribute("aria-label",`${index+1}-slayd`);
 dot.addEventListener("click",()=>{
  currentSlide=index;
  renderSlide();
  startAutoSlide();
 });
 dots.appendChild(dot);
});

function renderSlide(){
 track.style.transform=`translateX(-${currentSlide*100}%)`;
 [...dots.children].forEach((dot,i)=>{
  dot.classList.toggle("active",i===currentSlide);
 });
}

function nextSlide(){
 currentSlide=(currentSlide+1)%slides.length;
 renderSlide();
}
function prevSlide(){
 currentSlide=(currentSlide-1+slides.length)%slides.length;
 renderSlide();
}

function startAutoSlide(){
 clearInterval(autoSlide);
 autoSlide=setInterval(nextSlide,5000);
}

document.getElementById("nextSlide").addEventListener("click",()=>{
 nextSlide();
 startAutoSlide();
});
document.getElementById("prevSlide").addEventListener("click",()=>{
 prevSlide();
 startAutoSlide();
});

renderSlide();
startAutoSlide();

// Mobil menyu
document.getElementById("menuBtn").addEventListener("click",()=>{
 document.getElementById("navbar").classList.toggle("open");
});

document.querySelectorAll("#navbar a").forEach(link=>{
 link.addEventListener("click",()=>{
  document.getElementById("navbar").classList.remove("open");
 });
});

// Tun va kunduz
document.getElementById("themeBtn").addEventListener("click",()=>{
 document.body.classList.toggle("dark");
 const isDark=document.body.classList.contains("dark");
 document.getElementById("themeBtn").textContent=isDark?"☾":"☀";
});

// Qabulga yozilish
document.getElementById("appointmentForm").addEventListener("submit",e=>{
 e.preventDefault();

 const name=document.getElementById("patientName").value.trim();
 const phone=document.getElementById("patientPhone").value.trim();
 const department=departmentSelect.value;
 const doctor=doctorSelect.value;
 const date=document.getElementById("patientDate").value;
 const message=document.getElementById("patientMessage").value.trim();

 if(!name||!phone||!department||!doctor||!date){
  showToast("Iltimos, barcha majburiy maydonlarni to‘ldiring.");
  return;
 }

 const selectedDate=new Date(date+"T00:00:00");
 const today=new Date();
 today.setHours(0,0,0,0);

 if(selectedDate<today){
  showToast("O‘tgan sanaga yozilish mumkin emas.");
  return;
 }

 const appointment={
  name,
  phone,
  department,
  doctor,
  date,
  message
 };

 // Hozircha brauzerda namuna sifatida ishlaydi.
 // Haqiqiy bemor ma'lumotlarini xavfsiz saqlash uchun
 // himoyalangan backend va maxfiylik siyosati kerak.
 console.log("QABUL UCHUN SO‘ROV:",appointment);

 showToast("So‘rovingiz qabul qilindi! Administrator bilan bog‘lanish kerak.");

 e.target.reset();
 updateDoctorOptions();
});

// Sahifani boshlash
console.log("MEDICARE PREMIUM HOSPITAL ishga tushdi.");
