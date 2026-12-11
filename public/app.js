const $ = (id) => document.getElementById(id);
let category = 'Length';

function format(n) {
  const size = Math.abs(n);
  if (size !== 0 && (size >= 1e15 || size < 1e-6)) return n.toExponential();
  return n.toLocaleString('en-US', { maximumSignificantDigits: 10 });
}

function update() {
  const value = $('value').valueAsNumber;
  const from = $('from').value;
  const to = $('to').value;
  $('result').textContent = '';
  if (Number.isNaN(value)) {
    $('summary').textContent = 'Enter a number to convert.';
    return;
  }
  const result = convert(category, value, from, to);
  if (result === null) {
    $('summary').textContent = 'That temperature is below absolute zero.';
    return;
  }
  const { units } = CATEGORIES[category];
  $('result').textContent = format(result);
  $('summary').textContent = `${format(value)} ${units[from][0]} = ${format(result)} ${units[to][0]}`;
}

function selectCategory(name) {
  category = name;
  const { units, from, to } = CATEGORIES[name];
  for (const id of ['from', 'to']) {
    $(id).replaceChildren(...Object.entries(units).map(([key, [label]]) => new Option(label, key)));
  }
  $('from').value = from;
  $('to').value = to;
  for (const button of $('categories').children) {
    button.setAttribute('aria-pressed', String(button.textContent === name));
  }
  update();
}

for (const name of Object.keys(CATEGORIES)) {
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = name;
  button.addEventListener('click', () => selectCategory(name));
  $('categories').append(button);
}
$('value').addEventListener('input', update);
$('from').addEventListener('change', update);
$('to').addEventListener('change', update);
$('swap').addEventListener('click', () => {
  [$('from').value, $('to').value] = [$('to').value, $('from').value];
  update();
});
selectCategory(category);
