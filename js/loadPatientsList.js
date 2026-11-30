const lista = document.getElementById("lista-pacientes");

function renderizarEstadoVazio(mensagem) {
  const fragment = document.createDocumentFragment();
  const aviso = document.createElement("p");
  aviso.className = "py-2 mb-0";
  aviso.textContent = mensagem;
  fragment.appendChild(aviso);
  lista.replaceChildren(fragment);
}

function criarParagrafoComRotulo(rotulo, valor) {
  const p = document.createElement("p");
  p.className = "mb-2";
  const strong = document.createElement("strong");
  strong.className = "text-fc-escuro";
  strong.textContent = rotulo;

  p.append(strong, ` ${valor}`);
  return p;
}

function criarCardPaciente(paciente) {
  const article = document.createElement("article");
  article.className = "card card-fc card-fc-ficha p-4";

  const nomeHeading = document.createElement("h3");
  nomeHeading.className = "h5 fw-bold text-fc-escuro mb-2";
  nomeHeading.textContent = paciente.nome ?? "";

  const dorParagrafo = criarParagrafoComRotulo(
    "Local da dor:",
    paciente.localizacao_dor || "Não informado",
  );

  const queixaParagrafo = criarParagrafoComRotulo(
    "Motivo que procurou:",
    paciente.queixa ?? "",
  );
  queixaParagrafo.className = "mb-0";

  const rodapeDiv = document.createElement("div");
  rodapeDiv.className =
    "mt-3 pt-3 border-top border-success-subtle d-flex justify-content-end";

  const linkDetalhes = document.createElement("a");
  linkDetalhes.href = `detalhes-paciente.html?id=${encodeURIComponent(paciente.id)}`;
  linkDetalhes.className = "btn btn-fc-destaque btn-sm px-3 py-2";
  linkDetalhes.textContent = "Ver todos os dados";

  rodapeDiv.appendChild(linkDetalhes);
  article.append(nomeHeading, dorParagrafo, queixaParagrafo, rodapeDiv);

  return article;
}

async function carregarPacientes() {
  try {
    const resposta = await fetch(`${API}/pacientes`);
    if (!resposta.ok) throw new Error("Falha na API");
    const pacientes = await resposta.json();

    if (pacientes.length === 0) {
      renderizarEstadoVazio("Nenhum paciente cadastrado ainda.");
      return;
    }

    const fragment = document.createDocumentFragment();
    for (const paciente of pacientes) {
      fragment.appendChild(criarCardPaciente(paciente));
    }

    lista.replaceChildren(fragment);
  } catch (erro) {
    renderizarEstadoVazio(
      "Não foi possível carregar os pacientes. Verifique se a API está rodando.",
    );
  }
}

carregarPacientes();
