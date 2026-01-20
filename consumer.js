async function converter() {
    const valorEmReal = document.getElementById('valorReal').value;
    const divResultado = document.getElementById('resultado');
    const spinner = document.getElementById('spinner')

    // Se o campo estiver vazio, limpa o resultado
    if (valorEmReal <= 0 || valorEmReal === "") {
        divResultado.innerHTML = "<p>Digite um valor válido...</p>";
        return;
    }
    spinner.style.display = "block"; 
    divResultado.innerHTML = "";

    const url = 'https://economia.awesomeapi.com.br/json/last/USD-BRL,EUR-BRL,BTC-BRL';

    try {
        const response = await fetch(url);
        const data = await response.json();

        // Pegamos as cotações (bid)
        const cotacaoDolar = parseFloat(data.USDBRL.bid);
        const cotacaoEuro = parseFloat(data.EURBRL.bid);
        const cotacaoBTC = parseFloat(data.BTCBRL.bid);

        // Cálculos de conversão
        const totalDolar = (valorEmReal / cotacaoDolar).toFixed(2);
        const totalEuro = (valorEmReal / cotacaoEuro).toFixed(2);
        const totalBTC = (valorEmReal / cotacaoBTC).toFixed(8); // BTC usa mais casas

        // Exibe na tela
        divResultado.innerHTML = `
            <div class="item">
                <span class="moeda">Dólar (USD):</span>
                <span class="valor">$ ${totalDolar}</span>
            </div>
            <div class="item">
                <span class="moeda">Euro (EUR):</span>
                <span class="valor">€ ${totalEuro}</span>
            </div>
            <div class="item">
                <span class="moeda">Bitcoin (BTC):</span>
                <span class="valor">₿ ${totalBTC}</span>
            </div>
        `;

    } catch (error) {
        divResultado.innerHTML = "<p style='color:red'>Erro ao conectar com a API.</p>";
    }
    finally {
        // --- PASSO 3: ESCONDER O SPINNER (OCORRENDO ERRO OU SUCESSO) ---
        spinner.style.display = "none";
    }
}