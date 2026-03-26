let y = true
let x = false;
function Deslize() {
            document.getElementById("header").style.transform = "translate(400px,0)";
            document.getElementById("main").style.filter =
            "blur(2px)";
            x=true
}
function volta(){
        if (x){
            document.getElementById("header").style.transform = "translate(0px,0)";
            document.getElementById("main").style.filter =
            "blur(0px)";
            x = false;
        }
}
function volta2(){
        if (x){
            document.getElementById("header").style.transform = "translate(0px,0)";
            document.getElementById("main").style.filter =
            "blur(0px)";
            x = false;
        }
}

function seta() {
    if (y) {
        document.getElementById("seta").style.transform = "rotate(0deg)";

        let lista = document.getElementsByClassName("list1");
        for (let i = 0; i < lista.length; i++) {
            lista[i].style.display = "block";
        }
        y=false;
    }
    else {
        document.getElementById("seta").style.transform = "rotate(180deg)";

        let lista = document.getElementsByClassName("list1");
        for (let i = 0; i < lista.length; i++) {
            lista[i].style.display = "none";
        }
        y=true;
    }
}

function foco() {
    document.getElementById("img1").style.transform = "scale(1.1)"
}