const $ = id => document.getElementById(id);

const f = {
  user: $('user'),
  pass: $('pass'),
  pass2: $('pass2'),
  email: $('email'),
  age: $('age')
};

const rules = {
  user: v => !v ? 'Escreve um username.'
    : v.length < 3 ? 'Mínimo 3 caracteres.'
    : !/^[\w.-]+$/.test(v) ? 'Só letras, números, ponto, _ e -.' : '',

  pass: v => !v ? 'Escreve uma password.'
    : v.length < 6 ? 'Mínimo 6 caracteres.'
    : !/\d/.test(v) ? 'Inclui pelo menos um número.' : '',

  pass2: v => !v ? 'Repete a password.'
    : v !== f.pass.value ? 'As passwords não coincidem.' : '',

  email: v => !v ? 'Escreve o email.'
    : !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? 'Email inválido.' : '',

  age: v => v === '' ? 'Escreve a idade.'
    : !Number.isInteger(+v) || +v < 1 || +v > 120 ? 'Idade entre 1 e 120.' : ''
};

function check(k) {
  const el = f[k];
  const msg = rules[k](el.value.trim());
  el.nextElementSibling.textContent = msg;
  el.classList.toggle('bad', !!msg);
  el.classList.toggle('good', !msg && el.value !== '');
  return !msg;
}

Object.keys(f).forEach(k => {
  f[k].addEventListener('blur', () => check(k));
  f[k].addEventListener('input', () => {
    if (f[k].classList.contains('bad') || f[k].classList.contains('good')) check(k);
    if (k === 'pass' && f.pass2.value) check('pass2');
  });
});

$('form').addEventListener('submit', e => {
  e.preventDefault();
  const results = Object.keys(f).map(check);
  if (results.every(Boolean)) {
    $('troll').classList.add('on');
  } else {
    const firstBad = Object.keys(f).find(k => f[k].classList.contains('bad'));
    f[firstBad].focus();
  }
});

$('close').addEventListener('click', () => {
  $('troll').classList.remove('on');
  $('form').reset();
  Object.values(f).forEach(el => el.classList.remove('good', 'bad'));
});
