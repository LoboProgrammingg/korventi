---
slug: passkeys-login-sem-senha-b2b
title: "Passkeys: como implementar login sem senha em sistema B2B"
author: "Matheus Lobo Camara"
authorRole: "CTO e Software Engineer — Korventi Technologies"
---

# Passkeys: como implementar login sem senha em sistema B2B

**Por Matheus Lobo Camara — CTO e Software Engineer da Korventi Technologies**

## Resposta rápida

Passkey é um login sem senha baseado em um par de chaves: a chave privada fica no aparelho do usuário e o servidor guarda só a pública. Como a assinatura fica presa ao domínio do site, ela não funciona em página falsa, e isso elimina o phishing de senha e de código. Em 2026, 36% dos logins bem-sucedidos nos serviços medidos pela FIDO Alliance já usam passkey. Implementar o login é a parte fácil. O que separa uma implementação boa de uma ruim é a recuperação de conta: se o usuário perde o celular e você recupera por SMS ou link de e-mail, o atacante só precisa atacar a recuperação.

## Por que agora

Passkey existe faz alguns anos, mas 2026 foi o ano em que saiu do "interessante" para o "padrão".

O Passkey Index da FIDO Alliance, publicado em 15 de outubro, mostra que 36% dos logins bem-sucedidos nos serviços participantes usam passkey, contra cerca de 26% no ano anterior. O login com passkey foi quase três vezes mais rápido, uns 27 segundos a menos em média. E todos os participantes que medem phishing relataram menos ataques bem-sucedidos depois de adotar.

A especificação também amadureceu. O WebAuthn Level 3, a API dos navegadores para isso, virou recomendação oficial do W3C em 25 de agosto de 2026.

Para quem tem sistema B2B, isso significa que seu usuário já usa passkey no banco, no e-mail e no celular. Ele vai estranhar mais se o seu sistema não tiver.

## Como funciona, sem jargão

No cadastro, o aparelho do usuário cria um par de chaves só para o seu site. A chave privada fica no aparelho, protegida pela biometria ou pelo PIN dele, e nunca sai de lá. O servidor recebe e guarda só a chave pública.

No login, o servidor manda um desafio, o aparelho assina com a chave privada e o navegador inclui na assinatura o domínio onde está. O servidor confere a assinatura com a chave pública. Se alguém montar um `seu-sistema-login.com` falso, o navegador vai assinar com esse domínio, e a assinatura não vale no seu.

<!-- DIAGRAMA 1: login -->

É isso que derruba os kits de phishing modernos. Esses kits, do tipo adversary-in-the-middle, ficam entre o usuário e o site verdadeiro e repassam senha e código de MFA em tempo real. A Microsoft publicou em março de 2026 uma análise do Tycoon2FA, um dos mais usados, mostrando como ele intercepta a sessão mesmo com MFA ativo. Com passkey, não tem o que repassar.

Uma dúvida que sempre aparece: a passkey pode ficar só num aparelho ou ser sincronizada pela nuvem da Apple, do Google ou de um gerenciador de senhas. O NIST, na revisão 4 das diretrizes de identidade digital, aceita as sincronizadas no nível AAL2, que cobre a grande maioria dos sistemas corporativos. Para o nível mais alto, o AAL3, exige chave presa ao dispositivo, como uma chave física.

## A parte que ninguém gosta de desenhar: recuperação de conta

Quero gastar mais tempo aqui, porque é onde quase todo mundo erra.

Imagine que você implantou passkey, o login ficou à prova de phishing e o usuário perdeu o celular. Como ele volta? Se a resposta for "clica no link que mandamos por e-mail" ou "digita o código que chegou por SMS", você acabou de colocar uma porta de madeira do lado da porta blindada. O atacante não vai tentar a blindada.

O NIST é duro com isso:

- e-mail não pode ser usado como autenticação fora de banda;
- SMS tem uso restrito, e trocar o número de telefone deve ser tratado como cadastrar um autenticador novo, considerando sinais de risco como troca de chip e portabilidade;
- o sistema deve oferecer tipos alternativos de autenticador a todos os usuários;
- códigos de recuperação são segredos de uso único e devem ser guardados com hash, como senha.

