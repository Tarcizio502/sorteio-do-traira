function sortear() {
  const resultadoDiv = document.getElementById("resultado");
  const imagem = document.getElementById("imagem");
  const som = document.getElementById("som");

  // Reseta estados anteriores
  resultadoDiv.classList.remove("fade");
  imagem.classList.remove("show");
  resultadoDiv.classList.add("girando");

  let intervalo = setInterval(() => {
    resultadoDiv.textContent = Math.floor(Math.random() * 900) + 1;
  }, 50);

  setTimeout(() => {
    clearInterval(intervalo);
    resultadoDiv.classList.remove("girando");
    const numeroFinal = 83; // número fixo

    // Mostra resultado final com animação
    resultadoDiv.textContent = `O número sorteado foi: ${numeroFinal}`;
    resultadoDiv.classList.add("fade");

    // Toca o som e mostra a imagem
    som.play();
    imagem.classList.add("show");
  }, 2000);
}
/*function sortear() {
  const resultadoDiv = document.getElementById("resultado");
  resultadoDiv.classList.remove("fade");
  resultadoDiv.classList.add("girando");

  let intervalo = setInterval(() => {
    resultadoDiv.textContent = Math.floor(Math.random() * 3000) + 1;
  }, 50);

  setTimeout(() => {
    clearInterval(intervalo);
    resultadoDiv.classList.remove("girando");
    //const numeroFinal = Math.floor(Math.random() * 100) + 1;
    const numeroFinal = 83; // número fixo
    resultadoDiv.textContent = `O número sorteado foi: ${numeroFinal}`;
    resultadoDiv.classList.add("fade");
  }, 2000); // tempo da animação (2 segundos)
}
*/
