



function bal(){
document.getElementById('men').style.display = 'none';
document.getElementById('dele').style.display = 'inline';
document.getElementById('menu').style.display = 'block';
}

function cso(){
    document.getElementById('men').style.display ='block';
    document.getElementById('dele').style.display ='none';
    document.getElementById('menu').style.display ='none';
}



const items = document.querySelectorAll(".item");

items.forEach(item => {
  const title = item.querySelector(".title");

  title.addEventListener("click", () => {

    items.forEach(i => {
      if (i !== item) {
        i.classList.remove("active");
      }
    });

    item.classList.toggle("active");
  });
});




const observer = new IntersectionObserver((entries)=>{
    entries.forEach((entry)=>{
        if(entry.isIntersecting){
            console.log(entry.target)
            entry.target.classList.add("show")
        }
        else{
            entry.target.classList.remove("show");
        }
    })
})


const section6imgElements = document.querySelectorAll(".section-6 img")
section6imgElements.forEach (el => observer.observe(el))

const subsect2h1Elements = document.querySelectorAll(".sub-sect-2 h1")
subsect2h1Elements.forEach (el => observer.observe(el))

const section4imgElements = document.querySelectorAll(".section-4 img")
section4imgElements.forEach (el => observer.observe(el))

const section2h2Elements = document.querySelectorAll(".section-2 h2")
section2h2Elements.forEach (el => observer.observe(el))

const dodoElements = document.querySelectorAll(".dodo")
dodoElements.forEach (el => observer.observe(el))



const section4divElements = document.querySelectorAll(".section-4 div")
section4divElements.forEach (el => observer.observe(el))

const section5imgElements = document.querySelectorAll(".section-5 img")
section5imgElements.forEach (el => observer.observe(el))

const sectionthreeimgElements = document.querySelectorAll(".section-three img")
sectionthreeimgElements.forEach (el => observer.observe(el))

const section2h5Elements = document.querySelectorAll(".section-2 h5")
section2h5Elements.forEach (el => observer.observe(el))

const section2pElements = document.querySelectorAll(".section-2 p")
section2pElements.forEach (el => observer.observe(el))

const section5pElements = document.querySelectorAll(".section-5 p")
section5pElements.forEach (el => observer.observe(el)) 

const section3divimgElements = document.querySelectorAll(".section-3 div img")
section3divimgElements.forEach (el => observer.observe(el))

const section5mainimgElements = document.querySelectorAll(".section-5 main img")
section5mainimgElements.forEach (el => observer.observe(el))

const section9imgElements = document.querySelectorAll(".section-9 img")
section9imgElements.forEach (el => observer.observe(el))

const section9divElements = document.querySelectorAll(".section-9 div")
section9divElements.forEach (el => observer.observe(el))

const sectionthreedivElements = document.querySelectorAll(".section-three div")
sectionthreedivElements.forEach (el => observer.observe(el))



const slider = document.getElementById("slider");
const images = slider.querySelectorAll("img");
const nextBtn = document.getElementById("nextBtn");
const prevBtn = document.getElementById("prevBtn");
const visibleCount = 5;
const imgWidth = 100;
let index = 0;
images.forEach((img, i)=>{
  if (i >=visibleCount){
    img.style.display = "none";
  }
});


function updateImages(){
  images.forEach((img, i) =>{
    if (i >= index && i < index + visibleCount){
      img.style.display = "grid";
    } else{
      img.style.display = "none";
    }
  });
  slider.style.transform = `translateX(${-index * imgWidth}px)`;
}
nextBtn.addEventListener("click",() =>{
  if (index < images.length -visibleCount){
    index++;
    updateImages();
    
  }
});
prevBtn.addEventListener("click",()=>{
if(index > 0){
  index--;
  updateImages();
}


});
updateImages();


document.getElementById("admissionForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const surname = document.getElementById("surname").value;
    const firstname = document.getElementById("firstname").value;
    const thirdname = document.getElementById("thirdname").value;
    const studentClass = document.getElementById("class").value;
    const phone = document.getElementById("fatherPhone").value;
    const call = document.getElementById("motherPhone").value;
      const age = document.getElementById("age").value;

    let admissions = JSON.parse(localStorage.getItem("admissions")) || [];
    admissions.push({
        name: surname + " " + firstname + " " + thirdname,
        class: studentClass,
        phone: phone,
        call: call,
        age: age,
        date: new Date().toLocaleString()
    });
    localStorage.setItem("admissions", JSON.stringify(admissions));

    const schoolWhatsApp = "2347055926281"; // CHANGE TO SCHOOL NUMBER
    const message = `NEW ADMISSION ALERT 🏫

Student Name: ${surname} ${firstname} ${thirdname}
Class Applied: ${studentClass}
Mother's Phone: ${call}
Father's Phone: ${phone}
Age: ${age}
Date: ${new Date().toLocaleString()}
`;

    const whatsappURL = `https://wa.me/${schoolWhatsApp}?text=${encodeURIComponent(message)}`;
    window.open(whatsappURL, "_blank");

    alert(" Your Form submitted successfully!");
    this.reset();
});
function calculateAge(){
    const dob = new
    Date(document.getElementById("dob").value);
    const today = new Date();
age.style.backgroundColor ="white";
    let age = today.getFullYear() - dob.getFullYear();
    const  m = today.getMonth() -
    dob.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < dob.getDate())) {
        age--;
    }
    document.getElementById("age").value = age;
};



    const contactForm = document.querySelector("form.form-container");

    if (contactForm) {
      contactForm.addEventListener("submit", function (e) {
        const parentName = contactForm.querySelector('input[name="Parent Name"]').value.trim();
        const parentEmail = contactForm.querySelector('input[name="Parent Email"]').value.trim();
        const academicYear = contactForm.querySelector('select[name="Academic Year"]').value;
        const message = contactForm.querySelector('textarea[name="Message"]').value.trim();
        const phoneNumber = contactForm.querySelector('input[name="Phone Number"]').value.trim();

        if (!parentName || !parentEmail || !academicYear) {
          e.preventDefault();
          alert("Please fill all required fields before submitting.");
          return;
        }

        alert("Form submitted successfully and sent to school gmail.");
      });
    }





