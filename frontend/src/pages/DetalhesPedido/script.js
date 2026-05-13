async function loadData() {
    const idOrder = sessionStorage.getItem("id_order");
    const url = `http://localhost:8080/itemorder/${idOrder}`;
    await fetch(url)
        .then((res) => res.json())
        .then((resp) => populateTable(resp))
        .catch((err) => console.log(err))

}
function populateTable(arr) {
    const div = document.querySelector("#tb_products");
    var totalPrice = 0;
    arr.forEach((index) => {
        console.log(index);
        div.innerHTML += `
        <tbody id="detalsTableBody">

                <td>${index.product?.name}</td>
                <td>${index?.quantity}</td>
                <td>${formatToBRL(index?.unitPrice)}</td>
                <td>${formatToBRL(index?.totalPrice)}</td>
            </tbody>
        
        
        `
        totalPrice+= index?.totalPrice;
    })
    
    document.querySelector("#totalPrice").textContent = `Valor total: ${formatToBRL(totalPrice)}`;
    document.querySelector("#address").textContent = `Endereço de entrega: ${arr[0]?.order?.address?.logradouro}. Nº ${arr[0]?.order?.address?.number}`
    document.querySelector("#frete").textContent = `Frete: ${formatToBRL(arr[0]?.order?.frete)}`
    document.querySelector("#methodPayment").textContent = `Metodo de pagamento: ${arr[0]?.order?.methodPaymentOrder}`

}

function formatToBRL(value) {
    return new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    }).format(value);
}