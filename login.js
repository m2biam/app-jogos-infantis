// Configuração do seu Banco Docker
const meuAppId = 'app-jogos-infantil'; 
const _apiUrl = 'http://localhost:3000/licencas';

document.getElementById('btn-entrar').addEventListener('click', async () => {
    const email = document.getElementById('email-acesso').value.trim();
    const msgErro = document.getElementById('msg-erro');
    const btn = document.getElementById('btn-entrar');

    if (!email) {
        msgErro.innerText = "Por favor, digite seu e-mail.";
        return;
    }

    btn.innerText = "Verificando...";
    btn.disabled = true;

    try {
        // Busca o email E o app_id específico no Postgres
        const urlBusca = `${_apiUrl}?email=eq.${email}&app_id=eq.${meuAppId}`;
        const response = await fetch(urlBusca);
        const data = await response.json();

        // Verifica se encontrou e se o status é ativo
        if (data.length > 0 && data[0].status === 'ativo') {
            localStorage.setItem('acesso_validado', email);
            localStorage.setItem('app_ativo', meuAppId);
            window.location.href = 'index.html'; 
        } else {
            msgErro.innerText = "E-mail não autorizado para este app.";
            btn.innerText = "Entrar no Jogo";
            btn.disabled = false;
        }
    } catch (err) {
        msgErro.innerText = "Erro: Servidor desligado. Ligue o Docker.";
        btn.innerText = "Entrar no Jogo";
        btn.disabled = false;
    }
});