async function loadData(){
    const cart = JSON.parse(localStorage.getItem("cart"));
    const div = document.querySelector("#ul_items");
    let totalPrice;
    getAddress();
   
    cart.forEach((index) => {
        div.innerHTML += `
        <li><strong>Nome Produto:</strong> ${index.name}, <strong>valor unitário:</strong> ${formatToBRL(index.price)} <strong>quantidade:</strong> ${index.quantity}</li>
       `
    })
    totalPrice = cart.reduce((acc, item) => {
        return acc + parseFloat(item.price * item.quantity);
    }, 0);
    

    document.querySelector("#total_price").textContent = `Total: ${formatToBRL(totalPrice)}`;
    document.querySelector("#method_payment").textContent =`Forma de pagamento: ${localStorage.getItem("method")}`
    document.querySelector("#frete").textContent = `Frete: ${formatToBRL(localStorage.getItem("frete"))}`;
}
function fetchOrder(){
    const idClient = localStorage.getItem("id_client");
    const idAddress = localStorage.getItem("id_address");
    const cart = JSON.parse(localStorage.getItem("cart"));
    const methodPayment = localStorage.getItem("method");
    const frete = localStorage.getItem("frete");
   
    const url = "http://localhost:8080/order";
    const Json = JSON.stringify({
        clientId: idClient,
        addressId: idAddress,
        lsItems: cart,
        methodPayment,
        frete
    })

    fetch(url, {
        method: "POST",
        body: Json,
        headers: {
            "Content-Type": "application/json",
        },
    })
        .then((resp) => resp.json())
        .then((res) => {
            console.log(res);
            alert(`Pedido criado com sucesso \n Número do pedido: ${res.id} \n Total: ${formatToBRL(res.totalPrice)}`)
            window.location.replace("../TelaDetalhesCliente/TelaDetalhesCliente.html");
        })
        .catch((err) => console.log(err));
        localStorage.removeItem("cart");
}

async function getAddress(){
    const idAddress = localStorage.getItem("id_address");
    const url = `http://localhost:8080/address/one/${idAddress}`;
    let address = [];
    await fetch(url)
    .then((res) => res.json())
    .then((resp) => address = resp)
    .catch((err) => console.log(err))
    
    document.querySelector("#cep").textContent = `CEP:${address.cep}`;
    document.querySelector("#street").textContent = `Rua: ${address.logradouro}`
    document.querySelector("#number").textContent = `Número: ${address.number}`
}


function formatToBRL(value) {
    return new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    }).format(value);
}
function backPage(){
    window.location.replace("../Pagamento/FormaPagamento.html")
}