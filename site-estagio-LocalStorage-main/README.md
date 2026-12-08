# Portal de Vagas de Estágio

Projeto web desenvolvido para simular uma plataforma de consulta a oportunidades de estágio na área de Tecnologia da Informação. A aplicação reúne páginas de cadastro, login e apresentação de vagas, utilizando recursos do navegador para armazenar dados de demonstração.

## Funcionalidades

- Formulário de cadastro de usuário.
- Preenchimento de endereço a partir do CEP com integração à API ViaCEP.
- Validação básica dos campos e confirmação de senha no formulário.
- Tela de login demonstrativa.
- Exibição de informações do usuário após o acesso.
- Apresentação de oportunidades de estágio com links para páginas externas.
- Persistência de informações no navegador por meio da Web Storage API (localStorage).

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

- css — folhas de estilo.
- img — imagens utilizadas nas páginas.
- cadastro.html — formulário de cadastro.
- home.html — página inicial.
- login.html — tela de acesso.
- logado.html, logado2.html e logado3.html — páginas após o acesso.
- script.js — lógica de formulários, consulta de CEP e armazenamento.
- README.md — documentação.

## Como executar

O projeto é composto por arquivos estáticos e pode ser executado localmente.

1. Clone o repositório: https://github.com/IgorOliveira334/site-estagio-LocalStorage
2. Abra a pasta site-estagio-LocalStorage-main.
3. Abra home.html no navegador ou utilize uma extensão de servidor local, como Live Server, no Visual Studio Code.

A consulta de CEP depende de conexão com a internet e da disponibilidade da API ViaCEP.

## Sobre o armazenamento local

O projeto utiliza localStorage para manter os dados de demonstração no próprio navegador. Essas informações ficam associadas ao navegador e ao dispositivo utilizados, não em um banco de dados remoto.

> **Aviso de segurança:** a implementação atual é educacional. O código armazena a senha no localStorage sem proteção adequada. Não utilize senhas reais, dados pessoais sensíveis ou esta implementação como sistema de autenticação em produção. Em aplicações reais, a autenticação deve ser feita por um backend, com armazenamento seguro de senhas e gerenciamento adequado de sessão.

## Objetivo

Praticar fundamentos de desenvolvimento Front-End, manipulação do DOM, validação de formulários, consumo de API e armazenamento de dados no navegador.

## Autor

**Igor Oliveira**

- GitHub: [IgorOliveira334](https://github.com/IgorOliveira334)
- LinkedIn: [Perfil profissional](https://www.linkedin.com/in/igor-oliveira-15b949320/)
