
document.addEventListener('DOMContentLoaded', function () {
  const cepInput = document.getElementById('cep');
  const nomeInput = document.getElementById('nome');
  const sobrenomeInput = document.getElementById('sobrenome');
  const passwordInput = document.getElementById('password');
  const confirmPasswordInput = document.getElementById('confirm-password');

  const formularioCadastro = document.getElementById('formCadastro');
  const formularioLogin = document.getElementById('formLogin');

  let consultaCepAtual = 0;

  if (formularioCadastro) {
    formularioCadastro.addEventListener('submit', cadastrarUsuario);
  }

  if (formularioLogin) {
    formularioLogin.addEventListener('submit', logarUsuario);
  }

  function limparFormulario() {
    const campos = ['rua', 'bairro', 'cidade', 'estado'];

    campos.forEach(function (id) {
      const campo = document.getElementById(id);

      if (campo) {
        campo.value = '';
      }
    });
  }

  if (cepInput) {
    cepInput.addEventListener('input', function () {
      consultaCepAtual++;
    });

    cepInput.addEventListener('blur', async function () {
      const numeroConsulta = ++consultaCepAtual;
      const cep = this.value.replace(/\D/g, '');

      if (cep === '') {
        limparFormulario();
        return;
      }

      if (!/^[0-9]{8}$/.test(cep)) {
        limparFormulario();
        alert('Formato de CEP inválido.');
        return;
      }

      try {
        const response = await fetch(
          `https://viacep.com.br/ws/${cep}/json/`
        );

        if (!response.ok) {
          throw new Error('Falha na consulta do CEP.');
        }

        const data = await response.json();

        if (numeroConsulta !== consultaCepAtual) {
          return;
        }

        if (data.erro) {
          limparFormulario();
          alert('CEP não encontrado.');
          return;
        }

        const campos = {
          rua: data.logradouro,
          bairro: data.bairro,
          cidade: data.localidade,
          estado: data.uf
        };

        Object.entries(campos).forEach(function ([id, valor]) {
          const campo = document.getElementById(id);

          if (campo) {
            campo.value = valor || '';
          }
        });
      } catch (error) {
        if (numeroConsulta !== consultaCepAtual) {
          return;
        }

        limparFormulario();
        alert('Não foi possível buscar o CEP. Verifique sua conexão e tente novamente.');
      }
    });
  }

  [nomeInput, sobrenomeInput].forEach(function (campo) {
    if (campo) {
      campo.addEventListener('input', function () {
        this.value = this.value.replace(/[0-9]/g, '');
      });
    }
  });

  function checkPasswordsMatch() {
    if (!passwordInput || !confirmPasswordInput) {
      return;
    }

    if (passwordInput.value === confirmPasswordInput.value) {
      confirmPasswordInput.setCustomValidity('');
    } else {
      confirmPasswordInput.setCustomValidity('As senhas não coincidem.');
    }
  }

  if (passwordInput && confirmPasswordInput) {
    passwordInput.addEventListener('input', checkPasswordsMatch);
    confirmPasswordInput.addEventListener('input', checkPasswordsMatch);
  }

  atualizarNomeUsuario();
});

function cadastrarUsuarioLocalStorage(
  nome,
  sobrenome,
  cep,
  rua,
  bairro,
  cidade,
  estado,
  email,
  password
) {
  const usuario = {
    nome: nome,
    sobrenome: sobrenome,
    cep: cep,
    rua: rua,
    bairro: bairro,
    cidade: cidade,
    estado: estado,
    email: email,
    password: password
  };

  try {
    localStorage.setItem('usuario', JSON.stringify(usuario));
    return true;
  } catch (error) {
    return false;
  }
}

function cadastrarUsuario(event) {
  event.preventDefault();

  const formulario = event.currentTarget;

  const confirmPasswordInput = document.getElementById('confirm-password');

  if (confirmPasswordInput) {
    confirmPasswordInput.setCustomValidity(
      confirmPasswordInput.value === document.getElementById('password').value
        ? ''
        : 'As senhas não coincidem.'
    );
  }

  if (!formulario.checkValidity()) {
    formulario.reportValidity();
    return;
  }

  const campos = [
    'nome',
    'sobrenome',
    'cep',
    'rua',
    'bairro',
    'cidade',
    'estado',
    'email',
    'password'
  ];

  const valores = {};

  for (const id of campos) {
    const campo = document.getElementById(id);

    if (!campo) {
      alert('Não foi possível encontrar todos os campos do cadastro.');
      return;
    }

    valores[id] = id === 'password'
      ? campo.value
      : campo.value.trim();
  }

  if (!confirmPasswordInput || valores.password !== confirmPasswordInput.value) {
    alert('As senhas não coincidem.');
    return;
  }

  const cep = valores.cep.replace(/\D/g, '');

  if (!/^[0-9]{8}$/.test(cep)) {
    alert('Informe um CEP válido.');
    return;
  }

  const email = valores.email.toLowerCase();

  const cadastroSalvo = cadastrarUsuarioLocalStorage(
    valores.nome,
    valores.sobrenome,
    cep,
    valores.rua,
    valores.bairro,
    valores.cidade,
    valores.estado,
    email,
    valores.password
  );

  if (!cadastroSalvo) {
    alert('Não foi possível salvar seu cadastro neste navegador.');
    return;
  }

  alert('Cadastro realizado com sucesso! Faça seu login.');

  window.location.href = 'login.html';
}

function logarUsuario(event) {
  event.preventDefault();

  const formulario = event.currentTarget;

  if (!formulario.checkValidity()) {
    formulario.reportValidity();
    return;
  }

  const emailInput = document.getElementById('email');
  const passwordInput = document.getElementById('password');

  if (!emailInput || !passwordInput) {
    alert('Não foi possível encontrar os campos de login.');
    return;
  }

  const email = emailInput.value.trim().toLowerCase();
  const password = passwordInput.value;

  try {
    const usuarioSalvo = localStorage.getItem('usuario');

    if (!usuarioSalvo) {
      alert('Nenhum usuário cadastrado. Faça seu cadastro primeiro.');
      return;
    }

    const usuario = JSON.parse(usuarioSalvo);

    if (
      !usuario ||
      typeof usuario.email !== 'string' ||
      typeof usuario.password !== 'string'
    ) {
      alert('Os dados do cadastro estão incompletos. Faça o cadastro novamente.');
      return;
    }

    if (
      usuario.email.toLowerCase() === email &&
      usuario.password === password
    ) {
      window.location.href = 'logado.html';
      return;
    }

    alert('Usuário ou senha incorretos.');
  } catch (error) {
    alert('Não foi possível verificar o cadastro salvo. Tente realizar o cadastro novamente.');
  }
}

function obterNomeUsuario() {
  try {
    const usuarioString = localStorage.getItem('usuario');

    if (!usuarioString) {
      return null;
    }

    const usuario = JSON.parse(usuarioString);

    if (!usuario || typeof usuario.nome !== 'string') {
      return null;
    }

    return usuario.nome;
  } catch (error) {
    return null;
  }
}

function atualizarNomeUsuario() {
  const nomeUsuarioElement = document.getElementById('nomeUsuario');

  if (!nomeUsuarioElement) {
    return;
  }

  const nomeUsuario = obterNomeUsuario();

  if (nomeUsuario) {
    nomeUsuarioElement.textContent =
      `Seja bem-vindo ao nosso site ${nomeUsuario}`;
  }
}
