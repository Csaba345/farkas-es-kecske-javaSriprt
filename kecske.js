const KECSKE="kepek/kecske2.png";
const KAPOSZTA="kepek/kaposzta.png";
const FARKAS="kepek/farkas.png";

const balLista=[FARKAS];
const csonakLista=[KECSKE];
const jobbLista=[KAPOSZTA];

const BALPARTELEM=document.querySelector("#bal p");
const JOBBPARTELEM=document.querySelector("#jobb p");
const CSONAKELEM=document.querySelector("#csonak");
const BALGOMB=document.querySelector(".balra")
const JOBBGOMB=document.querySelector(".jobbra")

BALGOMB.addEventListener("click",function(){
    irany=true
    CSONAKELEM.computedStyleMap.backgroundPostion="left"
    CSONAKELEM
})
JOBBGOMB.addEventListener("click",function(){
    irany=false
})

function megjelenit(lista=[], szuloElem,hely=""){
    
    let htmlSzoveg=""
    for (let index = 0; index < lista.length; index++) {
        htmlSzoveg += `<img scr="${lista[index]}" alt="id=${hely}_${index}">`;
        
    }
    console.log(htmlSzoveg)
    szuloElem.innerHTML+=htmlSzoveg;

    
}
function init() {
    megjelenit(balLista, BALPARTELEM,"b");
    megjelenit(jobbLista, JOBBPARTELEM,"j");
    megjelenit(csonakLista, CSONAKELEM,"cs");
    esemenykezelok()
}
init()
function esemenykezelok() {
    const KEPEKElEM=document.querySelectorAll("img")
    console.log(KEPEKElEM)

    for (let index = 0; index < KEPEKElEM.length; index++) {
        KEPEKElEM[index].addEventListener("click", function(event){
            console.log(event.target.id)
            let hely=event.target.id.split("_")[0]
            let i=event.target.id.split("_")[1]
            console.log(hely,i)
            switch (hely) {
                case "b":
                    CSONAKELEM.push(balLista[i]);
                    balLista.splice(i,1)
                    break;
                case "cs":
                    if (irany) {
                        balLista.push(csonakLista[i])
                        csonakLista.splice(i,1)
                    }else{
                        jobbLista.push(csonakLista[i])
                        csonakLista.splice(i,1)
                    }
                    jobbLista.push(csonakLista[i]);
                    csonakLista.splice(i,1)
                case "cs":
                    csonakLista.push(jobbLista[i]);
                    jobbLista.splice(i,1)
                default:
                    break;
            }
        init()
    })
        
        
    }
}

function ellenorzes() {
    
}