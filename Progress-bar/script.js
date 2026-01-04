let count=0;
let seconds=5;
let progress = document.querySelector(".progress-bar");
let percent = document.querySelector(".percentage");

let interval= setInterval(
    function(){
    if(count <=99){
        count++;
        progress.style.width = `${count}%`;
        percent.textContent= `${count}%`;
    }
    else{
        document.querySelector("h2").textContent="Successfully Downloaded.";
        clearInterval(interval);
    }
},
 (seconds * 1000) / 100
);