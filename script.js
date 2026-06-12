userCadastro =""
senhaCadastro=""

function TelaCadastro(){
userCadastro = document.getElementById("userCadastro").value
senhaCadastro = document.getElementById("senhaCadastro").value
    alert("Cadastro")
}



function TelaLogin(){
user = document.getElementById("user").value
senha = document.getElementById("senha").value


if (user == userCadastro && senha == senhaCadastro){
   alert("DEU CERTO")
}
else{
    alert("deu errado")
}

}