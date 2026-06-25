document.addEventListener('DOMContentLoaded', () => {
    const btnCalculate = document.getElementById('btnCalculate');
    const productSelect = document.getElementById('productSelect');
    const quantityInput = document.getElementById('quantityInput');
    const resultPrice = document.getElementById('resultPrice');

    btnCalculate.addEventListener('click', () => {
        const price = parseFloat(productSelect.value);
        const quantity = parseInt(quantityInput.value);
        const productName = productSelect.options[productSelect.selectedIndex].text.split(' - ')[0];

        if (isNaN(quantity) || quantity <= 0) {
            resultPrice.style.display = 'block';
            resultPrice.style.backgroundColor = '#fce4d6';
            resultPrice.style.borderLeftColor = '#c65911';
            resultPrice.textContent = 'Por favor, insira uma quantidade válida.';
            return;
        }

        const total = price * quantity;
        
        // Formata o valor final para a moeda local Real (R$)
        const formattedTotal = total.toLocaleString('pt-BR', {
            style: 'currency',
            currency: 'BRL'
        });

        resultPrice.style.display = 'block';
        resultPrice.style.backgroundColor = '#e2f0d9';
        resultPrice.style.borderLeftColor = '#385723';
        resultPrice.textContent = `Previsão do pedido: ${quantity}x ${productName} = Total de ${formattedTotal}`;
    });
});
