document.addEventListener("DOMContentLoaded", function () {
  let buttonArrown = document.querySelector("#arrowdown-btn");
  let cartBtn = document.querySelector("#cart-btn");
  let cartItem = document.querySelector(".dropmenu-side");
  let cartBtn2 = document.querySelector(".cart-items-container");

  if (buttonArrown && cartItem && cartBtn2 && cartBtn) {
    buttonArrown.onclick = () => {
      if (!cartBtn2.classList.contains("active")) {
        cartItem.classList.toggle("active");
      }
      cartBtn.classList.remove("active");
    };

    cartBtn.onclick = () => {
      if (!cartItem.classList.contains("active")) {
        cartBtn2.classList.toggle("active");
      }
      buttonArrown.classList.remove("active");
    };

    cartItem.onclick = () => {
      cartBtn2.classList.toggle("active");
      buttonArrown.classList.remove("active");
    };

    window.onscroll = () => {
      buttonArrown.classList.remove("active");
      cartItem.classList.remove("active");
      cartBtn2.classList.remove("active");
    };
  } else {
    console.error('Elementos não encontrados');
  }
});

async function loadData() {

  const idClient = localStorage.getItem("id_client");
  const url = `http://localhost:8080/order/all`;
  const div = document.querySelector("#orders");
  let arrOrders = [];
  await fetch(url)
    .then((res) => res.json())
    .then((resp) => arrOrders = resp)
    .catch((err) => console.log(err));

  arrOrders.map((index) => {
    div.innerHTML += `

            <div class="order">
                <p><strong>Código do Produto: ${index.id}</strong> </p>
                <p><strong>Data do Pedido:</strong> ${formatDateToBrazilian(index.dateOrder)}</p>
                <p><strong>Total:</strong> R$ ${formatToBRL(index.totalPrice)}</p>
                <p><strong>Status:</strong> ${index.statusOrder} </p>
                <p><strong>Alterar status do pedido</strong></p>
                <select class="options_payment">
                    <option value="AGUARDANDO_PAGAMENTO">Aguardando pagamento</option>
                    <option value="PAGAMENTO_SUCESSO">Pagamento feito com sucesso</option>
                    <option value="ENTREGUE">Entregue</option>
                    <option value="AGUARDANDO_RETIRADA">Aguardando retirada</option>
                    <option value="PAGAMENTO_REJEITADO">Pagamento rejeitado</option>
                </select>
                <div class="btn_actions">
                      <p><strong><Button onclick="updateStatusOrder(${index?.id})">Alterar status do pedido</Button></p>
                  
                </div>
              </div>
    `
  })
}
function formatDateToBrazilian(dateString) {

  const date = new Date(dateString.replace(' ', 'T'));

  if (isNaN(date)) {
    console.error('Data inválida');
    return null;
  }


  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const year = date.getFullYear();
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');
  const seconds = String(date.getSeconds()).padStart(2, '0');

  return `${day}/${month}/${year} ${hours}:${minutes}:${seconds}`;
}
function proximaTela(id) {
  sessionStorage.setItem("id_order", id);
  window.location.replace("../DetalhesPedido/MaisDetalhes.html");
}

function updateStatusOrder(id) {
  if (localStorage.getItem("role") == "STOCKIST") {
    const statusOrder = document.querySelector(".options_payment").value
    const url = `http://localhost:8080/order/${id}`;
    const json = JSON.stringify({
      statusOrder
    })
    fetch(url, {
      method: "PUT",
      body: json,
      headers: {
        "Content-Type": "application/json",
      },
    })
      .then((res) => res.json())
      .then((resp) => alert("Status do pedido atualizado"))
      .catch((err) => console.log(err))

  }
  else{
    alert("Você não tem permissão para alterar o status ")
  }
}
function formatToBRL(value) {
  return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
  }).format(value);
}