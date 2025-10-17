const knob = document.getElementById("knob");
const points = document.querySelectorAll(".point");
const progressDiv = document.querySelector(".progressdiv");
const color = document.querySelector(".color")
const imag = document.querySelector("img");
let pos1 = 0;
let pos2 = 0;
let isDragging = false;


// let StartY1 = 0;
// let heightDifference = 0;
// imag.addEventListener("mousedown",imgmouseDownFunc);
// function imgmouseDownFunc(e){
//     StartY1=e.clientY;
//     document.addEventListener("mousemove",imgmouseMoveFunc);
//     document.addEventListener("mouseup",imgmouseUpFunc);

// }
// let posY1=0;
// let posY2=0;
// function imgmouseMoveFunc(e){
//     e.preventDefault();
//     heightDifference =StartY1-e.clientY;
// }
// function imgmouseUpFunc(e){
//     console.log("position1:",StartY1);
//     console.log("position2:",e.clientY);
//     console.log("Height Difference is ",heightDifference);
//     document.removeEventListener("mousemove",imgmouseMoveFunc);
//     document.removeEventListener("mouseup", imgmouseUpFunc);
// }

knob.addEventListener("mousedown", mouseDownFunc);

function mouseDownFunc(e) {
    // if(isDragging) return;
    isDragging = true;
    e.preventDefault();
    pos2 = e.clientX;//Initial Position
    // console.log("Drag Starting at position",knob.offsetLeft);
    // console.log("Left Width of ProgressDiv is: ",progressDiv.getBoundingClientRect().left);
    // console.log("Right Width of ProgressDiv is: ",progressDiv.getBoundingClientRect().right);
    // console.log("Width of ProgressDiv is: ",progressDiv.getBoundingClientRect().width);
    document.addEventListener("mousemove", mouseMoveFunc);
    document.addEventListener("mouseup", mouseUpFunc);
}

function mouseMoveFunc(e) {
    if (e.clientX > progressDiv.getBoundingClientRect().left && e.clientX < progressDiv.getBoundingClientRect().right) {
        pos1 = pos2 - e.clientX;//initialPosition - Current Virtual Position
        pos2 = e.clientX;
        // let progressdivWidth=progressDiv.getBoundingClientRect().width;
        // let newMovement=((knob.offsetLeft-pos1)/progressdivWidth)*100;


        let closestPoint = null;
        let minDistance = Infinity;
        let closestIndex = 0;
        points.forEach((point, index) => {
            let pointX = point.getBoundingClientRect().left;
            let distance = Math.abs(pointX - pos2);

            if (distance < minDistance) {
                minDistance = distance;
                closestPoint = pointX;
                closestIndex = index;
            }
        });
        // autoChange(closestPoint,minDistance,closestIndex);

        knob.style.left = `${knob.offsetLeft - pos1}px`;
        color.style.width = knob.style.left;
        let abc = (100 / 12) * closestIndex;
        imag.style.transform = `translateY(-${abc}%)`
        // imag.src = `./WalletImages/images${closestIndex}.jpg`;
    }
}
// function autoChange(closestPoint,minDistance,closestIndex){
//     points.forEach((point, index) => {
//         let pointX = point.getBoundingClientRect().left;
//         let distance = Math.abs(pointX - pos2);

//         if (distance < minDistance) {
//             minDistance = distance;
//             closestPoint = pointX;
//             closestIndex = index;
//         }
//         return minDistance, closestPoint, closestIndex;
//     });
// }

function mouseUpFunc() {
    // console.log("Drag ending at position",pos2);
    let closestPoint = null;
    let minDistance = Infinity;
    let closestIndex = 0;
    // autoChange(closestPoint,minDistance,closestIndex);

    points.forEach((point, index) => {
        let pointX = point.getBoundingClientRect().left;
        // console.log(pointX);
        let distance = Math.abs(pointX - pos2);
        // console.log("Distance:",distance);
        if (distance < minDistance) {
            minDistance = distance;
            closestPoint = pointX;
            closestIndex = index;
            // console.log("MinDis",minDistance)
            // console.log("closestPath:",closestPoint);
        }
    });
    if (closestPoint !== null) {
        knob.style.left = `${closestPoint - progressDiv.getBoundingClientRect().left}px`; //moves to the final position
        color.style.width = knob.style.left;
        let abc = (100 / points.length-1) * closestIndex;
        imag.style.transform = `translateY(-${abc}%)`
        // imag.src = `./WalletImages/images${closestIndex}.jpg`;

    }
    document.removeEventListener("mousemove", mouseMoveFunc);
    document.removeEventListener("mouseup", mouseUpFunc);
    isDragging = false;
}