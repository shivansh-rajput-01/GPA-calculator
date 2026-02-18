let newFrm = document.querySelector(".form");
let nsem = document.querySelector("#nsem");
let nsemForm = document.querySelector(".form1");
let nsemBtn = document.querySelector(".btn1");
let container = document.querySelector("#cont");
let result = document.querySelector("h3");
let sem;
let semArr = [];
let credits = [22,22,25,23,23,21,19,16];
let mode = document.querySelector(".modeBtn");

newFrm.addEventListener("submit", (evt) => {
    evt.preventDefault();
    fillArr();
    displayResult();
    semArr = [];
    container.children[0].innerText = "";
});

function displayResult(){
    let cgpa = calcGpa();
    if(isNaN(cgpa) || cgpa > 10){
        alert("haha! enter your gpa");
        return;
    }
    if(cgpa >= 9) result.innerText = `Excellent! Your GPA till sem ${sem} is ${cgpa}`;
    else if(cgpa >= 8.5) result.innerText = `Very Good, Your GPA till sem ${sem} is ${cgpa} a little improvement can take to 9`;
    else if(cgpa >= 8) result.innerText = `Good, Your GPA till sem ${sem} is ${cgpa} be consistent you are all fine`;
    else if(cgpa >= 7.5) result.innerText = `Your GPA till sem ${sem} is ${cgpa} can practice more to achieve`;
    else result.innerText = `GPA till sem ${sem} is ${cgpa} you need to improve for on campus`;
}

function calcGpa(){
    let gpa = 0;
    for(let i=1; i<=sem; i++){
        gpa += semArr[i-1]  * credits[i-1];
    }
    console.log(gpa);
    return gpa /= sumArray(credits,sem);
}

function sumArray(semArrays, idx){
    let sum1 = 0;
    for(let i=1; i<=idx; i++){
        sum1 += semArrays[i-1];
    }
    console.log(sum1);
    return sum1;
}

function fillArr(){
    for(let i=1; i<=sem; i++){
        semArr.push(parseFloat(document.querySelector(`.sem${i}`).value));
    }
    console.log(semArr);
}

nsemForm.addEventListener("submit", (evt) => {
    semArr = [];
    evt.preventDefault();
    result.innerText = "";
    sem = nsem.value;
    console.log(sem);
    if(sem <= 0 || sem > 8){
        if(sem <= 0){
            alert("cannot calculate gpa for fresher without any result");
        }else{
            alert("cannot calculate gpa for 8+ sem");
        }
        nsem.value = "";
        container.children[0].innerText = "";
        return;
    }
    nsem.value = "";
    takeInput();
});

function takeInput(){
    container.children[0].innerText = "";
    console.log(sem);
    for(let i=1; i<=sem; i++){
        display(i);
    }
    let newBtn = document.createElement("button");
    newBtn.setAttribute("class",`semBtn`);
    newBtn.innerText = "Submit";
    newFrm.append(newBtn);
}

function display(i){
    console.log("Entered Again");
    let newInp = document.createElement("input");
    newInp.setAttribute("class",`sem${i}`);
    newInp.setAttribute("placeholder",`Enter sgpa of sem${i}`);
    newFrm.append(newInp);
    console.log(`appended sem ${i}`);
}

mode.addEventListener("click", () => {
    document.querySelector("body").classList.toggle("mode");
});
