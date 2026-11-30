const form = document.getElementById("form-triagem");

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const value = (id) => document.getElementById(id).value.trim();
  const botao = document.getElementById("save-btn");

  const dados = {
    nome: value("nome"),
    data_nascimento: value("data_nascimento"),
    sexo: value("sexo"),
    ocupacao: value("profissao"),
    telefone: value("contato"),
    queixa: value("queixa"),
    sintoma: value("sintomas"),
    inicio_sintomas: value("inicio_sintomas"),
    localizacao_dor: value("localizacao_dor"),
    intensidade_dor: value("intensidade_dor"),
    doencas_anteriores: value("doencas_anteriores"),
    cirurgias_lesoes: value("cirurgias_lesoes"),
    medicamentos: value("medicamentos"),
    historico_familiar: value("historico_familiar"),
    atividade_fisica: value("atividade_fisica"),
    sono: value("sono"),
    rotina: value("rotina"),
    objetivos: value("objetivos"),
  };

  botao.disabled = true;

  try {
    const resposta = await fetch(`${API}/pacientes`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(dados),
    });
    const corpo = await resposta.json();

    if (!resposta.ok) {
      alert(corpo.mensagem || "Erro ao salvar o paciente.");
      botao.disabled = false;
      return;
    }

    alert("Paciente cadastrado com sucesso!");
    window.location.href = "pacientes.html";
  } catch (erro) {
    alert(
      "Não foi possível conectar à API. Verifique se o servidor está rodando.",
    );
    botao.disabled = false;
  }
});
