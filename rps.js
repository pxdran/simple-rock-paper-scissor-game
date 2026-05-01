//darkmode toggle

let toggleBtn = document.querySelector("#toggleBtnId");

function darkmodeToggle(){
  document.body.style.background = "black";
  document.body.style.color = "white";
  document.header.style.borderBottom = "2px solid white";
  toggleBtn.textContent = "Lightmode";
  toggleBtn.style.border = "2px solid white";
  toggleBtn.style.padding = "2px 5px";
}


