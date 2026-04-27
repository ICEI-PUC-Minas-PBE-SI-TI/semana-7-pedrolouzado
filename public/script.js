

let nome = prompt("Digite seu nome:");


let renda = pedirNumero("Digite sua renda mensal:");

let qtdDespesas = pedirNumero("Quantas despesas você quer informar? (1 a 5)");

// Limite entre 1 e 5
if (qtdDespesas < 1) {
    qtdDespesas = 1;
} else if (qtdDespesas > 5) {
    qtdDespesas = 5;
}


// validar número
function pedirNumero(mensagem) {
    let valor;
    while (true) {
        valor = Number(prompt(mensagem));
        if (!isNaN(valor)) {
            return valor;
        } else {
            alert("Digite um número válido!");
        }
    }
}

// 3. Lançamento de despesas 
let totalDespesas = 0;

for (let i = 1; i <= qtdDespesas; i++) {
    let despesa = pedirNumero(`Digite o valor da despesa ${i}:`);
    totalDespesas += despesa;
}

// 4. Análise 
let mensagem = "";
let sobra = renda - totalDespesas;

if (totalDespesas > renda) {
    mensagem = "⚠️ Atenção: você gastou mais do que ganhou.";
} else {
    if (sobra >= renda * 0.3) {
        mensagem = " Ótimo: boa margem de sobra.";
    } else {
        mensagem = " Ok: dá para melhorar a sobra.";
    }
}

// 5. Saída final
let resultado = `
Nome: ${nome}
Renda: R$ ${renda.toFixed(2)}
Despesas: R$ ${totalDespesas.toFixed(2)}
Sobra: R$ ${sobra.toFixed(2)}

${mensagem}
`;

alert(resultado);
console.log("===== RESULTADO DO ORÇAMENTO =====");
console.log(resultado);