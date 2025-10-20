// Alternar tema claro/escuro
const btnTema = document.getElementById("btn-tema");
btnTema.addEventListener("click", () => {
    document.body.classList.toggle("tema-escuro");
    document.body.classList.toggle("tema-claro");

    // Muda ícone do botão conforme o tema
    if(document.body.classList.contains("tema-escuro")){
        btnTema.textContent = "☀️";
    } else {
        btnTema.textContent = "🌙";
    }
});

// Validação e simulação do envio do formulário
const form = document.getElementById("form-contato");
form.addEventListener("submit", function(e){
    e.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();
    const mensagem = document.getElementById("mensagem").value.trim();

    if(nome === "" || email === "" || mensagem === ""){
        alert("Por favor, preencha todos os campos!");
        return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if(!emailRegex.test(email)){
        alert("Por favor, insira um e-mail válido!");
        return;
    }

    alert("Mensagem enviada com sucesso!");
    form.reset();
});

