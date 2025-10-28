const light1 = document.getElementById("div-light-1");
const light2= document.getElementById("div-light-2");
const light3 = document.getElementById("div-light-3");

function blinkLight(){
    ;let i=0;
    setInterval(()=>{
        light1.style.backgroundColor="black";
        light2.style.backgroundColor ="black";
        light3.style.backgroundColor ="black";
        if(i==0) light1.style.backgroundColor ="green";
        if(i==1) light2.style.backgroundColor ="red";
        if(i==2) light3.style.backgroundColor="yellow";
        i=(i+1)%3;
    }, 2000)
}
blinkLight()




