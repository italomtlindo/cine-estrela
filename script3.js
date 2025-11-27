function mostrar() {
  filme = document.getElementById("filme").value
  dia = document.getElementById("dia").value
  hora = document.getElementById("hora").value

  res = document.getElementById("res")


res.innerHTML = "Filme: <span id='f'></span> Dia: <span id='d'></span> Hora: <span id='h'></span>";
document.getElementById("f").textContent = filme;
document.getElementById("d").textContent = dia;
document.getElementById("h").textContent = hora;

}
