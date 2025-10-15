document.querySelector("#formCompra").addEventListener("submit", function (e) {
  e.preventDefault();

  var tbody = document.querySelector("#tabelaResultados tbody");

  var nome = document.querySelector("#nomeCliente").value;
  var email = document.querySelector("#emailCliente").value;
  var tipoCliente = document.querySelector("#tipoCliente").value;
  var produtoSelect = document.querySelector("#produtoApple");
  var produtoValor = parseFloat(produtoSelect.value);
  var produtoNome = produtoSelect.options[produtoSelect.selectedIndex].text
    .split("-")[0]
    .trim();
  var parcelas = parseInt(document.querySelector("#parcelas").value);

  if (tipoCliente === "") {
    alert("Por favor, selecione um tipo de cliente.");
    document.querySelector("#tipoCliente").focus();
    return;
  }

  var descontoPercentual = 0;
  if (tipoCliente === "A") {
    descontoPercentual = 0.05;
  } else if (tipoCliente === "B") {
    descontoPercentual = 0.15;
  } else if (tipoCliente === "C") {
    descontoPercentual = 0.2;
  }

  var desconto = produtoValor * descontoPercentual;
  var valorFinal = produtoValor - desconto;
  var valorParcela = valorFinal / parcelas;

  function formatarBRL(valor) {
    return "R$ " + valor.toFixed(2).replace(".", ",");
  }

  var tr = document.createElement("tr");

  var tdNome = document.createElement("td");
  tdNome.textContent = nome;
  tr.append(tdNome);

  var tdEmail = document.createElement("td");
  tdEmail.textContent = email;
  tr.append(tdEmail);

  var tdProduto = document.createElement("td");
  tdProduto.textContent = produtoNome;
  tr.append(tdProduto);

  var tdTipoCliente = document.createElement("td");
  tdTipoCliente.textContent = "Cliente " + tipoCliente;
  tr.append(tdTipoCliente);

  var tdParcelas = document.createElement("td");
  tdParcelas.textContent = parcelas;
  tr.append(tdParcelas);

  var tdPrecoOriginal = document.createElement("td");
  tdPrecoOriginal.textContent = formatarBRL(produtoValor);
  tr.append(tdPrecoOriginal);

  var tdDesconto = document.createElement("td");
  tdDesconto.textContent = formatarBRL(desconto);
  tr.append(tdDesconto);

  var tdValorFinal = document.createElement("td");
  tdValorFinal.textContent = formatarBRL(valorFinal);
  tr.append(tdValorFinal);

  var tdParcelado = document.createElement("td");
  tdParcelado.textContent = parcelas + "x " + formatarBRL(valorParcela);
  tr.append(tdParcelado);

  tbody.appendChild(tr);

  this.reset();
  document.querySelector("#nomeCliente").focus();
});
