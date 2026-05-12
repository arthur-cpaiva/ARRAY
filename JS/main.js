const nome = [], nota1sem = [], nota2sem = [], media = [];

let contador = 0, qtdAluno;

qtdAluno = Number(prompt("Quantos alunos serão cadastrados?"));

do {

    nome[contador] = prompt("Qual o seu nome?")

    nota1sem[contador] = Number(prompt("Qual a foi a nota do primeiro semestre?"));

    nota2sem[contador] = Number(prompt("Qual a foi a nota do segundo semestre?"));

    media[contador] = (nota1sem[contador] + nota2sem[contador]) / 2;

    contador++;
} while (contador != qtdAluno); //fica no loop enquanto a condição for verdadeira, quando for falsa sai do loop

contador = 0

do {
    alert("Nome do Aluno:"  +  nome[contador] + 
        "\nmedia:"  +  media[contador]);
    contador++;
} while (contador != qtdAluno);
