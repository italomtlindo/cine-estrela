function atualizarFilme() {
  var titulo = document.getElementById("titulo").value;
  var sinopse = document.getElementById("sinopse").value;
  var trailer = document.getElementById("trailer").value;

  var conteudoFilme = document.getElementById("conteudoFilme");

  conteudoFilme.innerHTML = "";

  var tituloNovo = document.createElement("h3");
  tituloNovo.innerText = titulo;

  var sinopseNova = document.createElement("p");
  sinopseNova.innerText = sinopse;

  var trailerNovo = document.createElement("p");
  trailerNovo.innerText = "Trailer: " + trailer;

  conteudoFilme.appendChild(tituloNovo);
  conteudoFilme.appendChild(sinopseNova);
  conteudoFilme.appendChild(trailerNovo);
}

