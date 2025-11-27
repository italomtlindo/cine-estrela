function comprar() {
  var nome = document.getElementById("nome").value;
  var pagamento = document.getElementById("pagamento").value;
  var mensagem = document.getElementById("mensagem");

  if (nome == "") {
    mensagem.innerHTML = "Coloque seu nome.";
    mensagem.style.color = "red";
    return;
  }

  if (pagamento == "") {
    mensagem.innerHTML = "Escolha a forma de pagamento.";
    mensagem.style.color = "red";
    return;
  }

  //a funçaoo do span é guarda lugar do nome e do pagamento

mensagem.innerHTML = "Obrigado <span id='n'></span>. Você vai pagar com <span id='p'></span>.";
document.getElementById("n").textContent = nome;
document.getElementById("p").textContent = pagamento;

mensagem.style.color = "yellow";

}


