async function loadData() {
  const url = "http://localhost:8080/products/allProduct";
  let products;
  
  try {
    const response = await fetch(url);
    products = await response.json();
  } catch (err) {
    console.log("Erro ao carregar produtos:", err);
    return;
  }
  
  await populateCards(products);  
    
  updateCartCount()
}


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
        window.location.replace("../Carrinho/Carrinho.html");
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


const populateCards = async (products) => {
  const container = document.querySelector(".box-container");
  const pathImages = await loadPathImages();

  const cartItems = JSON.parse(localStorage.getItem('cart')) || [];

  const totalQuantity = cartItems.reduce((acc, item) => acc + (item.quantity || 1), 0);
  
  const defaultImagePath = "../../../Teste_spring_security/src/main/resources/static/images/default.jpg";

  let htmlContent = '';

  products.forEach(({ id, name, price }, index) => {
    const imagePath = pathImages[index] ? pathImages[index] : defaultImagePath;
    htmlContent += `
      <div class="box">
          <div class="icons">
              <a href="../Carrinho/Carrinho.html?id=${id}" class="fas fa-shopping-cart">
              <span class="cart-count">${totalQuantity}</span>
              </a>
              <a href="#" class="fas fa-heart"></a>
              <a href="../TelaDetalhesProdutos/DetalhesProdutos.html?id=${id}" target="_blank" class="fas fa-eye"></a>
          </div>
          <div class="image">
              <img src="../../../Teste_spring_security/src/main/resources/static/images/${imagePath}" alt="Imagem do produto" id="imageProduct">
          </div>
          <div class="content">
              <h3>${name}</h3>
              <div class="price"> ${formatToBRL(price)} <span>${formatToBRL(price + 900)}</span></div>
              <a href="../TelaDetalhesProdutos/DetalhesProdutos.html?id=${id}"><button type="submit">Compra</button></a>
          </div>
      </div>
    `;
  });

  container.innerHTML = htmlContent;
};

const updateCartCount = () => {
  const cartItems = JSON.parse(localStorage.getItem('cart')) || [];

  const totalQuantity = cartItems.reduce((acc, item) => acc + (item.quantity || 1), 0);

  const cartCountElement = document.querySelector('#cart-btnn .cart-count');

  cartCountElement.textContent = totalQuantity;
};

document.addEventListener("DOMContentLoaded", updateCartCount);



const loadPathImages = async () => {
  const url = "http://localhost:8080/images/main";
  try {
    const response = await fetch(url);
    return await response.json();
  } catch (err) {
    console.log("Erro ao carregar imagens:", err);
    return []; // Retorna array vazio em caso de erro
  }
};

const logoutUser = () => {
  alert("Usuário deslogado");
  sessionStorage.removeItem("logged")
  window.location.replace("../LoginCliente/loginCliente.html");
};
function redirectToLogin(){
  window.location.replace("../Login/login.html")
}   


function formatToBRL(value) {
  return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
  }).format(value);
}
