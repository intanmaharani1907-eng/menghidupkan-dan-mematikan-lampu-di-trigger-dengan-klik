const lamp = document.getElementById("lamp");
let isOn = false;

lamp.addEventListener("click", function () {
    if (isOn) {
        lamp.src = "https://www.w3schools.com/js/pic_bulboff.gif";
        isOn = false;
    } else {
        lamp.src = "https://www.w3schools.com/js/pic_bulbon.gif";
        isOn = true;
    }
});
