// Prioridad de operadores
const prioridad = (op) => {
  if (op === '+' || op === '-') return 1;
  if (op === '*' || op === '/') return 2;
  return 0;
};

// Convierte infija a postfija
function infijaAPostfija(exp) {
  const salida = [];
  const stack = [];
  const tokens = exp.match(/\d+|\+|\-|\*|\/|\(|\)/g);
  if (!tokens) return [];

  tokens.forEach(token => {
    if (!isNaN(token)) {
      salida.push(token);
    } else if (token === '(') {
      stack.push(token);
    } else if (token === ')') {
      while (stack.length && stack[stack.length - 1] !== '(') {
        salida.push(stack.pop());
      }
      stack.pop();
    } else {
      while (stack.length && prioridad(token) <= prioridad(stack[stack.length - 1])) {
        salida.push(stack.pop());
      }
      stack.push(token);
    }
  });

  while (stack.length) salida.push(stack.pop());
  return salida.join(' ');
}

// Convierte infija a prefija
function infijaAPrefija(exp) {
  let reversed = exp.split('').reverse().map(c => c === '(' ? ')' : c === ')' ? '(' : c).join('');
  let postfija = infijaAPostfija(reversed);
  return postfija.split(' ').reverse().join(' ');
}

// Evalúa la expresión
function evaluar(exp) {
  try {
    return eval(exp); // solo para pruebas simples
  } catch {
    return "Error";
  }
}

// Función principal
function calcular() {
  const input = document.getElementById("expresion").value;

  const t1 = performance.now(); // inicio tiempo
  const resultado = evaluar(input);
  const t2 = performance.now(); // fin tiempo

  const tiempoHoras = ((t2 - t1) / (1000 * 60 * 60)).toFixed(10);

  document.getElementById("infija").textContent = input;
  document.getElementById("prefija").textContent = infijaAPrefija(input);
  document.getElementById("postfija").textContent = infijaAPostfija(input);
  document.getElementById("resultado").textContent = resultado;
  document.getElementById("tiempo").textContent = tiempoHoras + " hrs";
}

// Conectar botón
document.getElementById("btnCalcular").addEventListener("click", calcular);
window.calcular = calcular;
