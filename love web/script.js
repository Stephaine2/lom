function sayNo() {
    document.getElementById("errorMsg").innerHTML ="💔 Try again please:(";
  
}

function sayYes() {
    document.getElementById("page1").classList.remove("active");
    document.getElementById("page2").classList.add("active");
}

function openGift() {
    document.getElementById("page2").classList.remove("active");
    document.getElementById("page3").classList.add("active");
}
function openLetter() {
    document.getElementById("letter").style.display = "flex";
}

function closeLetter() {
    document.getElementById("letter").style.display = "none";
}

