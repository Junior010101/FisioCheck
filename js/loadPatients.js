const valor = (x) =>
  x === null || x === undefined || x === "" ? "Não informado" : String(x);

function calcularIdade(dataTexto) {
  if (!dataTexto) return "Não informado";
  const [ano, mes, dia] = String(dataTexto).slice(0, 10).split("-").map(Number);
  if (!ano || !mes || !dia) return "Não informado";
  const hoje = new Date();
  let idade = hoje.getFullYear() - ano;
  if (
    hoje.getMonth() + 1 < mes ||
    (hoje.getMonth() + 1 === mes && hoje.getDate() < dia)
  ) {
    idade--;
  }
  return `${idade} anos`;
}

function formatarTelefone(t) {
  if (!t) return null;
  const digitos = String(t).replace(/\D/g, "");
  if (digitos.length === 11) {
    return `(${digitos.slice(0, 2)}) ${digitos.slice(2, 7)}-${digitos.slice(7)}`;
  }
  if (digitos.length === 10) {
    return `(${digitos.slice(0, 2)}) ${digitos.slice(2, 6)}-${digitos.slice(6)}`;
  }
  return t;
}

function criarElemento(tag, { className, textContent } = {}) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (textContent !== undefined) el.textContent = textContent;
  return el;
}

function criarBloco(titulo, itens) {
  const section = criarElemento("section", {
    className: "card card-fc card-fc-ficha p-4 mb-4",
  });

  section.appendChild(
    criarElemento("h3", {
      className: "badge bg-fc-verde fs-6 px-3 py-2 align-self-start mb-3",
      textContent: titulo,
    }),
  );

  for (const [rotulo, v] of itens) {
    const itemDiv = criarElemento("div", { className: "py-1" });
    const strong = criarElemento("strong", {
      className: "text-fc-escuro",
      textContent: `${rotulo}: `,
    });
    const texto = document.createTextNode(valor(v));

    itemDiv.append(strong, texto);
    section.appendChild(itemDiv);
  }

  return section;
}

function criarBlocoAviso(mensagem) {
  const section = criarElemento("section", {
    className: "card card-fc card-fc-ficha p-4 mb-4",
  });
  section.appendChild(
    criarElemento("div", { className: "py-1", textContent: mensagem }),
  );
  return section;
}

async function carregarPaciente() {
  const main = document.getElementById("main-form");
  const rodapeBotoes = main.querySelector(".botoes-formulario");

  main.querySelectorAll("section").forEach((el) => el.remove());

  const id = new URLSearchParams(window.location.search).get("id");

  try {
    if (!id) throw new Error("sem id");

    const resposta = await fetch(`${API}/pacientes/${encodeURIComponent(id)}`);
    if (resposta.status === 404) throw new Error("nao encontrado");
    if (!resposta.ok) throw new Error("Falha na API");

    const p = await resposta.json();

    const sexo = p.sexo
      ? p.sexo.charAt(0).toUpperCase() + p.sexo.slice(1)
      : null;
    const intensidade =
      p.intensidade_dor === null || p.intensidade_dor === undefined
        ? "Não informado"
        : `${p.intensidade_dor} / 10`;

    const secoes = [
      criarBloco("1. Identificação", [
        ["Nome", p.nome],
        ["Idade", calcularIdade(p.data_nascimento)],
        ["Sexo", sexo],
        ["Profissão", p.ocupacao],
        ["Contato", formatarTelefone(p.telefone)],
      ]),
      criarBloco("2. Queixa Principal", [["Motivo que procurou", p.queixa]]),
      criarBloco("3. História da Doença Atual (HDA)", [
        ["Quando começou", p.inicio_sintomas],
        ["Localização da dor", p.localizacao_dor],
        ["Intensidade da dor", intensidade],
        ["Sintomas", p.sintoma],
      ]),
      criarBloco("4. Histórico de Saúde", [
        ["Doenças anteriores", p.doencas_anteriores],
        ["Cirurgias e lesões", p.cirurgias_lesoes],
        ["Medicamentos", p.medicamentos],
      ]),
      criarBloco("5. Histórico Familiar", [
        ["Doenças na família", p.historico_familiar],
      ]),
      criarBloco("6. Hábitos de Vida", [
        ["Atividades físicas", p.atividade_fisica],
        ["Sono", p.sono],
        ["Rotina", p.rotina],
      ]),
      criarBloco("7. Objetivos do Paciente", [
        ["O que espera alcançar", p.objetivos],
      ]),
    ];

    const fragment = document.createDocumentFragment();
    fragment.append(...secoes);
    if (rodapeBotoes) {
      main.insertBefore(fragment, rodapeBotoes);
    } else {
      main.appendChild(fragment);
    }
  } catch (erro) {
    const fragment = document.createDocumentFragment();
    fragment.appendChild(
      criarBlocoAviso("Paciente não encontrado ou API indisponível."),
    );
    if (rodapeBotoes) {
      main.insertBefore(fragment, rodapeBotoes);
    } else {
      main.appendChild(fragment);
    }
  }
}

carregarPaciente();
