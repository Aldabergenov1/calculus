// Problems with random numbers for the page "Review", see site/review.js. The order follows the lessons.
import { ratio, sum, texRatio } from '../site/random.js';

const tex = String.raw;
const lim = tex`\displaystyle\lim`;
/** e^n, e or 1/e^n as TeX. */
const power = (n) => (n === 1 ? 'e' : `e^{${n}}`);

export const REVIEW = [
  // ---------- functions and limits ----------
  { lesson: 'graph', make(r) {
    const a = r.int(1, 6), b = r.int(2, 4), c = r.other(-4, 4), k = r.int(1, 3), g = sum([b, 'x'], [c]);
    return {
      q: [tex`$f(x)=x^2+${a}$, $\ g(x)=${g}$. Найди $f(g(${k}))$.`, tex`$f(x)=x^2+${a}$, $\ g(x)=${g}$. Find $f(g(${k}))$.`],
      answer: (b * k + c) ** 2 + a, wrong: [[b * (k * k + a) + c, ['Это $g(f(x))$. Внутренняя функция считается первой.', 'That is $g(f(x))$. The inner function goes first.']]],
      verify: `f(x) = x^2 + ${a} | g(x) = ${g} | f(g(${k}))`,
      solution: [tex`$g(${k})=${b * k + c}$, потом $f(${b * k + c})=${(b * k + c) ** 2 + a}$.`, tex`$g(${k})=${b * k + c}$, then $f(${b * k + c})=${(b * k + c) ** 2 + a}$.`],
    };
  } },
  { lesson: 'graph', make(r) {
    const p = r.other(-5, 5), q = r.other(-5, 5), f = `(${sum([1, 'x'], [-p])})^2${q > 0 ? '+' : '-'}${Math.abs(q)}`;
    return {
      q: [tex`График $y=x^2$ сдвинули на $${Math.abs(p)}$ ${p > 0 ? 'вправо' : 'влево'} и на $${Math.abs(q)}$ ${q > 0 ? 'вверх' : 'вниз'}. Введи новую формулу.`, tex`The graph $y=x^2$ was shifted by $${Math.abs(p)}$ to the ${p > 0 ? 'right' : 'left'} and by $${Math.abs(q)}$ ${q > 0 ? 'up' : 'down'}. Enter the new formula.`],
      answer: f, variable: 'x', wrong: [[`(${sum([1, 'x'], [p])})^2 + ${q}`, ['По горизонтали график уехал в другую сторону. Проверь вершину.', 'Horizontally the graph went the other way. Check the vertex.']]],
      verify: `x^2 + (${-2 * p}) x + ${p * p + q}`,
      solution: [tex`Вершина стоит в точке $(${p},\ ${q})$: $\ y=${f}$.`, tex`The vertex is at $(${p},\ ${q})$: $\ y=${f}$.`],
    };
  } },
  { lesson: 'exponential', make(r) {
    const T = r.int(2, 9), K = r.pick([3, 5, 6, 7, 10]);
    return {
      q: [tex`Бактерий становится вдвое больше каждые $${T}$ ч. Через сколько часов их будет в $${K}$ раз больше, чем сейчас?`, tex`Bacteria double every $${T}$ hours. After how many hours will there be $${K}$ times as many as now?`],
      answer: `${T} ln(${K})/ln(2)`, wrong: [[ratio(T * K, 2), ['Рост не равномерный: за одинаковое время умножается, а не прибавляется.', 'The growth is not uniform: in equal times it multiplies, it does not add.']], [`${T} ln(2)/ln(${K})`, ['Дробь перевёрнута.', 'The fraction is upside down.']]],
      verify: `lg(${K}^${T})/lg(2)`,
      solution: [tex`$2^{t/${T}}=${K}$, поэтому $t=${T}\cdot\dfrac{\ln ${K}}{\ln 2}$.`, tex`$2^{t/${T}}=${K}$, so $t=${T}\cdot\dfrac{\ln ${K}}{\ln 2}$.`],
    };
  } },
  { lesson: 'sequence', make(r) {
    const a = r.int(2, 9), b = r.other(-6, 6), c = r.other(2, 7, a), d = r.int(1, 9);
    return {
      q: [tex`Найди $${lim}_{n\to\infty}\frac{${sum([a, 'n^2'], [b, 'n'])}}{${sum([c, 'n^2'], [d])}}$.`, tex`Find $${lim}_{n\to\infty}\frac{${sum([a, 'n^2'], [b, 'n'])}}{${sum([c, 'n^2'], [d])}}$.`],
      answer: ratio(a, c), wrong: [[0, ['Старшие степени одинаковые, ни верх, ни низ не побеждает.', 'The highest powers are equal, neither the top nor the bottom wins.']], [ratio(a + b, c + d), ['Это первый член, $n=1$.', 'That is the first term, $n=1$.']]],
      verify: `(${a}*1e18 + ${b}*1e9)/(${c}*1e18 + ${d})`,
      solution: [tex`Раздели верх и низ на $n^2$: останется $${texRatio(a, c)}$.`, tex`Divide the top and the bottom by $n^2$: what remains is $${texRatio(a, c)}$.`],
    };
  } },
  { lesson: 'sequence', make(r) {
    const a = r.int(2, 3), b = r.int(1, 3);
    return {
      q: [tex`Найди $${lim}_{n\to\infty}\left(1+\frac ${a}n\right)^{${sum([b, 'n'])}}$.`, tex`Find $${lim}_{n\to\infty}\left(1+\frac ${a}n\right)^{${sum([b, 'n'])}}$.`],
      answer: `exp(${a * b})`, wrong: [[1, ['Основание стремится к $1$, но показатель растёт без предела.', 'The base tends to $1$, but the exponent grows without bound.']], [`exp(${b})`, ['Внутри скобки не $\\frac1n$, числитель тоже важен.', 'It is not $\\frac1n$ in the bracket, the numerator matters too.']]],
      verify: `(1 + ${a}*1e-8)^(${b}*1e8)`,
      solution: [tex`$\left(1+\frac ${a}n\right)^{n/${a}}\to e$, а показатель в $${a * b}$ раз больше: $${power(a * b)}$.`, tex`$\left(1+\frac ${a}n\right)^{n/${a}}\to e$, and the exponent is $${a * b}$ times larger: $${power(a * b)}$.`],
    };
  } },
  { lesson: 'limit', make(r) {
    const p = r.other(-5, 5), q = r.other(-5, 5, p, -p), top = sum([1, 'x^2'], [-p - q, 'x'], [p * q]), low = sum([1, 'x'], [-p]);
    return {
      q: [tex`Найди $${lim}_{x\to${p}}\frac{${top}}{${low}}$.`, tex`Find $${lim}_{x\to${p}}\frac{${top}}{${low}}$.`],
      answer: p - q, wrong: [[0, ['$\\frac00$ ещё не ответ. Разложи числитель на множители.', '$\\frac00$ is not an answer yet. Factor the numerator.']], [p + q, ['Проверь знак во второй скобке.', 'Check the sign in the second bracket.']]],
      verify: `f(x) = (${top})/(${low}) | (f(${p} + 1e-3) + f(${p} - 1e-3))/2`,
      solution: [tex`Числитель равен $(${low})(${sum([1, 'x'], [-q])})$, после сокращения подставляем $x=${p}$.`, tex`The numerator is $(${low})(${sum([1, 'x'], [-q])})$, after cancelling put $x=${p}$.`],
    };
  } },
  { lesson: 'limit', make(r) {
    const a = r.int(2, 9), b = r.other(2, 9, a);
    return {
      q: [tex`Найди $${lim}_{x\to0}\frac{\sin ${a}x}{${b}x}$.`, tex`Find $${lim}_{x\to0}\frac{\sin ${a}x}{${b}x}$.`],
      answer: ratio(a, b), wrong: [[ratio(b, a), ['Дробь перевёрнута.', 'The fraction is upside down.']], [ratio(1, b), [tex`Под синусом $${a}x$, а не $x$.`, tex`There is $${a}x$ under the sine, not $x$.`]]],
      verify: `sin(${a}*1e-5)/(${b}*1e-5)`,
      solution: [tex`$\dfrac{\sin ${a}x}{${a}x}\to1$, остаётся $${texRatio(a, b)}$.`, tex`$\dfrac{\sin ${a}x}{${a}x}\to1$, what remains is $${texRatio(a, b)}$.`],
    };
  } },
  { lesson: 'limit', make(r) {
    const a = r.int(2, 7), b = r.int(1, 5), top = tex`\sqrt{${sum([b, 'x'], [a * a])}}-${a}`;
    return {
      q: [tex`Найди $${lim}_{x\to0}\frac{${top}}x$.`, tex`Find $${lim}_{x\to0}\frac{${top}}x$.`],
      answer: ratio(b, 2 * a), wrong: [[0, ['$\\frac00$ ещё не ответ. Домножь на сумму корня и числа.', '$\\frac00$ is not an answer yet. Multiply by the sum of the root and the number.']], [ratio(b, a), ['В знаменателе после домножения стоит сумма, а не одно число.', 'After multiplying the denominator has a sum, not one number.']]],
      verify: `f(x) = (sqrt(${b}x + ${a * a}) - ${a})/x | (f(1e-4) + f(-1e-4))/2`,
      solution: [tex`Домножим на сопряжённое: $\dfrac{${sum([b, 'x'])}}{x\left(\sqrt{${sum([b, 'x'], [a * a])}}+${a}\right)}\to\dfrac{${b}}{${2 * a}}$.`, tex`Multiply by the conjugate: $\dfrac{${sum([b, 'x'])}}{x\left(\sqrt{${sum([b, 'x'], [a * a])}}+${a}\right)}\to\dfrac{${b}}{${2 * a}}$.`],
    };
  } },
  { lesson: 'limit', make(r) {
    const a = r.int(1, 9), root = tex`\sqrt{${sum([1, 'x^2'], [a, 'x'])}}`;
    return {
      q: [tex`Найди $${lim}_{x\to+\infty}\left(${root}-x\right)$.`, tex`Find $${lim}_{x\to+\infty}\left(${root}-x\right)$.`],
      answer: ratio(a, 2), wrong: [[0, ['Разность двух бесконечностей сама по себе ничего не говорит. Избавься от корня.', 'A difference of two infinities says nothing by itself. Get rid of the root.']], [a, ['В знаменателе корень ведёт себя как $x$, и там стоит примерно $2x$.', 'In the denominator the root behaves like $x$, so there is about $2x$.']]],
      verify: `${a}/(sqrt(1 + ${a}*1e-9) + 1)`,
      solution: [tex`Домножим на сопряжённое: $\dfrac{${sum([a, 'x'])}}{${root}+x}\to${texRatio(a, 2)}$.`, tex`Multiply by the conjugate: $\dfrac{${sum([a, 'x'])}}{${root}+x}\to${texRatio(a, 2)}$.`],
    };
  } },
  { lesson: 'continuity', make(r) {
    const k = r.other(-3, 3), a = r.int(1, 6), b = r.int(2, 4);
    return {
      q: [tex`$f(x)=x^2+${a}$ при $x<${k}$ и $f(x)=${b}x+c$ при $x\ge${k}$. При каком $c$ функция непрерывна?`, tex`$f(x)=x^2+${a}$ for $x<${k}$ and $f(x)=${b}x+c$ for $x\ge${k}$. For which $c$ is the function continuous?`],
      answer: k * k + a - b * k, wrong: [[k * k + a, ['Это высота, к которой приходит левый кусок. Правый в той же точке равен $c$ плюс ещё кое-что.', 'That is the height the left piece comes to. The right one at the same point is $c$ plus something else.']], [k * k + a + b * k, ['Знак: слагаемое с $x$ переходит в другую часть.', 'The sign: the term with $x$ moves to the other side.']]],
      verify: `f(x) = x^2 + ${a} | g(x) = ${b}x | f(${k}) - g(${k})`,
      solution: [tex`$${k * k + a}=${b * k}+c$, откуда $c=${k * k + a - b * k}$.`, tex`$${k * k + a}=${b * k}+c$, so $c=${k * k + a - b * k}$.`],
    };
  } },

  // ---------- the derivative ----------
  { lesson: 'velocity', make(r) {
    const a = r.int(1, 3), b = r.other(-5, 5), c = r.other(-6, 6), k = r.other(-2, 3), f = sum([a, 'x^3'], [b, 'x^2'], [c, 'x']);
    return {
      q: [tex`$f(x)=${f}$. Найди $f'(${k})$.`, tex`$f(x)=${f}$. Find $f'(${k})$.`],
      answer: 3 * a * k * k + 2 * b * k + c, wrong: [[a * k ** 3 + b * k * k + c * k, ['Это значение функции, а не наклон.', 'That is the value of the function, not the slope.']]],
      verify: `f(x) = ${f} | f'(${k})`,
      solution: [tex`$f'(x)=${sum([3 * a, 'x^2'], [2 * b, 'x'], [c])}$.`, tex`$f'(x)=${sum([3 * a, 'x^2'], [2 * b, 'x'], [c])}$.`],
    };
  } },
  { lesson: 'velocity', make(r) {
    const a = r.other(-6, 6), k = r.int(3, 5), s = sum([1, 't^3'], [a, 't']);
    return {
      q: [tex`Координата тела $s(t)=${s}$. Найди среднюю скорость между $t=1$ и $t=${k}$.`, tex`The coordinate of a body is $s(t)=${s}$. Find the average velocity between $t=1$ and $t=${k}$.`],
      answer: k * k + k + 1 + a, wrong: [[k ** 3 - 1 + a * (k - 1), ['Это перемещение, его ещё надо разделить на время.', 'That is the displacement, it still has to be divided by the time.']], [ratio(3 + 3 * k * k + 2 * a, 2), ['Это среднее скоростей на концах, а скорость меняется неравномерно.', 'That is the mean of the velocities at the ends, but the velocity does not change evenly.']]],
      verify: `s(t) = ${s} | (s(${k}) - s(1))/${k - 1}`,
      solution: [tex`$\dfrac{s(${k})-s(1)}{${k}-1}=\dfrac{${k ** 3 - 1 + a * (k - 1)}}{${k - 1}}$.`, tex`$\dfrac{s(${k})-s(1)}{${k}-1}=\dfrac{${k ** 3 - 1 + a * (k - 1)}}{${k - 1}}$.`],
    };
  } },
  { lesson: 'linear', make(r) {
    const a = r.other(-5, 5), b = r.other(-5, 5), k = r.other(-3, 3), f = sum([1, 'x^2'], [a, 'x'], [b]), m = 2 * k + a;
    return {
      q: [tex`Напиши уравнение касательной к $y=${f}$ в точке $x=${k}$.`, tex`Write the equation of the tangent to $y=${f}$ at $x=${k}$.`],
      answer: sum([m, 'x'], [b - k * k]), variable: 'x', wrong: [[sum([m, 'x'], [k * k + a * k + b]), [tex`Наклон верный, но при $x=${k}$ прямая проходит не через точку графика.`, tex`The slope is right, but at $x=${k}$ the line does not pass through the point of the graph.`]], [sum([2, 'x'], [a]), ['Это производная во всех точках сразу, а нужна одна прямая.', 'That is the derivative at every point at once, and one line is needed.']]],
      verify: `f(x) = ${f} | f(${k}) + f'(${k})(x - (${k}))`,
      solution: [tex`Высота $${k * k + a * k + b}$, наклон $${m}$: $\ y=${sum([m, 'x'], [b - k * k])}$.`, tex`The height is $${k * k + a * k + b}$, the slope is $${m}$: $\ y=${sum([m, 'x'], [b - k * k])}$.`],
    };
  } },
  { lesson: 'rules', make(r) {
    const u = r.int(2, 6), du = r.other(-5, 5), v = r.int(2, 6), dv = r.other(-5, 5), k = r.int(1, 5);
    return {
      q: [tex`$u(${k})=${u}$, $u'(${k})=${du}$, $v(${k})=${v}$, $v'(${k})=${dv}$. Найди $(uv)'(${k})$.`, tex`$u(${k})=${u}$, $u'(${k})=${du}$, $v(${k})=${v}$, $v'(${k})=${dv}$. Find $(uv)'(${k})$.`],
      answer: du * v + u * dv, wrong: [[du * dv, ['Это произведение производных. Слагаемых два, и в каждом один множитель целый.', 'That is the product of the derivatives. There are two terms, and in each of them one factor is left whole.']]],
      verify: `f(x) = (${u} + (${du})(x - ${k}))(${v} + (${dv})(x - ${k})) | f'(${k})`,
      solution: [tex`$u'v+uv'=${du * v}+(${u * dv})$.`, tex`$u'v+uv'=${du * v}+(${u * dv})$.`],
    };
  } },
  { lesson: 'rules', make(r) {
    const a = r.other(-6, 6), b = r.int(1, 5), top = sum([1, 'x^2'], [a]), low = sum([1, 'x'], [b]);
    return {
      q: [tex`Введи производную функции $\dfrac{${top}}{${low}}$.`, tex`Enter the derivative of $\dfrac{${top}}{${low}}$.`],
      answer: `(${sum([1, 'x^2'], [2 * b, 'x'], [-a])})/(${low})^2`, variable: 'x', wrong: [['2x', ['Производную дроби нельзя брать отдельно сверху и снизу.', 'The derivative of a fraction is not taken separately at the top and at the bottom.']], [`(${sum([3, 'x^2'], [2 * b, 'x'], [a])})/(${low})^2`, ['В числителе должна быть разность.', 'The numerator must be a difference.']]],
      verify: `f(x) = (${top})/(${low}) | f'(x)`,
      solution: [tex`$\dfrac{2x(${low})-(${top})}{(${low})^2}=\dfrac{${sum([1, 'x^2'], [2 * b, 'x'], [-a])}}{(${low})^2}$.`, tex`$\dfrac{2x(${low})-(${top})}{(${low})^2}=\dfrac{${sum([1, 'x^2'], [2 * b, 'x'], [-a])}}{(${low})^2}$.`],
    };
  } },
  { lesson: 'chain', make(r) {
    const n = r.int(3, 5), a = r.other(1, 5), g = sum([1, 'x^2'], [a]);
    return {
      q: [tex`Введи производную функции $(${g})^{${n}}$.`, tex`Enter the derivative of $(${g})^{${n}}$.`],
      answer: `${2 * n}x (${g})^${n - 1}`, variable: 'x', wrong: [[`${n}(${g})^${n - 1}`, ['Осталось умножить на производную того, что внутри.', 'It remains to multiply by the derivative of what is inside.']]],
      verify: `f(x) = (${g})^${n} | f'(x)`,
      solution: [tex`$${n}(${g})^{${n - 1}}\cdot2x$.`, tex`$${n}(${g})^{${n - 1}}\cdot2x$.`],
    };
  } },
  { lesson: 'chain', make(r) {
    const [a, b] = r.pick([[3, 4], [4, 3], [6, 8], [8, 6], [5, 12], [12, 5]]), c = a * a + b * b, y = r.pick([1, -1]) * b;
    return {
      q: [tex`Кривая $x^2+y^2=${c}$. Найди наклон касательной в точке $(${a},\ ${y})$.`, tex`The curve is $x^2+y^2=${c}$. Find the slope of the tangent at the point $(${a},\ ${y})$.`],
      answer: ratio(-a, y), wrong: [[ratio(a, y), ['Знак потерялся при переносе.', 'The sign was lost when the term was moved.']], [ratio(-y, a), ['Дробь перевёрнута.', 'The fraction is upside down.']]],
      verify: `f(x) = ${y > 0 ? '' : '-'}sqrt(${c} - x^2) | f'(${a})`,
      solution: [tex`$2x+2y\,y'=0$, поэтому $y'=-\dfrac xy=${texRatio(-a, y)}$.`, tex`$2x+2y\,y'=0$, so $y'=-\dfrac xy=${texRatio(-a, y)}$.`],
    };
  } },
  { lesson: 'elementary', make(r) {
    const a = r.other(-4, 5), b = r.int(1, 6);
    return {
      q: [tex`Введи производную функции $\sin(${sum([a, 'x'], [b])})$.`, tex`Enter the derivative of $\sin(${sum([a, 'x'], [b])})$.`],
      answer: `${a} cos(${sum([a, 'x'], [b])})`, variable: 'x', wrong: [[`cos(${sum([a, 'x'], [b])})`, ['Забыт множитель из скобки.', 'The factor from the bracket is forgotten.']], [`-(${a}) cos(${sum([a, 'x'], [b])})`, ['Знак меняется у косинуса, а здесь синус.', 'The sign changes for a cosine, and this is a sine.']]].slice(a === 1 ? 1 : 0),
      verify: `f(x) = sin(${sum([a, 'x'], [b])}) | f'(x)`,
      solution: [tex`Производная синуса — косинус, производная скобки $${a}$.`, tex`The derivative of the sine is the cosine, the derivative of the bracket is $${a}$.`],
    };
  } },
  { lesson: 'elementary', make(r) {
    const a = r.other(-4, 4, 1);
    return {
      q: [tex`Введи производную функции $x\,e^{${sum([a, 'x'])}}$.`, tex`Enter the derivative of $x\,e^{${sum([a, 'x'])}}$.`],
      answer: `(${sum([1], [a, 'x'])}) exp(${a}x)`, variable: 'x', wrong: [[`${a} exp(${a}x)`, ['Это произведение производных, а нужно правило произведения.', 'That is the product of the derivatives, and the product rule is needed.']], [`(1 + x) exp(${a}x)`, [tex`У $e^{${sum([a, 'x'])}}$ при дифференцировании выходит множитель $${a}$.`, tex`Differentiating $e^{${sum([a, 'x'])}}$ gives the factor $${a}$.`]]],
      verify: `f(x) = x exp(${a}x) | f'(x)`,
      solution: [tex`$1\cdot e^{${sum([a, 'x'])}}+x\cdot(${a})e^{${sum([a, 'x'])}}$.`, tex`$1\cdot e^{${sum([a, 'x'])}}+x\cdot(${a})e^{${sum([a, 'x'])}}$.`],
    };
  } },
  { lesson: 'elementary', make(r) {
    const a = r.int(1, 9), g = sum([1, 'x^2'], [a]);
    return {
      q: [tex`Введи производную функции $\ln(${g})$.`, tex`Enter the derivative of $\ln(${g})$.`],
      answer: `2x/(${g})`, variable: 'x', wrong: [[`1/(${g})`, ['Осталось умножить на производную того, что под логарифмом.', 'It remains to multiply by the derivative of what is under the logarithm.']], ['1/(2x)', ['Логарифм даёт единицу, делённую на всё, что под ним.', 'A logarithm gives one over everything under it.']]],
      verify: `f(x) = ln(${g}) | f'(x)`,
      solution: [tex`$\dfrac1{${g}}\cdot2x$.`, tex`$\dfrac1{${g}}\cdot2x$.`],
    };
  } },

  // ---------- what the derivative says about the graph ----------
  { lesson: 'mean-value', make(r) {
    const a = r.int(-3, 2), b = a + r.int(2, 6), p = r.other(-4, 4), f = sum([1, 'x^2'], [p, 'x']);
    return {
      q: [tex`В какой точке $c$ касательная к $y=${f}$ параллельна хорде между $x=${a}$ и $x=${b}$?`, tex`At which point $c$ is the tangent to $y=${f}$ parallel to the chord between $x=${a}$ and $x=${b}$?`],
      answer: ratio(a + b, 2), wrong: [[a + b + p, ['Это наклон хорды. Осталось найти точку с таким наклоном.', 'That is the slope of the chord. It remains to find the point with this slope.']]],
      verify: `f(x) = ${f} | ((f(${b}) - f(${a}))/${b - a} - (${p}))/2`,
      solution: [tex`Наклон хорды $${a + b + p}$. Решаем $${sum([2, 'x'], [p])}=${a + b + p}$.`, tex`The slope of the chord is $${a + b + p}$. Solve $${sum([2, 'x'], [p])}=${a + b + p}$.`],
    };
  } },
  { lesson: 'extrema', make(r) {
    const k = r.int(1, 3), m = r.other(-9, 9), f = sum([1, 'x^3'], [-3 * k * k, 'x'], [m]);
    return {
      q: [tex`Найди наименьшее значение $${f}$ на отрезке $[0,\ ${2 * k}]$.`, tex`Find the least value of $${f}$ on the segment $[0,\ ${2 * k}]$.`],
      answer: m - 2 * k ** 3, wrong: [[m, ['Это значение на левом краю. Внутри отрезка есть точка ниже.', 'That is the value at the left end. There is a lower point inside.']], [m + 2 * k ** 3, ['Это значение на правом краю.', 'That is the value at the right end.']]],
      verify: `f(x) = ${f} | f(${k})`,
      solution: [tex`$f'=3x^2-${3 * k * k}=0$ при $x=${k}$. Значения: $f(0)=${m}$, $f(${k})=${m - 2 * k ** 3}$, $f(${2 * k})=${m + 2 * k ** 3}$.`, tex`$f'=3x^2-${3 * k * k}=0$ at $x=${k}$. The values: $f(0)=${m}$, $f(${k})=${m - 2 * k ** 3}$, $f(${2 * k})=${m + 2 * k ** 3}$.`],
    };
  } },
  { lesson: 'extrema', make(r) {
    const p = r.int(-4, 2), q = p + r.int(1, 5), f = sum([2, 'x^3'], [-3 * (p + q), 'x^2'], [6 * p * q, 'x']);
    return {
      q: [tex`При каком $x$ у функции $${f}$ локальный максимум?`, tex`At which $x$ does $${f}$ have a local maximum?`],
      answer: p, wrong: [[q, ['Там минимум: производная меняет знак с минуса на плюс.', 'There is a minimum there: the derivative changes from minus to plus.']]],
      verify: `(${p + q} - sqrt((${p + q})^2 - 4*(${p * q})))/2`,
      solution: [tex`$f'=6(${sum([1, 'x'], [-p])})(${sum([1, 'x'], [-q])})$, при $x=${p}$ знак меняется с плюса на минус.`, tex`$f'=6(${sum([1, 'x'], [-p])})(${sum([1, 'x'], [-q])})$, at $x=${p}$ the sign changes from plus to minus.`],
    };
  } },
  { lesson: 'extrema', make(r) {
    const k = r.int(2, 12);
    return {
      q: [tex`Прямоугольный загон ставят вплотную к стене, забор нужен с трёх сторон. Забора $${4 * k}$ м. Найди наибольшую площадь.`, tex`A rectangular pen stands against a wall, so a fence is needed on three sides. There are $${4 * k}$ m of fence. Find the greatest area.`],
      answer: 2 * k * k, wrong: [[k * k, ['Так было бы с четырьмя сторонами. Стена заменяет одну из них.', 'That would be so with four sides. The wall replaces one of them.']]],
      verify: `f(x) = x(${4 * k} - 2x) | f(${k})`,
      solution: [tex`$S(x)=x(${4 * k}-2x)$, $\ S'=${4 * k}-4x=0$ при $x=${k}$, $\ S=${2 * k * k}$.`, tex`$S(x)=x(${4 * k}-2x)$, $\ S'=${4 * k}-4x=0$ at $x=${k}$, $\ S=${2 * k * k}$.`],
    };
  } },
  { lesson: 'convexity', make(r) {
    const m = r.other(-4, 4), b = r.other(-9, 9), f = sum([1, 'x^3'], [3 * m, 'x^2'], [b, 'x']);
    return {
      q: [tex`При каком $x$ у графика $y=${f}$ перегиб?`, tex`At which $x$ does the graph $y=${f}$ have an inflection point?`],
      answer: -m, wrong: [[m, ['Знак: $6x+6a=0$ при отрицательном $a$ даёт положительный $x$ и наоборот.', 'The sign: $6x+6a=0$ gives a positive $x$ for a negative $a$ and vice versa.']], [-3 * m, ['Вторая производная от $x^3$ равна $6x$, а не $2x$.', 'The second derivative of $x^3$ is $6x$, not $2x$.']]],
      verify: `f(x) = ${sum([3, 'x^2'], [6 * m, 'x'], [b])} | -f'(0)/6`,
      solution: [tex`$y''=${sum([6, 'x'], [6 * m])}=0$.`, tex`$y''=${sum([6, 'x'], [6 * m])}=0$.`],
    };
  } },
  { lesson: 'convexity', make(r) {
    const a = r.other(-5, 5), b = r.int(1, 9), c = r.other(-4, 4, a), left = b - c * (a - c), top = sum([1, 'x^2'], [a, 'x'], [b]), low = sum([1, 'x'], [c]);
    return {
      q: [tex`Найди наклонную асимптоту графика $y=\dfrac{${top}}{${low}}$. Введи правую часть уравнения $y=\dots$`, tex`Find the slant asymptote of the graph $y=\dfrac{${top}}{${low}}$. Enter the right side of $y=\dots$`],
      answer: sum([1, 'x'], [a - c]), variable: 'x', wrong: [[sum([1, 'x'], [a]), ['Раздели с остатком: знаменатель тоже сдвигает прямую.', 'Divide with a remainder: the denominator shifts the line too.']]],
      verify: `(${top})/(${low}) - (${left})/(${low})`,
      solution: [tex`Деление с остатком: $${sum([1, 'x'], [a - c])}+\dfrac{${left}}{${low}}$, дробь вдали исчезает.`, tex`Division with a remainder: $${sum([1, 'x'], [a - c])}+\dfrac{${left}}{${low}}$, the fraction vanishes far away.`],
    };
  } },
  { lesson: 'lhopital', make(r) {
    const a = r.int(2, 7), b = r.other(2, 7, a);
    return {
      q: [tex`Найди $${lim}_{x\to0}\frac{e^{${a}x}-1}{\sin ${b}x}$.`, tex`Find $${lim}_{x\to0}\frac{e^{${a}x}-1}{\sin ${b}x}$.`],
      answer: ratio(a, b), wrong: [[1, ['Наклоны числителя и знаменателя в нуле разные.', 'The slopes of the top and of the bottom at zero are different.']], [ratio(b, a), ['Дробь перевёрнута.', 'The fraction is upside down.']]],
      verify: `f(x) = (exp(${a}x) - 1)/sin(${b}x) | (f(1e-4) + f(-1e-4))/2`,
      solution: [tex`Отношение наклонов: $\dfrac{${a}e^{${a}x}}{${b}\cos ${b}x}\to${texRatio(a, b)}$.`, tex`The ratio of the slopes: $\dfrac{${a}e^{${a}x}}{${b}\cos ${b}x}\to${texRatio(a, b)}$.`],
    };
  } },
  { lesson: 'lhopital', make(r) {
    const a = r.int(2, 7);
    return {
      q: [tex`Найди $${lim}_{x\to0}\frac{1-\cos ${a}x}{x^2}$.`, tex`Find $${lim}_{x\to0}\frac{1-\cos ${a}x}{x^2}$.`],
      answer: ratio(a * a, 2), wrong: [[ratio(a, 2), [tex`Множитель $${a}$ выходит при каждом дифференцировании, то есть дважды.`, tex`The factor $${a}$ comes out at each differentiation, that is twice.`]], [a * a, ['Потерялась двойка из $(x^2)\'\'=2$.', 'The two from $(x^2)\'\'=2$ is lost.']]],
      verify: `2sin(${a}*1e-4/2)^2/1e-8`,
      solution: [tex`Дважды по Лопиталю: $\dfrac{${a}\sin ${a}x}{2x}\to\dfrac{${a * a}}2$.`, tex`L’Hôpital twice: $\dfrac{${a}\sin ${a}x}{2x}\to\dfrac{${a * a}}2$.`],
    };
  } },
  { lesson: 'lhopital', make(r) {
    const a = r.int(2, 4), b = r.other(-2, 3, 1);
    return {
      q: [tex`Найди $${lim}_{x\to0}(1+${a}x)^{${b}/x}$.`, tex`Find $${lim}_{x\to0}(1+${a}x)^{${b}/x}$.`],
      answer: `exp(${a * b})`, wrong: [[1, ['Это $1^\\infty$: основание идёт к единице, показатель к бесконечности. Возьми логарифм.', 'This is $1^\\infty$: the base goes to one, the exponent to infinity. Take the logarithm.']], [`exp(${b})`, [tex`В скобке $${a}x$, а не $x$.`, tex`The bracket has $${a}x$, not $x$.`]]],
      verify: `exp((${b})(ln(1 + ${a}*1e-5) - ln(1 - ${a}*1e-5))/2e-5)`,
      solution: [tex`Логарифм равен $${b}\cdot\dfrac{\ln(1+${a}x)}x\to${a * b}$, поэтому предел $${power(a * b)}$.`, tex`The logarithm is $${b}\cdot\dfrac{\ln(1+${a}x)}x\to${a * b}$, so the limit is $${power(a * b)}$.`],
    };
  } },
  { lesson: 'lhopital', make(r) {
    const b = r.int(-3, 2) || 3, a = b + r.int(1, 4) || b + 5;
    return {
      q: [tex`Найди $${lim}_{x\to\infty}\left(\frac{${sum([1, 'x'], [a])}}{${sum([1, 'x'], [b])}}\right)^x$.`, tex`Find $${lim}_{x\to\infty}\left(\frac{${sum([1, 'x'], [a])}}{${sum([1, 'x'], [b])}}\right)^x$.`],
      answer: `exp(${a - b})`, wrong: [[1, ['Дробь идёт к единице, но показатель растёт без предела.', 'The fraction goes to one, but the exponent grows without bound.']], [`exp(${a})`, ['Сдвиг в знаменателе тоже влияет.', 'The shift in the denominator matters too.']]],
      verify: `(1 + ${a}*1e-8)^1e8/(1 + (${b})*1e-8)^1e8`,
      solution: [tex`Дробь равна $1+\dfrac{${a - b}}{${sum([1, 'x'], [b])}}$, поэтому логарифм стремится к $${a - b}$: предел $${power(a - b)}$.`, tex`The fraction is $1+\dfrac{${a - b}}{${sum([1, 'x'], [b])}}$, so the logarithm tends to $${a - b}$: the limit is $${power(a - b)}$.`],
    };
  } },

  // ---------- the integral ----------
  { lesson: 'riemann', make(r) {
    const k = r.int(3, 7), right = (k * (k + 1) * (2 * k + 1)) / 6;
    return {
      q: [tex`Площадь под $y=x^2$ на $[0,\ ${k}]$ заменили $${k}$ столбиками ширины $1$, высоту берут по правому краю. Найди сумму их площадей.`, tex`The area under $y=x^2$ on $[0,\ ${k}]$ is replaced by $${k}$ columns of width $1$, the height is taken at the right end. Find the sum of their areas.`],
      answer: right, wrong: [[right - k * k, ['Это сумма по левым краям.', 'That is the sum by the left ends.']], [ratio(k ** 3, 3), ['Это точная площадь, а не сумма столбиков.', 'That is the exact area, not the sum of the columns.']]],
      verify: `sum(n^2, 1, ${k})`,
      solution: [tex`$1^2+2^2+\dots+${k}^2=${right}$.`, tex`$1^2+2^2+\dots+${k}^2=${right}$.`],
    };
  } },
  { lesson: 'signed-area', make(r) {
    const a = r.int(1, 5), b = a + r.int(1, 5);
    return {
      q: [tex`Найди $\displaystyle\int_0^{${b}}(x-${a})\,dx$.`, tex`Find $\displaystyle\int_0^{${b}}(x-${a})\,dx$.`],
      answer: ratio(b * b - 2 * a * b, 2), wrong: [[ratio(a * a + (b - a) ** 2, 2), ['Сложены обе площади без знака, а под осью интеграл отрицательный.', 'Both areas are added without a sign, but below the axis the integral is negative.']]],
      verify: `integral(x - ${a}, 0, ${b})`,
      solution: [tex`Справа от $x=${a}$ треугольник $${texRatio((b - a) ** 2, 2)}$, слева $${texRatio(a * a, 2)}$ со знаком минус.`, tex`To the right of $x=${a}$ there is a triangle $${texRatio((b - a) ** 2, 2)}$, to the left $${texRatio(a * a, 2)}$ with a minus.`],
    };
  } },
  { lesson: 'signed-area', make(r) {
    const a = r.int(1, 3), k = r.pick([3, 6]), b = r.other(-6, 6), f = sum([a, 'x^2'], [b]);
    return {
      q: [tex`Найди среднее значение функции $${f}$ на отрезке $[0,\ ${k}]$.`, tex`Find the mean value of $${f}$ on the segment $[0,\ ${k}]$.`],
      answer: (a * k * k) / 3 + b, wrong: [[(a * k ** 3) / 3 + b * k, ['Это интеграл, его осталось разделить на длину отрезка.', 'That is the integral, it remains to divide it by the length of the segment.']], [ratio(a * k * k + 2 * b, 2), ['Это среднее значений на концах.', 'That is the mean of the values at the ends.']]],
      verify: `integral(${f}, 0, ${k})/${k}`,
      solution: [tex`Интеграл равен $${(a * k ** 3) / 3 + b * k}$, делим на $${k}$.`, tex`The integral is $${(a * k ** 3) / 3 + b * k}$, divide by $${k}$.`],
    };
  } },
  { lesson: 'signed-area', make(r) {
    const a = r.int(1, 6), v = `t-${a}`;
    return {
      q: [tex`Скорость точки $v(t)=${v}$. Какой путь она пройдёт за время от $0$ до $${2 * a}$?`, tex`The velocity of a point is $v(t)=${v}$. What distance does it cover from $t=0$ to $t=${2 * a}$?`],
      answer: a * a, wrong: [[0, ['Это перемещение: точка вернулась. Путь считает движение назад с плюсом.', 'That is the displacement: the point has come back. A distance counts the way back with a plus.']]],
      verify: `integral(${a} - x, 0, ${a}) + integral(x - ${a}, ${a}, ${2 * a})`,
      solution: [tex`Два треугольника с площадью $${texRatio(a * a, 2)}$: до $t=${a}$ точка едет назад, потом вперёд.`, tex`Two triangles of area $${texRatio(a * a, 2)}$: before $t=${a}$ the point goes back, then forward.`],
    };
  } },
  { lesson: 'fundamental', make(r) {
    const a = r.int(1, 3), b = r.other(-4, 4), p = r.int(-1, 1), q = p + r.int(1, 3), f = sum([3 * a, 'x^2'], [2 * b, 'x']), F = (x) => a * x ** 3 + b * x * x;
    return {
      q: [tex`Найди $\displaystyle\int_{${p}}^{${q}}(${f})\,dx$.`, tex`Find $\displaystyle\int_{${p}}^{${q}}(${f})\,dx$.`],
      answer: F(q) - F(p), wrong: [[F(q) + F(p), ['Значение на нижнем пределе вычитают.', 'The value at the lower limit is subtracted.']], [3 * a * q * q + 2 * b * q - 3 * a * p * p - 2 * b * p, ['Края подставлены в саму функцию, а нужна первообразная.', 'The ends are put into the function itself, and an antiderivative is needed.']]].slice(p === 0 ? 1 : 0),
      verify: `integral(${f}, ${p}, ${q})`,
      solution: [tex`$F(x)=${sum([a, 'x^3'], [b, 'x^2'])}$, $\ F(${q})-F(${p})=${F(q)}-(${F(p)})$.`, tex`$F(x)=${sum([a, 'x^3'], [b, 'x^2'])}$, $\ F(${q})-F(${p})=${F(q)}-(${F(p)})$.`],
    };
  } },
  { lesson: 'fundamental', make(r) {
    const a = r.int(1, 6), k = r.int(2, 5);
    return {
      q: [tex`$S(x)=\displaystyle\int_1^x(${sum([1, 't^2'], [a, 't'])})\,dt$. Чему равна $S'(${k})$?`, tex`$S(x)=\displaystyle\int_1^x(${sum([1, 't^2'], [a, 't'])})\,dt$. What is $S'(${k})$?`],
      answer: k * k + a * k, wrong: [[2 * k + a, ['Это уже производная подынтегральной функции, лишний шаг.', 'That is already the derivative of the integrand, one step too many.']], [ratio(2 * (k ** 3 - 1) + 3 * a * (k * k - 1), 6), ['Это сама площадь, а спрашивают, как быстро она растёт.', 'That is the area itself, and the question is how fast it grows.']]],
      verify: `f(x) = ${sum([1, 'x^2'], [a, 'x'])} | S(x) = integral(f, 1, x) | S'(${k})`,
      solution: [tex`Площадь растёт со скоростью, равной высоте графика у правого края: $${k * k}+${a * k}$.`, tex`The area grows at the rate equal to the height of the graph at the right end: $${k * k}+${a * k}$.`],
    };
  } },
  { lesson: 'fundamental', make(r) {
    const a = r.int(2, 9);
    return {
      q: [tex`$G(x)=\displaystyle\int_0^{x^2}\frac{dt}{t+${a}}$. Введи $G'(x)$.`, tex`$G(x)=\displaystyle\int_0^{x^2}\frac{dt}{t+${a}}$. Enter $G'(x)$.`],
      answer: `2x/(x^2 + ${a})`, variable: 'x', wrong: [[`1/(x^2 + ${a})`, ['Край сам движется со скоростью $2x$, на неё надо умножить.', 'The end itself moves at the rate $2x$, multiply by it.']], [`1/(x + ${a})`, ['Высота берётся у правого края, при $t=x^2$.', 'The height is taken at the right end, at $t=x^2$.']]],
      verify: `f(x) = ln(x^2 + ${a}) - ln(${a}) | f'(x)`,
      solution: [tex`Высота у края $\dfrac1{x^2+${a}}$, скорость края $2x$.`, tex`The height at the end is $\dfrac1{x^2+${a}}$, the end moves at the rate $2x$.`],
    };
  } },
  { lesson: 'antiderivative', make(r) {
    const m = r.int(1, 3), b = r.other(-5, 5), c = r.other(-6, 6, m + b), f = sum([3 * m, 'x^2'], [b]), C = c - m - b;
    return {
      q: [tex`$F'(x)=${f}$ и $F(1)=${c}$. Введи $F(x)$.`, tex`$F'(x)=${f}$ and $F(1)=${c}$. Enter $F(x)$.`],
      answer: sum([m, 'x^3'], [b, 'x'], [C]), variable: 'x', wrong: [[sum([m, 'x^3'], [b, 'x']), ['Постоянную надо подобрать по начальному условию.', 'The constant has to be found from the initial condition.']], [sum([m, 'x^3'], [b, 'x'], [c]), [tex`Проверь: при $x=1$ выходит не $${c}$.`, tex`Check: at $x=1$ this does not give $${c}$.`]]],
      verify: `${c} + integral(${f}, 1, x)`,
      solution: [tex`$F=${sum([m, 'x^3'], [b, 'x'])}+C$, и $${m + b}+C=${c}$.`, tex`$F=${sum([m, 'x^3'], [b, 'x'])}+C$, and $${m + b}+C=${c}$.`],
    };
  } },
  { lesson: 'antiderivative', make(r) {
    const a = r.int(2, 8), c = r.int(1, 5);
    return {
      q: [tex`Найди $\displaystyle\int_0^{\pi/${a}}${c === 1 ? '' : c}\sin ${a}x\,dx$.`, tex`Find $\displaystyle\int_0^{\pi/${a}}${c === 1 ? '' : c}\sin ${a}x\,dx$.`],
      answer: ratio(2 * c, a), wrong: [[0, ['Косинус на концах равен $1$ и $-1$, они не сокращаются.', 'The cosine at the ends is $1$ and $-1$, they do not cancel.']], [2 * a * c, [tex`При интегрировании на $${a}$ делят, а умножают при дифференцировании.`, tex`Integration divides by $${a}$, it is differentiation that multiplies.`]]],
      verify: `integral(${c} sin(${a}x), 0, pi/${a})`,
      solution: [tex`Первообразная $-${texRatio(c, a)}\cos ${a}x$, на концах $\cos\pi=-1$ и $\cos0=1$.`, tex`The antiderivative is $-${texRatio(c, a)}\cos ${a}x$, at the ends $\cos\pi=-1$ and $\cos0=1$.`],
    };
  } },

  // ---------- techniques and applications ----------
  { lesson: 'substitution', make(r) {
    const a = r.int(1, 3), n = r.int(2, 3), value = (a + 1) ** (n + 1) - a ** (n + 1);
    return {
      q: [tex`Найди $\displaystyle\int_0^1x(x^2+${a})^${n}\,dx$.`, tex`Find $\displaystyle\int_0^1x(x^2+${a})^${n}\,dx$.`],
      answer: ratio(value, 2 * (n + 1)), wrong: [[ratio(value, n + 1), ['$du=2x\\,dx$, поэтому перед интегралом $\\frac12$.', '$du=2x\\,dx$, so there is $\\frac12$ before the integral.']], [ratio(1, 2 * (n + 1)), ['Пределы тоже меняются.', 'The limits change too.']]],
      verify: `integral(x (x^2 + ${a})^${n}, 0, 1)`,
      solution: [tex`$u=x^2+${a}$: $\ \dfrac12\displaystyle\int_{${a}}^{${a + 1}}u^${n}\,du=\dfrac{${value}}{${2 * (n + 1)}}$.`, tex`$u=x^2+${a}$: $\ \dfrac12\displaystyle\int_{${a}}^{${a + 1}}u^${n}\,du=\dfrac{${value}}{${2 * (n + 1)}}$.`],
    };
  } },
  { lesson: 'substitution', make(r) {
    const k = r.int(1, 4), a = r.int(1, 5);
    return {
      q: [tex`Найди $\displaystyle\int_0^{${k}}\frac{x\,dx}{x^2+${a}}$.`, tex`Find $\displaystyle\int_0^{${k}}\frac{x\,dx}{x^2+${a}}$.`],
      answer: `ln(${ratio(k * k + a, a)})/2`, wrong: [[`ln(${ratio(k * k + a, a)})`, ['$du=2x\\,dx$, поэтому перед интегралом $\\frac12$.', '$du=2x\\,dx$, so there is $\\frac12$ before the integral.']]],
      verify: `integral(x/(x^2 + ${a}), 0, ${k})`,
      solution: [tex`$u=x^2+${a}$: $\ \dfrac12\ln u$ от $${a}$ до $${k * k + a}$.`, tex`$u=x^2+${a}$: $\ \dfrac12\ln u$ from $${a}$ to $${k * k + a}$.`],
    };
  } },
  { lesson: 'substitution', make(r) {
    const a = r.int(2, 5), b = r.int(1, 4), k = r.int(1, 2);
    return {
      q: [tex`Найди $\displaystyle\int_0^{${k}}\frac{dx}{(${a}x+${b})^2}$.`, tex`Find $\displaystyle\int_0^{${k}}\frac{dx}{(${a}x+${b})^2}$.`],
      answer: ratio(k, b * (a * k + b)), wrong: [[ratio(a * k, b * (a * k + b)), [tex`$du=${a}\,dx$, на $${a}$ надо разделить.`, tex`$du=${a}\,dx$, one has to divide by $${a}$.`]]],
      verify: `integral(1/(${a}x + ${b})^2, 0, ${k})`,
      solution: [tex`$u=${a}x+${b}$: $\ \dfrac1{${a}}\left(\dfrac1{${b}}-\dfrac1{${a * k + b}}\right)$.`, tex`$u=${a}x+${b}$: $\ \dfrac1{${a}}\left(\dfrac1{${b}}-\dfrac1{${a * k + b}}\right)$.`],
    };
  } },
  { lesson: 'by-parts', make(r) {
    const a = r.other(-3, 3, 1), e = a === 1 ? 'e^x' : `e^{${sum([a, 'x'])}}`;
    return {
      q: [tex`Найди $\displaystyle\int_0^1x\,${e}\,dx$.`, tex`Find $\displaystyle\int_0^1x\,${e}\,dx$.`],
      answer: `(${a - 1} exp(${a}) + 1)/${a * a}`, wrong: [[`exp(${a})/(${a})`, ['Это только внеинтегральный член.', 'That is only the boundary term.']], [`(${a + 1} exp(${a}) - 1)/${a * a}`, ['Второй интеграл вычитается.', 'The second integral is subtracted.']]],
      verify: `integral(x exp(${a}x), 0, 1)`,
      solution: [tex`$u=x$, $dv=${e}dx$: $\ \left.\dfrac{x\,${e}}{${a}}\right|_0^1-\dfrac1{${a}}\displaystyle\int_0^1${e}dx$.`, tex`$u=x$, $dv=${e}dx$: $\ \left.\dfrac{x\,${e}}{${a}}\right|_0^1-\dfrac1{${a}}\displaystyle\int_0^1${e}dx$.`],
    };
  } },
  { lesson: 'by-parts', make(r) {
    const k = r.int(2, 9);
    return {
      q: [tex`Найди $\displaystyle\int_1^{${k}}\ln x\,dx$.`, tex`Find $\displaystyle\int_1^{${k}}\ln x\,dx$.`],
      answer: `${k} ln(${k}) - ${k - 1}`, wrong: [[`${k} ln(${k})`, ['Это только внеинтегральный член, ещё вычитается $\\int1\\,dx$.', 'That is only the boundary term, $\\int1\\,dx$ is still subtracted.']], [ratio(k - 1, k), ['Это производная логарифма, а не первообразная.', 'That is the derivative of the logarithm, not an antiderivative.']]],
      verify: `integral(ln(x), 1, ${k})`,
      solution: [tex`$u=\ln x$, $dv=dx$: $\ ${k}\ln ${k}-\displaystyle\int_1^{${k}}dx$.`, tex`$u=\ln x$, $dv=dx$: $\ ${k}\ln ${k}-\displaystyle\int_1^{${k}}dx$.`],
    };
  } },
  { lesson: 'slicing', make(r) {
    const a = r.int(1, 5), b = r.int(1, 4), inside = sum([a, 'x']);
    return {
      q: [tex`Кусок графика $y=\sqrt{${inside}}$ от $x=0$ до $x=${b}$ вращают вокруг оси $x$. Найди объём.`, tex`The piece of the graph $y=\sqrt{${inside}}$ from $x=0$ to $x=${b}$ is rotated around the $x$ axis. Find the volume.`],
      answer: `${ratio(a * b * b, 2)} pi`, wrong: [[ratio(a * b * b, 2), ['Площадь диска $\\pi r^2$, а не $r^2$.', 'The area of a disk is $\\pi r^2$, not $r^2$.']]],
      verify: `integral(pi sqrt(${a}x)^2, 0, ${b})`,
      solution: [tex`Площадь диска $\pi\cdot ${inside}$, интеграл $\dfrac{${a * b * b}\pi}2$.`, tex`The area of a disk is $\pi\cdot ${inside}$, the integral is $\dfrac{${a * b * b}\pi}2$.`],
    };
  } },
  { lesson: 'slicing', make(r) {
    const a = r.int(2, 7);
    return {
      q: [tex`Найди площадь между $y=${a}x$ и $y=x^2$.`, tex`Find the area between $y=${a}x$ and $y=x^2$.`],
      answer: ratio(a ** 3, 6), wrong: [[ratio(a ** 3, 2), ['Это площадь под прямой, площадь под параболой надо вычесть.', 'That is the area under the line, the area under the parabola has to be subtracted.']], [ratio(5 * a ** 3, 6), ['Площади складывать не надо, нужна разность.', 'The areas must not be added, their difference is needed.']]],
      verify: `integral(${a}x - x^2, 0, ${a})`,
      solution: [tex`Графики встречаются при $x=0$ и $x=${a}$: $\ \dfrac{${a ** 3}}2-\dfrac{${a ** 3}}3$.`, tex`The graphs meet at $x=0$ and $x=${a}$: $\ \dfrac{${a ** 3}}2-\dfrac{${a ** 3}}3$.`],
    };
  } },
  { lesson: 'improper', make(r) {
    const p = r.int(2, 5), a = r.int(1, 3), c = r.int(1, 6);
    return {
      q: [tex`Найди $\displaystyle\int_{${a}}^\infty\frac{${c}}{x^{${p}}}\,dx$.`, tex`Find $\displaystyle\int_{${a}}^\infty\frac{${c}}{x^{${p}}}\,dx$.`],
      answer: ratio(c, (p - 1) * a ** (p - 1)), wrong: [[ratio(-c, (p - 1) * a ** (p - 1)), ['Функция положительна, и площадь не может быть отрицательной.', 'The function is positive, and the area cannot be negative.']]],
      verify: `integral(${c} x^${p - 2}, 0, 1/${a})`,
      solution: [tex`Первообразная $-\dfrac{${c}}{${p === 2 ? '' : p - 1}x${p === 2 ? '' : `^{${p - 1}}`}}$ на бесконечности равна нулю, остаётся $${texRatio(c, (p - 1) * a ** (p - 1))}$.`, tex`The antiderivative $-\dfrac{${c}}{${p === 2 ? '' : p - 1}x${p === 2 ? '' : `^{${p - 1}}`}}$ is zero at infinity, what remains is $${texRatio(c, (p - 1) * a ** (p - 1))}$.`],
    };
  } },
  { lesson: 'improper', make(r) {
    const a = r.int(2, 6), c = r.int(1, 5), e = `e^{-${a}x}`;
    return {
      q: [tex`Найди $\displaystyle\int_0^\infty ${c === 1 ? '' : c}x\,${e}\,dx$.`, tex`Find $\displaystyle\int_0^\infty ${c === 1 ? '' : c}x\,${e}\,dx$.`],
      answer: ratio(c, a * a), wrong: [[ratio(c, a), [tex`Это интеграл от $${e}$ без множителя $x$.`, tex`That is the integral of $${e}$ without the factor $x$.`]]],
      verify: `integral(${c} x exp(-${a}x), 0, 40)`,
      solution: [tex`По частям: внеинтегральный член исчезает, остаётся $\dfrac{${c}}{${a}}\displaystyle\int_0^\infty ${e}dx$.`, tex`By parts: the boundary term vanishes, what remains is $\dfrac{${c}}{${a}}\displaystyle\int_0^\infty ${e}dx$.`],
    };
  } },

  // ---------- Taylor series and further ----------
  { lesson: 'series', make(r) {
    const a = r.int(2, 9), m = r.int(3, 6);
    return {
      q: [tex`Найди сумму $\displaystyle\sum_{n=0}^\infty\frac{${a}}{${m}^n}$.`, tex`Find the sum $\displaystyle\sum_{n=0}^\infty\frac{${a}}{${m}^n}$.`],
      answer: ratio(a * m, m - 1), wrong: [[ratio(a, m - 1), ['Сумма начинается с $n=0$, первый член пропущен.', 'The sum starts from $n=0$, the first term is missing.']]],
      verify: `sum(${a}/${m}^n, 0, 60)`,
      solution: [tex`$\dfrac{${a}}{1-\frac1{${m}}}=${texRatio(a * m, m - 1)}$.`, tex`$\dfrac{${a}}{1-\frac1{${m}}}=${texRatio(a * m, m - 1)}$.`],
    };
  } },
  { lesson: 'series', make(r) {
    const N = r.int(2, 9), c = r.int(1, 6);
    return {
      q: [tex`Найди сумму $\displaystyle\sum_{n=${N}}^\infty\frac{${c}}{n(n+1)}$.`, tex`Find the sum $\displaystyle\sum_{n=${N}}^\infty\frac{${c}}{n(n+1)}$.`],
      answer: ratio(c, N), wrong: [[c, ['Так было бы, если начинать с $n=1$.', 'That would be so if the sum started from $n=1$.']], [ratio(c, N + 1), ['Первое слагаемое, которое не сокращается, другое.', 'The first term that does not cancel is another one.']]],
      verify: `sum(${c}/(n (n + 1)), ${N}, 9999) + ${c}/10000`,
      solution: [tex`$\dfrac1{n(n+1)}=\dfrac1n-\dfrac1{n+1}$, соседние слагаемые сокращаются, остаётся $${texRatio(c, N)}$.`, tex`$\dfrac1{n(n+1)}=\dfrac1n-\dfrac1{n+1}$, the neighbors cancel, what remains is $${texRatio(c, N)}$.`],
    };
  } },
  { lesson: 'series', make(r) {
    const d = r.int(2, 8), k = r.int(1, 9);
    return {
      q: [tex`Запиши дробью число $${k}.${d}${d}${d}\dots$`, tex`Write the number $${k}.${d}${d}${d}\dots$ as a fraction.`],
      answer: ratio(9 * k + d, 9), wrong: [[ratio(10 * k + d, 10), [tex`Это $${k}.${d}$, а хвост не кончается.`, tex`That is $${k}.${d}$, but the tail does not end.`]]],
      verify: `${k} + sum(${d}/10^n, 1, 30)`,
      solution: [tex`Хвост — геометрический ряд: $\dfrac{${d}}{10}+\dfrac{${d}}{100}+\dots=\dfrac{${d}}9$.`, tex`The tail is a geometric series: $\dfrac{${d}}{10}+\dfrac{${d}}{100}+\dots=\dfrac{${d}}9$.`],
    };
  } },
  { lesson: 'convergence', make(r) {
    const c = r.int(2, 9), [term, kind] = r.pick([[tex`\frac{(-1)^n}{\sqrt{n+${c}}}`, 1], [tex`\frac{(-1)^n}{${c}n^2}`, 0], [tex`\frac{(-1)^n\,n}{n+${c}}`, 2], [tex`\frac{(-1)^n}{${c}n}`, 1], [tex`\frac{(-1)^n}{${c}^n}`, 0]]);
    const why = [
      [['Модули сами дают сходящийся ряд.', 'The absolute values themselves make a convergent series.'], ['Модули сами дают сходящийся ряд, значит, сходимость абсолютная.', 'The absolute values themselves converge, so the convergence is absolute.'], ['Модули сами дают сходящийся ряд.', 'The absolute values themselves make a convergent series.']],
      [['Ряд из модулей расходится: члены убывают слишком медленно.', 'The series of absolute values diverges: the terms decrease too slowly.'], ['Члены по модулю убывают к нулю, и знаки чередуются. А ряд из модулей расходится.', 'The absolute values decrease to zero and the signs alternate. And the series of absolute values diverges.'], ['Знаки чередуются, а члены по модулю убывают к нулю: признак Лейбница.', 'The signs alternate and the absolute values decrease to zero: the Leibniz test.']],
      [['Члены не стремятся к нулю.', 'The terms do not tend to zero.'], ['Члены не стремятся к нулю.', 'The terms do not tend to zero.'], ['Члены по модулю идут к $1$, а не к нулю.', 'The absolute values go to $1$, not to zero.']],
    ][kind], names = [['Сходится абсолютно', 'It converges absolutely'], ['Сходится условно', 'It converges conditionally'], ['Расходится', 'It diverges']];
    return { q: [tex`Что можно сказать о ряде $\displaystyle\sum_{n=1}^\infty${term}$?`, tex`What can be said about the series $\displaystyle\sum_{n=1}^\infty${term}$?`], options: names.map((name, k) => [name, why[k]]), right: kind };
  } },
  { lesson: 'taylor-polynomial', make(r) {
    const a = r.other(-5, 5, 1);
    return {
      q: [tex`Введи многочлен Тейлора второй степени для $e^{${sum([a, 'x'])}}$ в нуле.`, tex`Enter the Taylor polynomial of the second degree for $e^{${sum([a, 'x'])}}$ at zero.`],
      answer: `1 + (${a})x + ${ratio(a * a, 2)} x^2`, variable: 'x', wrong: [[`1 + (${a})x + ${a * a}x^2`, ['Вторая производная делится на $2!$.', 'The second derivative is divided by $2!$.']], [`1 + (${a})x + x^2/2`, [tex`Множитель $${a}$ выходит при каждом дифференцировании.`, tex`The factor $${a}$ comes out at each differentiation.`]]].slice(0, a === -1 ? 1 : 2),
      verify: `(1 + ((${a})x + 1)^2)/2`,
      solution: [tex`$f(0)=1$, $f'(0)=${a}$, $f''(0)=${a * a}$.`, tex`$f(0)=1$, $f'(0)=${a}$, $f''(0)=${a * a}$.`],
    };
  } },
  { lesson: 'taylor-polynomial', make(r) {
    const a = r.pick([2, 4, 6, 8]);
    return {
      q: [tex`Введи многочлен Тейлора второй степени для $\sqrt{1+${a}x}$ в нуле.`, tex`Enter the Taylor polynomial of the second degree for $\sqrt{1+${a}x}$ at zero.`],
      answer: `1 + ${a / 2}x - ${ratio(a * a, 8)} x^2`, variable: 'x', wrong: [[`1 + ${a / 2}x + ${ratio(a * a, 8)} x^2`, ['Корень изогнут куполом, вторая производная отрицательна.', 'The root is curved down, its second derivative is negative.']], [`1 + ${a / 2}x - ${ratio(a * a, 4)} x^2`, ['Вторая производная делится на $2!$.', 'The second derivative is divided by $2!$.']]],
      verify: `(3 - (${a / 2}x - 1)^2)/2`,
      solution: [tex`$f'(0)=\dfrac{${a}}2$, $f''(0)=-\dfrac{${a * a}}4$.`, tex`$f'(0)=\dfrac{${a}}2$, $f''(0)=-\dfrac{${a * a}}4$.`],
    };
  } },
  { lesson: 'taylor-series', make(r) {
    const a = r.int(2, 5);
    return {
      q: [tex`Найди коэффициент при $x^4$ в ряде Тейлора функции $\cos ${a}x$ в нуле.`, tex`Find the coefficient of $x^4$ in the Taylor series of $\cos ${a}x$ at zero.`],
      answer: ratio(a ** 4, 24), wrong: [[ratio(-(a ** 4), 24), ['Знаки чередуются: у $x^2$ минус, у $x^4$ плюс.', 'The signs alternate: minus at $x^2$, plus at $x^4$.']], [ratio(a ** 4, 4), ['В знаменателе факториал: $4!=24$.', 'The denominator is a factorial: $4!=24$.']]],
      verify: `${a}^4/factorial(4)`,
      solution: [tex`$\cos u=1-\dfrac{u^2}{2!}+\dfrac{u^4}{4!}-\dots$, где $u=${a}x$.`, tex`$\cos u=1-\dfrac{u^2}{2!}+\dfrac{u^4}{4!}-\dots$, where $u=${a}x$.`],
    };
  } },
  { lesson: 'taylor-series', make(r) {
    const a = r.int(2, 9), k = r.int(1, 3);
    return {
      q: [tex`Найди радиус сходимости ряда $\displaystyle\sum_{n=1}^\infty\frac{n^{${k}}x^n}{${a}^n}$.`, tex`Find the radius of convergence of $\displaystyle\sum_{n=1}^\infty\frac{n^{${k}}x^n}{${a}^n}$.`],
      answer: a, wrong: [[ratio(1, a), ['Дробь перевёрнута: чем больше знаменатель, тем шире интервал.', 'It is upside down: the larger the denominator, the wider the interval.']], [1, ['Множитель перед $x^n$ тоже меняется в геометрической прогрессии.', 'The factor before $x^n$ also changes in a geometric progression.']]],
      verify: `${a}(1e9/(1e9 + 1))^${k}`,
      solution: [tex`Отношение соседних членов стремится к $\dfrac{|x|}{${a}}$, оно меньше $1$ при $|x|<${a}$.`, tex`The ratio of neighboring terms tends to $\dfrac{|x|}{${a}}$, it is less than $1$ for $|x|<${a}$.`],
    };
  } },
  { lesson: 'ode', make(r) {
    const k = r.other(-3, 3), c = r.other(2, 8);
    return {
      q: [tex`Реши уравнение $y'=${sum([k, 'y'])}$ с условием $y(0)=${c}$. Введи $y(x)$.`, tex`Solve the equation $y'=${sum([k, 'y'])}$ with $y(0)=${c}$. Enter $y(x)$.`],
      answer: `${c} exp(${k}x)`, variable: 'x', wrong: [[`exp(${k}x) + ${c - 1}`, ['Условие выполнено, а уравнение нет: подставь и проверь.', 'The condition holds, but the equation does not: substitute and check.']], [`exp(${k}x)`, ['Уравнение выполнено, а начальное условие нет.', 'The equation holds, but the initial condition does not.']]],
      verify: `${c} exp(${k})^x`,
      solution: [tex`Решения: $Ce^{${sum([k, 'x'])}}$, из условия $C=${c}$.`, tex`The solutions are $Ce^{${sum([k, 'x'])}}$, the condition gives $C=${c}$.`],
    };
  } },
  { lesson: 'ode', make(r) {
    const a = r.other(-3, 4, -2), b = r.int(2, 6), eq = sum([a, 'y']);
    return {
      q: [tex`$y'=${eq}$, $y(0)=${b}$. Сделай два шага метода Эйлера длины $0.5$. Чему равно приближение для $y(1)$?`, tex`$y'=${eq}$, $y(0)=${b}$. Make two steps of the Euler method of length $0.5$. What is the approximation of $y(1)$?`],
      answer: ratio(b * (2 + a) ** 2, 4), wrong: [[b * (1 + a), ['Это один шаг длины $1$.', 'That is one step of length $1$.']], [`${b} exp(${a})`, ['Это точное решение, а метод Эйлера ошибается.', 'That is the exact solution, and the Euler method makes an error.']]],
      verify: `y1 = ${b} + 0.5 (${a}) ${b} | y1 + 0.5 (${a}) y1`,
      solution: [tex`Каждый шаг умножает на $1+0.5\cdot(${a})$.`, tex`Each step multiplies by $1+0.5\cdot(${a})$.`],
    };
  } },
];
