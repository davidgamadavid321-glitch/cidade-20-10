alert("saibam mais sobre o quiz")

const perguntas=[
{
    pergunta:"pergunta numero 1\n Opcao A) A\n Opcao B) B\n Opcao C) C\n",
    resposta:"A" 
},
{
    pergunta:"pergunta numero 1\n Opcao A) A\n Opcao B) B\n Opcao C) C\n",
    resposta:"B" 
},
{
    pergunta:"pergunta numero 1\n Opcao A) A\n Opcao B) B\n Opcao C) C\n",
    resposta:"C" 
},
];
//declarando a variavel de acertos que recebe 0
let acertos=0;

//criar um laco de repeticao para verificar as perguntas

for(let i=0;i<perguntas.length;i++){
    const respostaUsuario=prompt(perguntas[i].pergunta);

    //verifica se o que o usuario digitou for minusculo e se nao for converte para ser
    if(respostaUsuario.toLowerCase() === perguntas[i].resposta.toLocaleLowerCase()){
        acertos++;
    }
}
document.getElementById("msg").innerHTML=(`voce acertou ${acertos} de ${perguntas.length} perguntas`)