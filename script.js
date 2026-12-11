const m1=document.getElementById("mark1");
const m2=document.getElementById("mark2");
const m3=document.getElementById("mark3");

const button = document.getElementById("Calculate");
const result = document.getElementById("result");

button.addEventListener("click",function(){
    const mark1=Number(m1.value);
    const mark2=Number(m2.value);
    const mark3=Number(m3.value);

    const total=mark1+mark2+mark3;
    const average=total/3;

    if(mark1>=35 && mark2>=35 && mark3>=35){
        result.textContent="PASS";
    }else{
        result.textContent="FAIL";
    }
    result.textContent+="Total:"+total+ "Average:"+average.toFixed(3);
});