// funcao trocar
function trocar (cor){
document.body.style.background=cor;
}

//funcao slideshow

// declarando um aray de imagens

let imagens=[
    "src/assets/david2.jpg",
    "src/assets/david3.jpg",
    "src/assets/grandaum.jpg"

];

//declarando as variaveis

let i=0;
let tempo = 5000; //milisegundos
 
// funcao 

function slideshow(){
    document.getElementById("image").src=imagens[i];
    i++;
    if(i==imagens.length){
        i=0;
    }
    setTimeout(slideshow,tempo)//callback 
}
slideshow();