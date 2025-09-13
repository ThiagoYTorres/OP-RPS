const options = document.querySelectorAll('button')
const resultado = document.querySelector('.res')

/**
 * @param {Event} e
 */

let humanscore = 0;
let computerscore = 0;
let roundes = 0;

let resHuman
let resComp
jogar()

function jogar() {
  options.forEach((item)=>{
    item.addEventListener('click',(e)=>{ 
    setTimeout(() => {
    resHuman = selectedOption(e)
    resComp = getComputerChoice();
    round(resHuman, resComp);
    return resComp,resHuman
    },1500)
    })
  })
}

  function selectedOption(e){
    let resposta = '' 
      if(e.target.textContent == "Pedra"){
        let resposta = 'Pedra'
          return resposta
        }
      else if(e.target.textContent == "Papel"){
        let resposta = 'Papel'
          return resposta 
        }
      else if(e.target.textContent == "Tesoura"){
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
  if (resposta1 == resposta2) {
    resultado.innerHTML = `EMPATE você escolheu ${resHuman} e o Computador escolheu ${resComp}`;
  }
  if (resposta1 == "Pedra" && resposta2 == "Papel") {
    alert("Comp ganhou");
    return computerscore++;
  } else if (resposta1 == "Pedra" && resposta2 == "Tesoura") {
    alert("Voce ganhou");
    return humanscore++;
  } else if (resposta1 == "Tesoura" && resposta2 == "Papel") {
    alert("Voce ganhou");
    return humanscore++;
  } else if (resposta1 == "Tesoura" && resposta2 == "Pedra") {
    alert("Comp ganhou");
    return computerscore++;
  } else if (resposta1 == "Papel" && resposta2 == "Tesoura") {
    alert("Comp ganhou");
    return computerscore++;
  } else if (resposta1 == "Papel" && resposta2 == "Pedra") {
    alert("Voce ganhou");
    return humanscore++;
  }
}
