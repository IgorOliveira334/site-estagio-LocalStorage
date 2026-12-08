# Portal de Vagas de Estágio

Projeto web desenvolvido para simular uma plataforma de consulta a oportunidades de estágio na área de Tecnologia da Informação. A aplicação reúne páginas de cadastro, login e apresentação de vagas, utilizando recursos do navegador para armazenar dados de demonstração.

## Funcionalidades

- Formulário de cadastro de usuário.
- Consulta de endereço por CEP com a API ViaCEP.
- Validação básica dos campos e confirmação de senha.
- Tela de login demonstrativa.
- Exibição de informações do usuário após o acesso.
- Apresentação de oportunidades com links para páginas externas.
- Armazenamento de dados no navegador por meio da Web Storage API (`localStorage`).

## Tecnologias

| Tecnologia | Utilização |
| --- | --- |
| HTML5 | Estrutura das páginas |
| CSS3 | Estilização |
| JavaScript | Validações, interações e armazenamento local |
| Bootstrap | Componentes e layout |
| Bootstrap Icons | Ícones |
| Google Fonts | Tipografia |
| ViaCEP | Consulta de endereço por CEP |

## Estrutura do projeto

- `css/` — folhas de estilo.
- `img/` — imagens utilizadas nas páginas.
- `cadastro.html` — formulário de cadastro.
- `home.html` — página inicial.
- `login.html` — tela de acesso.
- `logado.html`, `logado2.html` e `logado3.html` — páginas após o acesso.
- `script.js` — lógica de formulários, consulta de CEP e armazenamento.

## Como executar

O projeto utiliza arquivos estáticos e pode ser executado localmente.

1. Clone o repositório:

   ```bash
   git clone https://github.com/IgorOliveira334/site-estagio-LocalStorage.git
   ```

2. Entre na pasta do projeto:

   ```bash
   cd site-estagio-LocalStorage/site-estagio-LocalStorage-main
   ```

3. Abra `home.html` no navegador ou utilize uma extensão de servidor local, como Live Server, no Visual Studio Code.

A consulta de CEP depende de conexão com a internet e da disponibilidade da API ViaCEP.

## Armazenamento local e segurança

O projeto utiliza `localStorage` para manter dados de demonstração no próprio navegador. Essas informações ficam associadas ao navegador e ao dispositivo utilizados, não a um banco de dados remoto.

> **Aviso:** esta implementação tem finalidade educacional. O armazenamento de senhas no `localStorage` não é adequado para autenticação real. Não utilize senhas reais nem dados pessoais sensíveis neste projeto. Em aplicações reais, a autenticação deve ser implementada por um backend, com armazenamento seguro de senhas e gerenciamento adequado de sessão.

## Objetivo

Praticar fundamentos de desenvolvimento Front-End, manipulação do DOM, validação de formulários, consumo de API e armazenamento de dados no navegador.

## Autor

**Igor Oliveira**

- [GitHub](https://github.com/IgorOliveira334)
- [LinkedIn](https://www.linkedin.com/in/igor-oliveira-15b949320/)
- [E-mail](mailto:igor.oliveira.7780@gmail.com)
