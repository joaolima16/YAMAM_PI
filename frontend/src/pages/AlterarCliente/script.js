const id = localStorage.getItem("id_client");
var addresses = [];

async function getUser() {
  const url = `http://localhost:8080/client/${id}`;
  await fetch(url)
    .then((res) => res.json())
    .then((resp) => {
      document.querySelector("#nome").value = resp.name;
      document.querySelector("#dataNascimento").value = resp.birthDate;
      document.querySelector("#genero").value = resp.gender;
      getAddresses(resp.id);
    })
    .catch((err) => console.log(err));
}

const AlterUser = async () => {
  const url = `http://localhost:8080/client/altera/${id}`;

  const birthDateInput = document.querySelector("#dataNascimento").value;
  const passwordInput = document.querySelector("#senha").value;

  let birthDate = "";
  if (birthDateInput) {
    birthDate = birthDateInput;
  } else {
    console.error("Data de nascimento não pode estar vazia!");
  }

  const data = {
    name: document.querySelector("#nome").value,
    birthDate: birthDate,
    gender: document.querySelector("#genero").value,
    password: passwordInput,
    addresses,
  };
  await fetch(url, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  })
    .then((resp) => {
      if (!resp.ok) {
        throw new Error(`Erro na atualização: ${resp.status}`);
      }
      return resp.text();
    })
    .then(() => {
      fetchAddresses();
      alert("Cliente atualizado com sucesso!");
      // window.location.replace("../Home/index.html");
    })
    .catch((err) => {
      alert(`Erro ao alterar cliente: ${err}`);
    });
};

function addAddressChild() {
  const newAddressDiv = document.createElement("div");
  var index = document.querySelectorAll(".address").length;
  newAddressDiv.classList.add("address");
  newAddressDiv.innerHTML = `
                        <div class="linha-separadora"></div>
                        <h3>Endereço de Entrega</h3>
                        <label class="inputCep">
                            <h3>CEP</h3>
                            <input type="cep" id="cep${index}" name="cepEntrega" class="input-cep" maxlength="9" onblur="loadCEP(this.value,${index})">
                        </label>
                        <label>
                            <h3>Logradouro</h3>
                            <input type="text" id="endereco${index}-logradouro" class="input-logradouro" required>
                        </label>

                        <div class="linha-dupla">
                            <label>
                                <h3>Número</h3>
                                <input type="text" id="endereco${index}-numero" required>
                            </label>
                        </div>
                        <div class="linha-dupla">

                            <label>
                                <h3>Cidade</h3>
                                <input type="text" id="endereco${index}-cidade" required>
                            </label>

                            <label>
                                <h3>UF</h3>
                                <input type="text" id="endereco${index}-uf" required>
                            </label>
                          <label>
                              <h3>Endereço principal</h3>
                              <input type="checkbox" class="endereco${index}-mainAddress" id="mainAddress" onchange="checkMainAddress(this)"></input>
                          </label>

                         

                        </div>
                    <button class="btn_address" onclick="saveAddress(${index})">Salvar endereço</button> 
                    <button class="btn_address remove-btn">Remover endereço</button> 
    `;
  document.querySelector(".addresses").appendChild(newAddressDiv);
  document.querySelector(".remove-btn").addEventListener("click", () => {
    newAddressDiv.remove();
  });
}

function checkMainAddress(selectedCheckbox){
    document.querySelectorAll("#mainAddress").forEach((checkbox) =>{
        if(checkbox != selectedCheckbox){
            checkbox.checked = false;
        }
    })

}
async function saveAddress(id) {
  if (validateAddress(id)) {
    let address = {
      cep: document.querySelector(`#cep${id}`).value,
      logradouro: document.querySelector(`#endereco${id}-logradouro`).value,
      number: document.querySelector(`#endereco${id}-numero`).value,
      state: document.querySelector(`#endereco${id}-cidade`).value,
      isMain: document.querySelector(`.endereco${id}-mainAddress`).checked == true? true: false,
      uf: document.querySelector(`#endereco${id}-uf`).value,
      typeAddress: "DELIVERY",
    };
    addresses.push(address);
;
    alert("Endereço salvo");
  }
}

async function loadCEP(cep, idAddress) {
  const url = `https://viacep.com.br/ws/${cep}/json/`;
  let data = [];
  await fetch(url)
    .then((resp) => resp.json())
    .then((res) => {
      document.querySelector(`#endereco${idAddress}-logradouro`).value =
        res.logradouro;
      document.querySelector(`#endereco${idAddress}-cidade`).value = res.estado;
      document.querySelector(`#endereco${idAddress}-uf`).value = res.uf;
    })
    .catch(() => alert("CEP invalido"));
}

function validateAddress(id) {
  const cep = document.querySelector(`#cep${id}`).value.trim();
  const logradouro = document
    .querySelector(`#endereco${id}-logradouro`)
    .value.trim();
  const numero = document.querySelector(`#endereco${id}-numero`).value.trim();
  const cidade = document.querySelector(`#endereco${id}-cidade`).value.trim();
  const uf = document.querySelector(`#endereco${id}-uf`).value.trim();

  if (!cep || !logradouro || !numero || !cidade || !uf) {
    alert("Todos os campos do endereço devem ser preenchidos.");
    return false;
  }
  return true;
}

function fetchAddresses() {
  let jsonAddresses = JSON.stringify(addresses);
  const url = `http://localhost:8080/address/all/${id}`;
  fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: jsonAddresses,
  })
    .then((resp) => console.log(resp))
    .catch((err) => console.log(err));
}
