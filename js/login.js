const form = document.getElementById("login-form");

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const matricula = document.getElementById("matricula").value.trim();

  try {
    const resposta = await fetch(
      `${API}/alunos/matricula/${encodeURIComponent(matricula)}`,
    );

    if (resposta.status === 404) {
      alert("Matrícula não encontrada.");
      return;
    }
    if (!resposta.ok) throw new Error("Falha na API");

    const aluno = await resposta.json();
    localStorage.setItem("aluno", JSON.stringify(aluno));
    window.location.href = "inicio.html";
  } catch (erro) {
    alert(
      "Não foi possível conectar à API. Verifique se o servidor está rodando.",
    );
  }
});
