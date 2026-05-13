function verifyPermissons(){
    const role = localStorage.getItem("role")
    const linkProducts = document.querySelector("#link_products")
    console.log(role)
    if(role =='STOCKIST'){
        linkProducts.style.display = 'none'
      
    }
    if(role == "ADMIN"){
        document.querySelector("#link_pedidos").style.display = 'none'
    }   
}

const logoutUser = () => {
    alert("Usuário deslogado");
   localStorage.removeItem("role")
   localStorage.removeItem("token")
    window.location.replace("../Home/index.html");
  };
  function redirectToRegister(){
    window.location.replace("../AddUser/AddUser.html")
  }   
  