let inputVal = document.getElementById('inputVal');
let button = document.querySelectorAll('button');
let screenValue = '';
for (let i=0; i<button.length; i++){
    button[i].addEventListener('click', (e)=>{
       let numberEntered = e.target.innerText;
        if (numberEntered ==='C'){
            inputVal.value = '';
            screenValue = '';
        }
        else if(numberEntered === '='){
            inputVal.value = eval(screenValue);
        }
        else{
            screenValue+= numberEntered;
            inputVal.value=screenValue;
        }
    })
}