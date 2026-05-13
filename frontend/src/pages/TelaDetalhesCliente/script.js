const id = localStorage.getItem("id_client")
async function getUser() {
  const url = `http://localhost:8080/client/${id}`;
  await fetch(url)
    .then((res) => res.json())
    .then((resp) => {
      document.querySelector("#name_user").innerHTML = `Nome: ${resp.name}`
      document.querySelector("#email_user").innerHTML = `Email: ${resp.email}`
      document.querySelector("#cpf_user").innerHTML = `CPF: ${resp.cpf}`
      loadData();
    })
    .catch((err) => console.log(err));
}
async function loadData() {
  const url = `http://localhost:8080/order/orders/${id}`;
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
                  <p><strong>Total:</strong> ${formatToBRL(index.totalPrice)}</p>
                  <p><strong>Status:</strong> ${index.statusOrder} </p>
                      <p><strong><Button onclick="proximaTela(${index.id})">Mais Detalhes</Button></p>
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
function formatToBRL(value) {
  return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
  }).format(value);
}