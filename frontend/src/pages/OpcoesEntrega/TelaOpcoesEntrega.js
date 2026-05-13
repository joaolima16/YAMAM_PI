const id = localStorage.getItem("id_client");
const urlParams = new URLSearchParams(window.location.search);
const idProduto = urlParams.get("id");
var addressIsExisted = false;

async function showAddressList() {
  let address = await getAddresses();

  document.querySelector(".address-list").style.display = "block";
  const addressUl = document.querySelector(".ul_address");
  addressUl.innerHTML = "";
  address.forEach(({ id, logradouro, number, cep, state }) => {
    addressUl.innerHTML += `
        <li>
            <input type="radio" name="endereco" value="${id}|${logradouro}|${state}|${cep}" key=${id}>
              ${logradouro}, ${number}      
     </li>

`;
  });
}

function confirmAddress() {
  const selectedAddress = document.querySelector(
    'input[name="endereco"]:checked'
  );
  if (selectedAddress) {
    const [id, logradouro, state, cep] = selectedAddress.value.split("|");
    console.log(logradouro);
    document.getElementById("address-text").textContent = logradouro;
    document.getElementById("address-details").textContent = state;
    document.getElementById("address-cep").textContent = `CEP: ${cep}`;
    localStorage.setItem("id_address",id);
  }
  document.querySelector(".address-list").style.display = "none";
 
  addressIsExisted = true;
}

function showNewAddressForm() {
  document.querySelector(".new-address-form").style.display = "block";
}

function addNewAddress() {
  const neighborhood = document.getElementById("new-neighborhood").value;
  const number = document.getElementById("new-number").value;
  const state = document.getElementById("new-state").value;
  const uf = document.getElementById("new-uf").value;
  const cep = document.getElementById("new-cep").value;

  if (number && neighborhood && state && cep && uf) {
    const jsonAddress = JSON.stringify({
      cep,
      logradouro: neighborhood,
      number,
      state,
      uf,
      isMain: false,
      typeAddress: "DELIVERY",
    });
    fetchAddress(jsonAddress);

    const addressList = document.querySelector(".address-list ul");

    // Limpar formulário
    document.getElementById("new-neighborhood").value = "";
    document.getElementById("new-number").value = "";
    document.getElementById("new-state").value = "";
    document.getElementById("new-uf").value = "";
    document.getElementById("new-cep").value = "";

    document.querySelector(".new-address-form").style.display = "none";
  } else {
    alert("Por favor, preencha todos os campos.");
  }
}

function continuarParaPagamento() {
  window.location.href = "../Pagamento/FormaPagamento.html";
}
async function getAddresses() {
  const url = `http://localhost:8080/address/${id}`;
  let arrAddress = [];
  await fetch(url)
    .then((resp) => resp.json())
    .then((res) => (arrAddress = res))
    .catch((err) => console.log(err));

  return arrAddress;
}
const fetchAddress = (data) => {
  const url = `http://localhost:8080/address/${id}`;
  fetch(url, {
    method: "POST",
    body: data,
    headers: {
      "Content-Type": "application/json",
    },
  })
    .then((resp) => {
      resp.json();
    })
    .then((res) => console.log(res))
    .catch((err) => console.log(err));
};
const fetchCEP = (cep) => {
  const url = `https://viacep.com.br/ws/${cep}/json/`;
  fetch(url)
    .then((resp) => resp.json())
    .then((res) => {
      console.log(res);
      document.getElementById("new-neighborhood").value = res.logradouro;
      document.getElementById("new-state").value = res.estado;
      document.getElementById("new-uf").value = res.uf;
    })
    .catch((err) => alert("CEP invalido"));
};

function loadData(){
  const div = document.querySelector("#container_order");

  const items = JSON.parse(localStorage.getItem("cart"));
  let total = 0;
  items.map((index) =>{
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
  `
}



function ProximaTela() {
  if(addressIsExisted != true){
    alert("Escolha um endereço para prosseguir")
  }
  else if (!id) {
    alert("Usuário não logado");
    window.location.replace("../LoginCliente/loginCliente.html");
  } else {
    window.location.replace("../Pagamento/FormaPagamento.html");
  }
}
