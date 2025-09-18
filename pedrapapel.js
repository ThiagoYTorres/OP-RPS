const resultado = document.querySelector('.res')
const pedra = document.querySelector('.rock')
const papel = document.querySelector('.paper')
const tesoura = document.querySelector('.scis')
const body = document.querySelector('body')
/**
 * @param {Event} e
 */

let humanscore = 0;
let computerscore = 0;
let roundes = 0;

let resHuman
let resComp
jogar()

function jogar(){
      body.addEventListener('click',(e)=>{ 
        console.log(e)
      setTimeout(() => {
          console.log(e)
            resHuman = selectedOption(e)
            resComp = getComputerChoice();
            round(resHuman, resComp);
            return resComp,resHuman
      },1500)
      })
  
}


    body.addEventListener( 'click', (e) => {
       let resposta = '' 
      if(e.target.classList.contains('rock')){
        let resposta = 'Pedra'
          return resposta
        }
      else if(e.target.classList.contains('paper')){
        let resposta = 'Papel'
          return resposta 
        }
      else if(e.target.classList.contains('scis')){
        let resposta = 'Tesoura'
          return resposta
        }
      return resposta
      
    })
  
  function selectedOption(e){
    console.log(e.target)
    let resposta = '' 
      if(e.target.classList.contains('rock')){
        let resposta = 'Pedra'
          return resposta
        }
      else if(e.target.classList.contains('paper')){
        let resposta = 'Papel'
          return resposta 
        }
      else if(e.target.classList.contains('scis')){
        let resposta = 'Tesoura'
          return resposta
        }
      return resposta
      }

function getComputerChoice() {
  if (Math.random() < 0.1 || Math.random() < 0.3) {
    let resposta = "Pedra";
    return resposta;
  }
  if (Math.random() < 0.4 || Math.random() < 0.6) {
    let resposta = "Papel";
    return resposta;
  }
  if (Math.random() < 0.7 || Math.random() < 1) {
    let resposta2 = "Tesoura";
    return resposta2;
  }
}

function round(resposta1, resposta2) {
    resultado.innerHTML = ''
  if (resposta1 == resposta2) {
    resultado.innerHTML += `EMPATE! você escolheu ${resHuman} e o Computador escolheu ${resComp}`
  }
  if (resposta1 == "Pedra" && resposta2 == "Papel") {
     resultado.innerHTML += `PERDEU! você escolheu ${resHuman} e o Computador escolheu ${resComp}`
    return computerscore++;
  } else if (resposta1 == "Pedra" && resposta2 == "Tesoura") {
     resultado.innerHTML += `GANHOU! você escolheu ${resHuman} e o Computador escolheu ${resComp}`
    return humanscore++;
  } else if (resposta1 == "Tesoura" && resposta2 == "Papel") {
     resultado.innerHTML += `GANHOU! você escolheu ${resHuman} e o Computador escolheu ${resComp}`;
    return humanscore++;
  } else if (resposta1 == "Tesoura" && resposta2 == "Pedra") {
     resultado.innerHTML += `PERDEU! você escolheu ${resHuman} e o Computador escolheu ${resComp}`;
    return computerscore++;
  } else if (resposta1 == "Papel" && resposta2 == "Tesoura") {
     resultado.innerHTML += `PERDEU! você escolheu ${resHuman} e o Computador escolheu ${resComp}`;
    return computerscore++;
  } else if (resposta1 == "Papel" && resposta2 == "Pedra") {
     resultado.innerHTML += `GANHOU! você escolheu ${resHuman} e o Computador escolheu ${resComp}`;
    return humanscore++;
  }
}
