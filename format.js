let stars = document.getElementById("stars");
let moon = document.getElementById("moon");
let mountains3 = document.getElementById("mountains3");
let mountain4 = document.getElementById("mountain4");
let river = document.getElementById("river");
let boat = document.getElementById("boat");
let nouvil = document.querySelector(".nouvil");
window.onscroll = function () {
  let value = this.scrollY;
  stars.style.left = value * 2 + "px";
  moon.style.top = value * 4 + "px";
  mountains3.style.top = value + "px";
  river.style.top = value * 1.5 + "px";
  boat.style.top = value + "px";
  boat.style.left = value * 2 + "px";
  nouvil.style.fontSize = value + "px";
  
  if (this.scrollY >= 67) {
    nouvil.style.fontSize = 67 + "px";
    nouvil.style.position = "fixed";
    if (this.scrollY >= 478) {
      nouvil.style.display = "none";
    } else {
      nouvil.style.display = "block";
    }
    if(this.scrollY>=127){
      this.document.querySelector('.main').style.background ='linear-gradient(#11b1b1, #0E0017)'
    }else{
      this.document.querySelector('.main').style.background ='linear-gradient(#1F0017,#0E0017)'
    }
  }
};
