

var display = document.getElementById("display");

var buttons = document.querySelectorAll(".buttons button");

for(var i=0;i<buttons.length; i++){
    buttons[i].onclick = function(){
        var val = this.innerText;

        if(val === 'C'){
            display.value='';
        }
        else if(val=== '='){
            try{
                display.value = eval(display.value);
            }catch(e){
                display.value ='Error';
            }
        }else{
            display.value +=val;
        }
    }
}