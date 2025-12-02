let backgroundColour = document.getElementById("backgroundColour");
let fontColour = document.getElementById("fontColour");
let fontSize = document.getElementById("fontSize");
let fontWeight = document.getElementById("fontWeight");
let padding = document.getElementById("padding");
let borderRadius = document.getElementById("borderRadius");

let customBtn = document.getElementById("customBtn");

function onApply(){

    customBtn.style.backgroundColor = backgroundColour.value;
    customBtn.style.color = fontColour.value;
    customBtn.style.fontSize = fontSize.value + "px";
    customBtn.style.fontWeight = fontWeight.value;
    customBtn.style.padding = padding.value + "px";
    customBtn.style.borderRadius = borderRadius.value + "px";

}

