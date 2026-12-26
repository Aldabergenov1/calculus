// Everything the shell in site/ needs to know about this course. The map is in map.js and map.css.
export const COURSE = {
  folder: 'calculus', // name of the repository, the last part of the address
  id: 'calculus',     // prefix of the keys in the browser storage: courses on one domain share it
  mode: 'functions', // the mode of the calculator in which the scenes of the lessons live, see calculator/subjects/
  icon: `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'><path d='M4 28 V22 Q14 20 20 11 V28 Z' fill='%230369a1'/><path d='M9 27 L31 -5' stroke='%23c2410c' stroke-width='4'/></svg>`,
  ru: {
    brand: 'Предел', site: 'Наклон и площадь: основы анализа',
    heading: 'Наклон и площадь: основы анализа',
    about: 'производная, интеграл, ряды', // next to the name of the course in the preview of a link
    intro: 'Производная измеряет наклон графика, интеграл копит площадь под ним, и оказывается, что одно действие обращает другое. Рядом с текстом открыт калькулятор: точки на графиках можно тащить, а кривую рассматривать под лупой. Хватит школьной алгебры.',
    mapLabel: 'Уроки на кривой, которую огибают касательные', slopeHere: (v) => `Наклон в этой точке ${v}`, searchFor: 'например, производная',
    placeholder: 'например 1/2 или √3', placeholderF: (v) => `формула от ${v}`, // hints in the fields for answers
    book: (s) => `Подробнее у Пискунова: ${s}`, // under lessons with a "book:" line
  },
  en: {
    brand: 'Limit', site: 'Slope and area: the basics of calculus',
    heading: 'Slope and area: the basics of calculus',
    about: 'derivatives, integrals, series',
    intro: 'The derivative measures the slope of a graph, the integral accumulates the area under it, and one operation turns out to undo the other. A calculator is open next to the text: points on the graphs can be dragged, and a curve can be put under a magnifying glass. School algebra is enough.',
    mapLabel: 'Lessons on a curve wrapped by its tangents', slopeHere: (v) => `The slope at this point is ${v}`, searchFor: 'for example, derivative',
    placeholder: 'for example 1/2 or √3', placeholderF: (v) => `a formula in ${v}`, // hints in the fields for answers
    book: (s) => `More in Piskunov’s textbook: ${s}`, // under lessons with a "book:" line
  },
};
