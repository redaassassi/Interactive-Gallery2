
function upDate(previewPic) {

    console.log("Mouse over or focus event triggered");

    console.log(previewPic.alt);
    console.log(previewPic.src);

    document.getElementById("image").innerHTML = previewPic.alt;

    document.getElementById("image").style.backgroundImage =
        "url('" + previewPic.src + "')";
}

function undo() {

    console.log("Mouse leave or blur event triggered");

    document.getElementById("image").style.backgroundImage = "url('')";

    document.getElementById("image").innerHTML =
        "Hover over or focus on an image below to display here.";
}

function addTabFocus() {

    console.log("Page loaded: adding tabindex to images");

    let images = document.querySelectorAll(".preview");

    for (let i = 0; i < images.length; i++) {

        images[i].setAttribute("tabindex", "0");

    }
}
