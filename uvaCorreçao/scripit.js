
 const idade = +prompt('digite sua idade');

if(idade >= 18) {
    alert('você eh maior de idade!')
 }

const nota = +prompt('digite sua nota');

if(nota >= 7) {
    alert('aluno aprovado!')
}


 const velocidade = +prompt('digite sua velocidade');

 if (velocidade >= 80) {
    alert('você foi multado' + ' ' + 'km/h')
}



 const numero = +prompt('digite um numero');

 if(numero > 0){
     alert('numero positivo');
}



 const idade = +prompt('digite sua idade');

 if(idade >= 16){
     alert('pode votar!')
 }

 
 const valorCompra = +prompt('digite o valor da compra!');

if(valorCompra > 100) {
     alert('voce ganhou desconto!');
 }


 const temperatura = +prompt('digite a temperatura atual');

 if (temperatura <= 0) {
     alert('estupidamente frio!');
 }

 if (temperatura > 0 && temperatura <= 10) {
    alert('bem frio')
 }

 if (temperatura > 10 && temperatura <= 15) {
     alert('ta frio ainda!')
 }

 if (temperatura > 15 && temperatura <= 25) {
    alert('da pra aguenta!')
 }

 if (temperatura > 25 && temperatura <= 30) {
     alert('ta bom em!')
 }


 if (temperatura > 30) {
   alert('agora ta quente!')
}


const usuario = prompt('digite seu usuario');
const senha = prompt('digite sua senha');


if (senha == 'a1a2a3a4'
    && (usuario == 'admin' || usuario == 'ze')) {
    alert('senha valida!')
}
else {
    alert('senha ou usuário invalido!')
}