Em sistema B2B, eu trabalho com três camadas, nessa ordem.

### Mais de uma passkey por usuário

Incentive, no próprio cadastro, uma segunda passkey: o notebook além do celular, ou uma chave física para quem tem acesso sensível. Quem tem duas raramente precisa de recuperação.

### Códigos de recuperação

No cadastro, gere um conjunto de códigos de uso único, mostre uma vez, peça para o usuário guardar e salve só o hash. Funciona, e funciona sem depender de nenhum canal externo.

### Recuperação assistida pelo administrador da empresa

Essa é a vantagem do B2B sobre o app de consumo. O cliente tem um administrador que conhece o usuário. Ele pode confirmar a identidade por outro canal e liberar o cadastro de uma nova passkey, com registro de quem liberou e quando. Não é automático, e não deveria ser.

<!-- DIAGRAMA 2: recuperação -->

A regra que resume tudo: a recuperação nunca pode ser mais fraca que o login.

## Como implementar

### No navegador

O caminho com melhor experiência é o preenchimento automático, a chamada "conditional UI". No campo de usuário você coloca `autocomplete="username webauthn"` e chama `navigator.credentials.get()` com mediação condicional. A passkey aparece como sugestão no próprio campo, igual a uma senha salva. Antes, confira se o navegador suporta com `PublicKeyCredential.getClientCapabilities()` ou `isConditionalMediationAvailable()`. Se o usuário cancelar, o navegador devolve `NotAllowedError` e o login antigo continua disponível. O artigo do web.dev sobre o assunto é o melhor passo a passo que conheço.

### No servidor

Não escreva a verificação criptográfica na mão. Use uma biblioteca madura. No Python, a `webauthn` (a versão 3.0.1 saiu em setembro de 2026). No Node, a SimpleWebAuthn é a mais usada. O servidor gera o desafio, valida a resposta, confere a origem e a flag de verificação do usuário (sem ela, o NIST trata como um fator só) e guarda a chave pública com o contador de uso.

### Na migração

Não desligue a senha no primeiro dia. Ofereça passkey depois de um login bem-sucedido, acompanhe quantos usuários aderem e, para perfis com acesso sensível, torne obrigatório numa segunda fase. Senha antiga só sai quando a recuperação estiver testada.

## O que eu diria para quem decide

Passkey reduz chamado de suporte por senha esquecida, reduz o risco do ataque mais comum que existe e deixa o login mais rápido. É uma das raras mudanças de segurança que o usuário agradece.

O custo de verdade não está no login, está em desenhar bem a recuperação e o papel do administrador do cliente. Se esse pedaço for bem feito, o resto é integração.

## Fontes primárias e referências oficiais

- FIDO Alliance, Passkey Index 2026 (15/10/2026): https://fidoalliance.org/passkey-index-2026/
- W3C, Web Authentication Level 3 é Recommendation (25/08/2026): https://www.w3.org/news/2026/web-authentication-an-api-for-accessing-public-key-credentials-level-3-is-now-a-w3c-recommendation/
- W3C, Web Authentication Level 3: https://www.w3.org/TR/2026/REC-webauthn-3-20260825/
- NIST SP 800-63B-4, autenticadores sincronizáveis: https://pages.nist.gov/800-63-4/sp800-63b/syncable
- NIST SP 800-63B-4, autenticadores e ciclo de vida: https://pages.nist.gov/800-63-4/sp800-63b/authenticators/
- Microsoft Security, Inside Tycoon2FA (04/03/2026): https://microsoft.com/en-us/security/blog/2026/03/04/inside-tycoon2fa-how-a-leading-aitm-phishing-kit-operated-at-scale
- OWASP, Forgot Password Cheat Sheet: https://cheatsheetseries.owasp.org/cheatsheets/Forgot_Password_Cheat_Sheet.html
- web.dev, Passkey form autofill: https://web.dev/articles/passkey-form-autofill
- MDN, PublicKeyCredential.isConditionalMediationAvailable(): https://developer.mozilla.org/docs/Web/API/PublicKeyCredential/isConditionalMediationAvailable
- PyPI, webauthn: https://pypi.org/project/webauthn/
