# EstágioDev — Portal de Vagas de Estágio

O **EstágioDev** é um projeto web desenvolvido para simular uma plataforma de consulta a oportunidades de estágio na área de Tecnologia da Informação.

A aplicação reúne funcionalidades de cadastro, login demonstrativo e apresentação de vagas, utilizando HTML, CSS e JavaScript para praticar conceitos fundamentais do desenvolvimento Front-End.

## Funcionalidades

- Cadastro de usuários por formulário.
- Consulta de endereço por CEP utilizando a API ViaCEP.
- Validação básica dos campos e confirmação de senha.
- Tela de login demonstrativa.
- Exibição do nome do usuário após o acesso.
- Apresentação de oportunidades de estágio com links externos.
- Armazenamento de dados no navegador por meio da Web Storage API (`localStorage`).

## Tecnologias utilizadas

| Tecnologia | Utilização |
| --- | --- |
| HTML5 | Estrutura e organização das páginas |
| CSS3 | Estilização e responsividade |
| JavaScript | Validações, interações e manipulação do DOM |
| Bootstrap | Componentes e sistema de layout |
| Bootstrap Icons | Ícones da interface |
| Google Fonts | Tipografia |
| ViaCEP API | Consulta de endereços por CEP |
| LocalStorage | Armazenamento local de dados demonstrativos |

## Estrutura do projeto

```text
site-estagio-LocalStorage-main/
├── css/
│   ├── cadastro.css
│   ├── home.css
│   ├── logado.css
│   └── ...
├── img/
├── cadastro.html
├── home.html
├── login.html
├── logado.html
├── logado2.html
├── logado3.html
├── script.js
└── README.md
```

## Como executar

O projeto utiliza arquivos estáticos e pode ser executado localmente.

1. Clone o repositório:

   ```bash
   git clone https://github.com/IgorOliveira334/site-estagio-LocalStorage.git
   ```

2. Acesse a pasta do projeto:

   ```bash
   cd site-estagio-LocalStorage/site-estagio-LocalStorage-main
   ```

3. Abra o arquivo `home.html` no navegador ou utilize uma extensão de servidor local, como o Live Server, no Visual Studio Code.

**Observação:** a consulta de CEP depende de conexão com a internet e da disponibilidade da API ViaCEP.

## Armazenamento local e segurança

O projeto utiliza `localStorage` para armazenar dados demonstrativos diretamente no navegador. Essas informações ficam associadas ao navegador e ao dispositivo utilizados, não a um banco de dados remoto.

> **Aviso de segurança:** este projeto tem finalidade exclusivamente educacional. O armazenamento de senhas em `localStorage` não é adequado para autenticação real. Não utilize senhas reais nem dados pessoais sensíveis. Em aplicações de produção, a autenticação deve ser implementada por um backend, com armazenamento seguro de senhas e gerenciamento adequado de sessões.

## Objetivo do projeto

Praticar e desenvolver conhecimentos em:

- Estruturação de páginas com HTML5.
- Estilização e organização de layouts com CSS3.
- Lógica de programação com JavaScript.
- Manipulação do DOM.
- Validação de formulários.
- Consumo de APIs externas.
- Armazenamento de informações no navegador.
- Organização de arquivos e estrutura de projetos Front-End.

## Autor

**Igor Oliveira**

- [GitHub](https://github.com/IgorOliveira334)
- [LinkedIn](https://www.linkedin.com/in/igor-oliveira-15b949320/)
- [E-mail](mailto:igor.oliveira.7780@gmail.com)
