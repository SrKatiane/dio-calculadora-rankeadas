const heroi = {
    qtd_vitorias: 20,
    qtd_derrotas: 5
}

function desempenho(qtd_vitorias, qtd_derrotas) {
    let saldo = qtd_vitorias - qtd_derrotas
    return saldo
}

function verificaNivel(qtd_vitorias) {
    let nivel = ""

    if (qtd_vitorias < 10) {
        nivel = "Ferro"
    } else if (qtd_vitorias >= 11 && qtd_vitorias <= 20) {
        nivel = "Bronze"
    } else if (qtd_vitorias >= 21 && qtd_vitorias <= 50) {
        nivel = "Prata"
    } else if (qtd_vitorias >= 51 && qtd_vitorias <= 80) {
        nivel = "Ouro"
    } else if (qtd_vitorias >= 81 && qtd_vitorias <= 90) {
        nivel = "Diamante"
    } else if (qtd_vitorias >= 91 && qtd_vitorias <= 100) {
        nivel = "Lendário"
    } else {
        nivel = "Imortal"
    }

    return nivel
}

const saldo = desempenho(heroi.qtd_vitorias, heroi.qtd_derrotas)
const nivel = verificaNivel(heroi.qtd_vitorias)

console.log(`O Herói tem de saldo de ${saldo} está no nível de ${nivel}`)
