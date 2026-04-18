// Este script foi simplificado para permitir acesso livre
(function() {
    // Define as flags de acesso automaticamente para não bloquear o usuário
    localStorage.setItem('acesso_validado', 'usuario_livre');
    localStorage.setItem('app_ativo', 'app-jogos-infantil');
    
    // Não há mais redirecionamento para login.html aqui para evitar loops,
    // já que o acesso agora é garantido.
})();