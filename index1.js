const knob=document.getElementById("knob");

knob.addEventListener("mousedown",mouseDownFunc);
let StartX=0;
let EndX=0;
function mouseDownFunc(e){
    e.preventDefault();
    let startX=e.clientX;
    document.addEventListener("mousemove",mouseMoveFunc);
}
function mouseMoveFunc(e){
    EndX=StartX-e.clientX;
    console.log(EndX);
}