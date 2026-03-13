let visor = document.getElementById("txtv")

function addNumero(n){
    visor.value += n
}

function addSinal(s){
    if(s === "C"){
        visor.value = ""
    }else{
        visor.value += s
    }
}

function calcula(){
    visor.value = eval(visor.value)
}