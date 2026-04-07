
// getting the dom element ,step 1
const nameInput = document.getElementById('nameInput');
const classInput = document.getElementById('classInput');
const mathScore = document.getElementById('mathScore');
const engScore = document.getElementById('engScore');
const sciScore = document.getElementById('sciScore');
const btn = document.getElementById("btn");
const resetBtn = document.getElementById('resetBtn');
const outPut = document.getElementById('outPut');
const report = document.getElementById('report');
const error = document.getElementById('error');

const total =document.getElementById("total");
const remark =document.getElementById("remark");
    
///getting the values, setp 2
btn.addEventListener("click" , () =>{
const name = nameInput.value;
const clas = classInput.value;
const mathematics = mathScore.value;
const english = engScore.value;
const science = sciScore.value;

//report.textContent = `My Name is ${name} My Class Is ${clas} My Mathematics Score is ${mathematics} My English Score Is ${english} My Science Score Is ${science}`

});
//reset button
resetBtn.addEventListener("click" , ()=>{
    nameInput.value="";
    classInput.value="";
    mathScore.value="";
    engScore.value="";
    sciScore.value="";
    report.textContent="";
});

//total score 
//variables for collecting user inputs and add the input value together ,step 3 
/*btn.addEventListener("click", () =>{

const studentName =  nameInput.value;
const studentClass =  classInput.value;
const matScore =   mathScore.value;
const engscore =   engScore.value;
const scienceScore =   sciScore.value;*/
//let total = Number(matScore) + Number(engscore) + Number(scienceScore);
//console.log( `matScore + engscore + scienceScore = ${total}` );
//const number = 3;
//let average = total / number;
//console.log(`total / number = ${average} `);
//});
//catching the errors
btn.addEventListener("click", () => {
    const studentName = nameInput.value.trim();
    const studentclass = classInput.value.trim();
    const matScore = mathScore.value.trim();
    const engscore = engScore.value.trim();
    const scienceScore = sciScore.value.trim();

    // Reset error
    error.innerText = "";

    // Extra Rule: Validation
    if (!studentName || !studentclass || !matScore || !engScore || !scienceScore) {
        error.innerText = "Error: Please fill in all fields!";
        return;
    }
});
///grading of result base on input, step 4
let result ="";
btn.addEventListener("click", () => {
    const studentName = nameInput.value;
    const studentClass = classInput.value;  
    const matScore = Number(mathScore.value);
    const engscore = Number(engScore.value);
    const scienceScore = Number(sciScore.value);


    //math logic
    if (matScore >= 70 && matScore <= 100) {
        result.innerText = "excellent";
    } else if (matScore >= 60 && matScore < 70) {
        result.innerText = "Very Good";
    } else if (matScore >= 50 && matScore < 60) {
        result.innerText = "average";
    } else {
        result.innerText = "fail";
    }
    //english logic
    
    if (engscore >= 70 && engscore <= 100) {
        result.innerText = "excellent";
    } else if (engscore >= 60 && engscore < 70) {
        result.innerText = "Very Good";
    } else if (engscore >= 50 && engscore < 60) {
        result.innerText = "average";
    } else {
        result.innerText = "fail";
    }
    //science logic
    
    if (scienceScore >= 70 && scienceScore <= 100) {
        result.innerText = "excellent";
    } else if (scienceScore >= 60 && scienceScore < 70) {
        result.innerText = "Very Good";
    } else if (scienceScore>= 50 && scienceScore < 60) {
        result.innerText = "average";
    } else {
        result.innerText = "fail";
    }
    let total = Number(matScore) + Number(engscore) + Number(scienceScore);
console.log( `matScore + engscore + scienceScore = ${total}` );
const number = 3;
let average = total / number;
console.log(`total / number = ${average} `);
let remark ="";
//remark
if(average >=70){
    remark ="Exellent";
} else if (average >=60){
    remark ="verg good";
} else if (average >=50){
    remark ="good";
} else{
    remark = "fair";
}

    report.textContent = ` My Name Is ${studentName} My Class Is ${studentClass} My mathematic Score Is ${matScore} My English Score is ${engscore} My Science Score Is ${scienceScore}   The Total Is ${total}  And The Average Is ${average} My Performance Is  ${remark}`;

});