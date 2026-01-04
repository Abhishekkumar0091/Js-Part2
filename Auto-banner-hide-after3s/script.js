let count = 0;

let hide = document.querySelector(".hide");

let tm = setInterval(function () {
    count++;

    if (count > 10) {
        hide.style.display = "none"; // auto hide
        clearInterval(tm);
    }
},500); 
