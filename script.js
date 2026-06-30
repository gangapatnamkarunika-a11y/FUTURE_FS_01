// Typing Effect

const text = [
"Web Developer",
"AI Enthusiast",
"Python Programmer",
"Flutter Developer"
];

let i = 0;
let j = 0;
let current = "";
let isDeleting = false;

function type(){

current = text[i];

document.getElementById("typing").innerHTML =
current.substring(0,j);

if(!isDeleting){

j++;

if(j>current.length){

isDeleting=true;

setTimeout(type,1000);

return;

}

}

else{

j--;

if(j==0){

isDeleting=false;

i++;

if(i==text.length)
i=0;

}

}

setTimeout(type,120);

}

type();


// Dark Mode

const btn=document.getElementById("themeBtn");

btn.onclick=()=>{

document.body.classList.toggle("dark");

}

// Contact Form

document.getElementById("form")
.addEventListener("submit",function(e){

e.preventDefault();

alert("Message Sent Successfully!");

this.reset();

});

// Back To Top

let topBtn=document.getElementById("topBtn");

window.onscroll=function(){

if(document.documentElement.scrollTop>300){

topBtn.style.display="block";

}

else{

topBtn.style.display="none";

}

}

topBtn.onclick=function(){

window.scrollTo({

top:0,

behavior:"smooth"

});

}