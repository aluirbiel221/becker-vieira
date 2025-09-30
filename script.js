document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener("click", function (e) {
    e.preventDefault();
    const targetId = this.getAttribute("href").substring(1);
    const target = document.getElementById(targetId);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
});

  document.addEventListener('DOMContentLoaded', function () {
    const form = document.getElementById('formContato');

    form.addEventListener('submit', function (e) {
      e.preventDefault(); // Impede envio tradicional do formulário

      const nome = document.getElementById('nome').value.trim();
      const telefone = document.getElementById('telefone').value.trim();
      const email = document.getElementById('email').value.trim();
      const descricao = document.getElementById('descricao').value.trim();

      if (!nome || !telefone || !email || !descricao) {
        alert('Por favor, preencha todos os campos.');
        return;
      }

      const mensagem = `Olá, vim do site da backer&vieira e gostaria de falar com um advogado.
Nome: ${nome}
Telefone: ${telefone}
Email: ${email}
Descrição: ${descricao}`;

      const numero = '5548998261787'; // Número com DDI do Brasil

      const url = `https://wa.me/${numero}?text=${encodeURIComponent(mensagem)}`;

      window.open(url, '_blank');
    });
  });

document.addEventListener('DOMContentLoaded', function () {
    const link = document.getElementById('linkZapRoberta');

    link.addEventListener('click', function (e) {
      e.preventDefault();

      const numero = '5548996715942';
      const mensagem = 'Olá, Dra. Roberta Becker. Encontrei seu contato pelo site e preciso de orientação jurídica. Podemos conversar?';
      const url = `https://wa.me/${numero}?text=${encodeURIComponent(mensagem)}`;

      window.open(url, '_blank');
    });
  });


