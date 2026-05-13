function showPaymentDetails(method) {
    const creditCardDetails = document.getElementById('credit-card-details');
    const pixDetails = document.getElementById('pix-details');
    const boletoDetails = document.getElementById('boleto-details');

    // Esconde todos os detalhes
    creditCardDetails.style.display = 'none';
    pixDetails.style.display = 'none';
    boletoDetails.style.display = 'none';

    // Mostra os detalhes de acordo com a seleção
    if (method === 'credit-card') {
        creditCardDetails.style.display = 'block';
        generateNumberInstalltements();
        localStorage.setItem("method", "CARTAO");
    } else if (method === 'pix') {
        pixDetails.style.display = 'block';
        localStorage.setItem("method", "PIX");
    } else if (method === 'boleto') {
        boletoDetails.style.display = 'block';
        localStorage.setItem("method", "BOLETO");
    }
}
function loadData() {
    const div = document.querySelector("#container_order");

    const items = JSON.parse(localStorage.getItem("cart"));
    let total = 0;
    items.map((index) => {
        total += parseFloat(index.quantity * index.price);

        div.innerHTML += `
           <div class="order-summary">
                <p><strong>Produto:</strong> ${index.name}</p>
                <p><strong>Valor:</strong> R$ ${index.price}</p>
                <p><strong>Quantidade:</strong> ${index.quantity}</p>
            </div>
        
        `
    })
    div.innerHTML += `
        <p class="total"><strong>Total:</strong> R$ ${total}</p> 
        <button onclick="proximaTela()">Continuar</button>
    `
}
function generateNumberInstalltements() {
    const items = JSON.parse(localStorage.getItem("cart"));
    const div = document.querySelector("#quantidade_parcelas")
    let totalProducts;
    totalProducts = items.reduce((acc, item) => {
        return acc + parseFloat(item.price * item.quantity);
    }, 0);
    for (let i = 1; i <= 5; i++) {
        let value = totalProducts / i;
        div.innerHTML += `
               <option value="${i}">${i} x de ${formatToBRL(value)} sem juros</option>
        `
    }
}
function formatToBRL(value) {
    return new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    }).format(value);
}
function validateCardDetails() {
    const cardNumber = document.querySelector('input[placeholder="Número do Cartão"]');
    const cardName = document.querySelector('input[placeholder="Nome Impresso no Cartão"]');
    const cardExpiry = document.querySelector('input[placeholder="Validade (MM/AA)"]');
    const cardCVC = document.querySelector('input[placeholder="Código de Segurança"]');

    if (!cardNumber.value.trim()) {
        alert('Por favor, preencha o número do cartão.');
        return false;
    }
    if (!cardName.value.trim()) {
        alert('Por favor, preencha o nome impresso no cartão.');
        return false;
    }
    if (!cardExpiry.value.trim()) {
        alert('Por favor, preencha a validade do cartão.');
        return false;
    }
    if (!cardCVC.value.trim()) {
        alert('Por favor, preencha o código de segurança.');
        return false;
    }

    return true;
}
function proximaTela() {
    const creditCardDetails = document.getElementById('credit-card');
    if (creditCardDetails.checked) {
        if (validateCardDetails()) {
            window.location.replace("../ConfirmarPedido/ConfirmarPedido.html");
        }

    }
    else {
        window.location.replace("../ConfirmarPedido/ConfirmarPedido.html");
    }


}
function testeFetch() {
    const idClient = localStorage.getItem("id_client");
    const idAddress = localStorage.getItem("id_address");
    const cart = JSON.parse(localStorage.getItem("cart"));
    const url = "http://localhost:8080/order";
    const Json = JSON.stringify({
        clientId: idClient,
        addressId: idAddress,
        lsItems: cart,
        frete: 20.0
    })

    fetch(url, {
        method: "POST",
        body: Json,
        headers: {
            "Content-Type": "application/json",
        },
    })
        .then((resp) => resp.json())
        .then((res) => console.log(res))
        .catch((err) => console.log(err));
}
