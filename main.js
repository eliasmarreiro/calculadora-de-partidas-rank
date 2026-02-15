function getVariable(){
    if(saldoDeVitorias <= 10) return "Ferro";
    else if(saldoDeVitorias <= 20) return "Bronze";
    else if(saldoDeVitorias <= 50) return "Prata";
    else if(saldoDeVitorias <= 80) return "Ouro";
    else if(saldoDeVitorias <= 90) return "Diamante";
    else if(saldoDeVitorias <= 100) return "Lendario";
    else return "Imortal"
}

let victory = 10
let defeat = 0

let saldoDeVitorias = victory - defeat
let elo = getVariable()

console.log(`O jogador tem o saldo de: ${saldoDeVitorias} e esta no Elo: ${elo}`)