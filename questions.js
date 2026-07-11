// Curriculum definitions and procedural question generators for Math Quizzer 1
// Supporting Math (10 topics) and English Language Arts (3 categories, 22 sub-lessons).

const CURRICULUM = {
  "Integers": [
    "Integers",
    "Absolute value",
    "Additive inverses",
    "Adding and subtracting integers",
    "Multiplying and dividing integers"
  ],
  "Decimals": [
    "Adding decimals",
    "Subtracting decimals",
    "Multiplying decimals by powers of 10",
    "Multiplying decimals by whole numbers",
    "Multiplying decimals",
    "Dividing decimals by powers of 10",
    "Dividing decimals by whole numbers",
    "Dividing decimals"
  ],
  "Rational numbers": [
    "Rational numbers",
    "Comparing rational numbers",
    "Adding and subtracting rational numbers",
    "Multiplying and dividing rational numbers"
  ],
  "Exponents and powers of 10": [
    "Exponents",
    "Powers of 10"
  ],
  "Properties and mixed operations": [
    "The distributive property",
    "Order of operations",
    "PEMDAS"
  ],
  "Percents, ratios, and rates": [
    "Percents",
    "Ratios",
    "Unit rates",
    "Unit rates with fractions",
    "Simple interest",
    "Percent change"
  ],
  "Proportions and proportional relationships": [
    "Proportions",
    "Proportional relationships",
    "Constant of proportionality"
  ],
  "Algebra": [
    "Expressions and equations",
    "Writing algebraic expressions",
    "Evaluating expressions",
    "Equivalent expressions",
    "Simplifying expressions",
    "Expanding expressions",
    "Factoring expressions",
    "Solving equations",
    "Multi-step equations",
    "Independent and dependent variables",
    "Inequalities on a number line",
    "Solving inequalities"
  ],
  "Geometry": [
    "Area of triangles",
    "Area of parallelograms",
    "Area of rhombuses",
    "Area of trapezoids",
    "Parts of a circle",
    "Area of circles",
    "Circumference of circles",
    "Complementary angles",
    "Supplementary angles",
    "Adjacent angles",
    "Vertical angles",
    "Nets",
    "What is surface area?",
    "Surface area formulas",
    "Volume formulas",
    "Volume of rectangular prisms",
    "Volume of prisms",
    "Volume of cylinders",
    "Volume of pyramids",
    "Cross sections",
    "Triangle inequality theorem"
  ],
  "Statistics and probability": [
    "Mean, median, mode, and range",
    "Mean absolute deviation",
    "Box and whisker plots",
    "Dot plots",
    "Histograms",
    "Statistical questions",
    "Probability",
    "Compound probability"
  ]
};

const ENGLISH_CURRICULUM = {
  "Writing Strategies": [
    "Organizing writing",
    "Developing and supporting arguments",
    "Craft and style",
    "Identifying text evidence",
    "Writing clearly and concisely",
    "Editing and revising",
    "Research skills"
  ],
  "Vocabulary": [
    "Prefixes and suffixes",
    "Greek and Latin roots",
    "Synonyms and antonyms",
    "Homophones",
    "Idioms and adages",
    "Word choice and usage",
    "Analogies & Context clues",
    "Domain-specific vocabulary & Reference skills"
  ],
  "Grammar and Mechanics": [
    "Spelling",
    "Sentences, fragments, and run-ons",
    "Nouns, Pronouns, and Antecedents",
    "Verb types, Subject-verb agreement, and Verb tense",
    "Adjectives, Adverbs, Prepositions, Objects, and Conjunctions",
    "Contractions, Punctuation, Capitalization, and Formatting"
  ]
};

// General Math & Helper Utilities
function randomRange(min, max, excludeZero = false) {
  let val = Math.floor(Math.random() * (max - min + 1)) + min;
  if (excludeZero && val === 0) {
    return randomRange(min, max, true);
  }
  return val;
}

function randomChoice(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function shuffle(arr) {
  const result = [...arr];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

function gcd(a, b) {
  a = Math.abs(a);
  b = Math.abs(b);
  while (b) {
    let t = b;
    b = a % b;
    a = t;
  }
  return a;
}

function simplifyFraction(num, denom) {
  const d = gcd(num, denom);
  const n = num / d;
  const den = denom / d;
  if (den < 0) {
    return [-n, -den];
  }
  return [n, den];
}

function fractionToString(num, denom) {
  const [n, den] = simplifyFraction(num, denom);
  if (den === 1) return `${n}`;
  return `${n}/${den}`;
}

// Map containing generator functions for all Math sub-lessons
const GENERATORS = {};

// ==========================================
// 1. INTEGERS GENERATORS (Multi-Branch)
// ==========================================

GENERATORS["Integers"] = () => {
  const branch = randomRange(1, 3);
  if (branch === 1) {
    const a = randomRange(-30, 30, true);
    const b = randomRange(-30, 30, true);
    const operator = randomChoice(["<", ">"]);
    const isTrue = operator === "<" ? a < b : a > b;
    const correct = isTrue ? `${a} ${operator} ${b}` : `${b} ${operator} ${a}`;
    const incorrect1 = isTrue ? `${a} ${operator === "<" ? ">" : "<"} ${b}` : `${b} ${operator === "<" ? ">" : "<"} ${a}`;
    const incorrect2 = `${Math.abs(a)} < -${Math.abs(b)}`;
    const incorrect3 = `-${Math.abs(a)} > ${Math.abs(b)}`;
    return {
      question: `Which inequality is correct?`,
      choices: shuffle([correct, incorrect1, incorrect2, incorrect3]),
      answer: correct,
      explanation: `Let's look at the numbers on a number line:\n- Negatives are always smaller than positives.\n- For two negative numbers, the one further to the left (larger absolute value) is smaller.\n- Therefore, **${correct}** is correct.`
    };
  } else if (branch === 2) {
    const a = randomRange(-50, 50, true);
    const correct = `${-a}`;
    const incorrect1 = `${a}`;
    const incorrect2 = `0`;
    const incorrect3 = `${Math.abs(a) + 1}`;
    return {
      question: `What is the opposite of the integer ${a}?`,
      choices: shuffle([correct, incorrect1, incorrect2, incorrect3]),
      answer: correct,
      explanation: `The opposite of any integer $x$ is $-x$. The opposite of a number lies on the exact opposite side of zero on the number line, at the same distance.\n- The opposite of ${a} is **${correct}**.`
    };
  } else {
    const items = [randomRange(-20, -10), randomRange(-9, -1), randomRange(1, 10), randomRange(11, 25)];
    const correct = items.join(", ");
    const incorrect1 = shuffle(items).join(", ");
    const incorrect2 = [items[2], items[3], items[0], items[1]].join(", ");
    const incorrect3 = [items[3], items[2], items[1], items[0]].join(", ");
    return {
      question: `Which of the following lists integers ordered from **least to greatest**?`,
      choices: shuffle(Array.from(new Set([correct, incorrect1, incorrect2, incorrect3]))).slice(0, 4),
      answer: correct,
      explanation: `To order integers from least to greatest, place negative numbers first (the most negative being the smallest), followed by zero, and then positive numbers.\n- The correct order is **${correct}**.`
    };
  }
};

GENERATORS["Absolute value"] = (difficulty = 'Medium') => {
  let branch = randomRange(1, 3);
  if (difficulty === 'Simple') branch = 1;
  if (difficulty === 'Complex') branch = 3;
  if (branch === 1) {
    const val = randomRange(-50, 50, true);
    const ans = Math.abs(val);
    const correct = `${ans}`;
    const incorrect1 = `-${ans}`;
    const incorrect2 = `${ans * 2}`;
    const incorrect3 = `0`;
    return {
      question: `Evaluate: |${val}|`,
      choices: shuffle([correct, incorrect1, incorrect2, incorrect3]),
      answer: correct,
      explanation: `The absolute value of a number is its distance from zero on the number line, which is always positive or zero. Hence, |${val}| = ${ans}.`
    };
  } else if (branch === 2) {
    const val = randomRange(5, 25);
    const correct = `x = ${val} or x = -${val}`;
    const incorrect1 = `x = ${val} only`;
    const incorrect2 = `x = -${val} only`;
    const incorrect3 = `No solution`;
    return {
      question: `Solve for $x$: $|x| = ${val}$`,
      choices: shuffle([correct, incorrect1, incorrect2, incorrect3]),
      answer: correct,
      explanation: `The absolute value of $x$ represents its distance from 0. There are two points on the number line that are exactly ${val} units away from 0: $${val}$ and $-${val}$.\n- Therefore, $x = ${val}$ or $x = -${val}$ represents the full solution.`
    };
  } else {
    const a = randomRange(-15, -5);
    const b = randomRange(-4, 10, true);
    const ans = Math.abs(a) + Math.abs(b);
    const correct = `${ans}`;
    const incorrect1 = `${a + b}`;
    const incorrect2 = `${Math.abs(a) - Math.abs(b)}`;
    const incorrect3 = `${-ans}`;
    return {
      question: `Evaluate the expression: $|${a}| + |${b}|$`,
      choices: shuffle(Array.from(new Set([correct, incorrect1, incorrect2, incorrect3]))).slice(0, 4),
      answer: correct,
      explanation: `Evaluate each absolute value first:\n- |${a}| = ${Math.abs(a)}\n- |${b}| = ${Math.abs(b)}\nThen add: ${Math.abs(a)} + ${Math.abs(b)} = ${ans}.`
    };
  }
};

GENERATORS["Additive inverses"] = () => {
  const branch = randomRange(1, 2);
  const val = randomRange(-40, 40, true);
  if (branch === 1) {
    const correct = `${-val}`;
    const incorrect1 = `${val}`;
    const incorrect2 = `0`;
    const incorrect3 = `1`;
    return {
      question: `What is the additive inverse of ${val}?`,
      choices: shuffle([correct, incorrect1, incorrect2, incorrect3]),
      answer: correct,
      explanation: `The additive inverse of a number $a$ is $-a$ because adding them together results in 0 ($a + (-a) = 0$).\n- The additive inverse of ${val} is ${-val}.`
    };
  } else {
    const correct = `0`;
    const incorrect1 = `1`;
    const incorrect2 = `${2 * val}`;
    const incorrect3 = `-${val}`;
    return {
      question: `What is the sum of any integer and its additive inverse?`,
      choices: shuffle([correct, incorrect1, incorrect2, incorrect3]),
      answer: correct,
      explanation: `By definition, the sum of any number and its additive inverse is always the additive identity, which is **0** (e.g., $5 + (-5) = 0$).`
    };
  }
};

GENERATORS["Adding and subtracting integers"] = (difficulty = 'Medium') => {
  let branch = randomRange(1, 3);
  if (difficulty === 'Simple') branch = 1;
  if (difficulty === 'Complex') branch = 3;
  if (branch === 1) {
    const a = randomRange(-20, 20, true);
    const b = randomRange(-20, 20, true);
    const op = randomChoice(["+", "-"]);
    const ans = op === "+" ? a + b : a - b;
    const display = op === "+" ? `${a} + ${b < 0 ? `(${b})` : b}` : `${a} - ${b < 0 ? `(${b})` : b}`;
    const correct = `${ans}`;
    const incorrect1 = `${ans + randomRange(2, 5)}`;
    const incorrect2 = `${ans - randomRange(2, 5)}`;
    const incorrect3 = `${-ans}`;
    return {
      question: `Evaluate: ${display}`,
      choices: shuffle(Array.from(new Set([correct, incorrect1, incorrect2, incorrect3]))).slice(0, 4),
      answer: correct,
      explanation: `Solve: ${display}\n- Adding a negative is subtraction: e.g., $a + (-b) = a - b$.\n- Subtracting a negative is addition: e.g., $a - (-b) = a + b$.\nCalculation yields **${ans}**.`
    };
  } else if (branch === 2) {
    const a = randomRange(-10, 10);
    const b = randomRange(-10, 10);
    const c = randomRange(-10, 10);
    const ans = a + b + c;
    const display = `${a} + (${b < 0 ? b : '+' + b}) + (${c < 0 ? c : '+' + c})`.replace(/\(\+/g, "").replace(/\)/g, "");
    const correct = `${ans}`;
    const incorrect1 = `${ans + 4}`;
    const incorrect2 = `${ans - 3}`;
    const incorrect3 = `${-ans}`;
    return {
      question: `Evaluate: ${display}`,
      choices: shuffle(Array.from(new Set([correct, incorrect1, incorrect2, incorrect3]))).slice(0, 4),
      answer: correct,
      explanation: `Evaluate from left to right:\n1. First part: $${a} + ${b < 0 ? `(${b})` : b} = ${a+b}$\n2. Second part: $${a+b} + ${c < 0 ? `(${c})` : c} = ${ans}$.`
    };
  } else {
    const temp = randomRange(-10, -1);
    const rise = randomRange(5, 20);
    const ans = temp + rise;
    const correct = `${ans}°F`;
    const incorrect1 = `${temp - rise}°F`;
    const incorrect2 = `${rise}°F`;
    const incorrect3 = `0°F`;
    return {
      question: `The temperature in Chicago was ${temp}°F in the morning. By noon, the temperature rose by ${rise}°F. What was the temperature at noon?`,
      choices: shuffle([correct, incorrect1, incorrect2, incorrect3]),
      answer: correct,
      explanation: `Starting temperature: ${temp}°F\nTemperature rise (+): ${rise}°F\nCalculation: $${temp} + ${rise} = ${ans}°F$.`
    };
  }
};

GENERATORS["Multiplying and dividing integers"] = () => {
  const branch = randomRange(1, 3);
  if (branch === 1) {
    const a = randomRange(-12, 12, true);
    const b = randomRange(-12, 12, true);
    const ans = a * b;
    const correct = `${ans}`;
    const incorrect1 = `${-ans}`;
    const incorrect2 = `${ans + 3}`;
    const incorrect3 = `${ans - 4}`;
    return {
      question: `Evaluate: $${a} \\times ${b < 0 ? `(${b})` : b}$`,
      choices: shuffle(Array.from(new Set([correct, incorrect1, incorrect2, incorrect3]))).slice(0, 4),
      answer: correct,
      explanation: `Multiply the absolute values: $${Math.abs(a)} \\times ${Math.abs(b)} = ${Math.abs(ans)}$.\nSince they have different signs, the result is negative. If both signs are identical, the result is positive.\n- Final answer is **${ans}**.`
    };
  } else if (branch === 2) {
    const a = randomRange(-12, 12, true);
    const b = randomRange(-12, 12, true);
    const prod = a * b;
    const correct = `${a}`;
    const incorrect1 = `${-a}`;
    const incorrect2 = `${a + 1}`;
    const incorrect3 = `0`;
    return {
      question: `Evaluate: $${prod} \\div ${b < 0 ? `(${b})` : b}$`,
      choices: shuffle(Array.from(new Set([correct, incorrect1, incorrect2, incorrect3]))).slice(0, 4),
      answer: correct,
      explanation: `Divide the absolute values: $${Math.abs(prod)} \\div ${Math.abs(b)} = ${Math.abs(a)}$.\nDetermine the sign: ${prod} and ${b} have ${(prod * b > 0) ? 'the same' : 'different'} signs, making the result ${(prod * b > 0) ? 'positive' : 'negative'}.\n- Answer is **${correct}**.`
    };
  } else {
    const rate = randomRange(3, 8);
    const mins = randomRange(4, 10);
    const ans = -rate * mins;
    const correct = `${ans} feet`;
    const incorrect1 = `${rate * mins} feet`;
    const incorrect2 = `${-rate} feet`;
    const incorrect3 = `${-mins} feet`;
    return {
      question: `A submarine descends into the ocean at a constant rate of ${rate} feet per minute. What integer represents its change in depth after ${mins} minutes?`,
      choices: shuffle([correct, incorrect1, incorrect2, incorrect3]),
      answer: correct,
      explanation: `Descent is represented by a negative number: -${rate} feet/min.\nTime elapsed: ${mins} minutes.\nCalculation: $-${rate} \\times ${mins} = ${ans}$ feet.`
    };
  }
};


// ==========================================
// 2. DECIMALS GENERATORS
// ==========================================

GENERATORS["Adding decimals"] = () => {
  const branch = randomRange(1, 2);
  if (branch === 1) {
    const a = (randomRange(10, 99) / 10).toFixed(1);
    const b = (randomRange(100, 999) / 100).toFixed(2);
    const ans = (parseFloat(a) + parseFloat(b)).toFixed(2);
    return {
      question: `Evaluate: ${a} + ${b}`,
      choices: shuffle([`${ans}`, `${(parseFloat(ans)+0.1).toFixed(2)}`, `${(parseFloat(ans)-0.01).toFixed(2)}`, `${(parseFloat(a)+parseFloat(b)*10).toFixed(2)}`]),
      answer: `${ans}`,
      explanation: `Align the decimal points vertically, filling blank spots with zero:\n  ${a}0\n+ ${b}\n-------\n  ${ans}`
    };
  } else {
    const items = [1.25, 2.50, 0.75, 4.10];
    const shuf = shuffle(items);
    const cost = shuf[0] + shuf[1];
    const correct = `$${cost.toFixed(2)}`;
    const incorrect1 = `$${(cost + 0.1).toFixed(2)}`;
    const incorrect2 = `$${(cost - 0.05).toFixed(2)}`;
    const incorrect3 = `$${(cost * 10).toFixed(2)}`;
    return {
      question: `A student bought an item for $${shuf[0].toFixed(2)} and another for $${shuf[1].toFixed(2)}. What is the total cost of their purchase?`,
      choices: shuffle([correct, incorrect1, incorrect2, incorrect3]),
      answer: correct,
      explanation: `Add the two costs together: $${shuf[0].toFixed(2)} + $${shuf[1].toFixed(2)} = $${cost.toFixed(2)}`
    };
  }
};

GENERATORS["Subtracting decimals"] = () => {
  const a = (randomRange(100, 999) / 10).toFixed(1);
  const b = (randomRange(10, 99) / 100).toFixed(2);
  const ans = (parseFloat(a) - parseFloat(b)).toFixed(2);
  return {
    question: `Evaluate: ${a} - ${b}`,
    choices: shuffle([`${ans}`, `${(parseFloat(ans)-0.1).toFixed(2)}`, `${(parseFloat(ans)+0.01).toFixed(2)}`, `${(parseFloat(a)-parseFloat(b)*10).toFixed(2)}`]),
    answer: `${ans}`,
    explanation: `Align the decimal points, padding with zeros:\n  ${a}0\n-  ${b}\n-------\n  ${ans}`
  };
};

GENERATORS["Multiplying decimals by powers of 10"] = () => {
  const base = (randomRange(100, 999) / 100);
  const power = randomChoice([10, 100, 1000]);
  const ans = (base * power).toString();
  return {
    question: `Evaluate: ${base} × ${power}`,
    choices: shuffle([ans, (base * (power / 10)).toString(), (base * (power * 10)).toString(), (base / power).toString()]),
    answer: ans,
    explanation: `To multiply by a power of 10, shift the decimal point to the right by the number of zeros in the multiplier (${Math.log10(power)} places): ${base} × ${power} = ${ans}.`
  };
};

GENERATORS["Multiplying decimals by whole numbers"] = () => {
  const dec = (randomRange(1, 99) / 10).toFixed(1);
  const whole = randomRange(3, 9);
  const ans = (parseFloat(dec) * whole).toFixed(1);
  return {
    question: `Evaluate: ${dec} × ${whole}`,
    choices: shuffle([`${ans}`, `${(parseFloat(ans)+0.5).toFixed(1)}`, `${(parseFloat(ans)-0.2).toFixed(1)}`, `${(parseFloat(dec)*10*whole).toFixed(1)}`]),
    answer: `${ans}`,
    explanation: `Multiply as whole numbers: ${Math.round(parseFloat(dec)*10)} × ${whole} = ${Math.round(parseFloat(ans)*10)}.\nPlace the decimal point back (1 decimal place total): ${ans}.`
  };
};

GENERATORS["Multiplying decimals"] = () => {
  const a = (randomRange(1, 9) / 10).toFixed(1);
  const b = (randomRange(11, 49) / 10).toFixed(1);
  const ans = (parseFloat(a) * parseFloat(b)).toFixed(2);
  return {
    question: `Evaluate: ${a} × ${b}`,
    choices: shuffle([`${ans}`, `${(parseFloat(ans)+0.05).toFixed(2)}`, `${(parseFloat(ans)*10).toFixed(2)}`, `${(parseFloat(ans)/10).toFixed(2)}`]),
    answer: `${ans}`,
    explanation: `Multiply: ${Math.round(parseFloat(a)*10)} × ${Math.round(parseFloat(b)*10)} = ${Math.round(parseFloat(ans)*100)}.\nAdd up the decimal places (1 + 1 = 2 places). The result is ${ans}.`
  };
};

GENERATORS["Dividing decimals by powers of 10"] = () => {
  const base = (randomRange(10, 999) / 10);
  const power = randomChoice([10, 100, 1000]);
  const ans = (base / power).toString();
  return {
    question: `Evaluate: ${base} ÷ ${power}`,
    choices: shuffle([ans, (base * power).toString(), (base / (power / 10)).toString(), (base / (power * 10)).toString()]),
    answer: ans,
    explanation: `To divide by a power of 10, shift the decimal point to the left by the number of zeros in the divisor (${Math.log10(power)} places): ${base} ÷ ${power} = ${ans}.`
  };
};

GENERATORS["Dividing decimals by whole numbers"] = () => {
  const divisor = randomRange(3, 8);
  const quotient = (randomRange(11, 49) / 10);
  const dividend = (quotient * divisor).toFixed(1);
  const ans = quotient.toFixed(1);
  return {
    question: `Evaluate: ${dividend} ÷ ${divisor}`,
    choices: shuffle([`${ans}`, `${(quotient + 0.1).toFixed(1)}`, `${(quotient - 0.2).toFixed(1)}`, `${(quotient * 10).toFixed(1)}`]),
    answer: `${ans}`,
    explanation: `Position the decimal point in the quotient directly above the decimal in the dividend.\nDivide: ${dividend} ÷ ${divisor} = ${ans}.`
  };
};

GENERATORS["Dividing decimals"] = () => {
  const divisorRaw = randomRange(2, 9);
  const quotientRaw = randomRange(2, 9);
  const divisor = (divisorRaw / 10).toFixed(1);
  const dividend = ((divisorRaw * quotientRaw) / 100).toFixed(2);
  const ans = (quotientRaw / 10).toFixed(1);
  return {
    question: `Evaluate: ${dividend} ÷ ${divisor}`,
    choices: shuffle([`${ans}`, `${(quotientRaw).toFixed(1)}`, `${(quotientRaw/100).toFixed(2)}`, `${(quotientRaw+2).toFixed(1)}`]),
    answer: `${ans}`,
    explanation: `Multiply both divisor and dividend by 10 to make the divisor a whole number:\n${dividend} ÷ ${divisor} becomes ${parseFloat(dividend)*10} ÷ ${divisorRaw} = ${ans}.`
  };
};


// ==========================================
// 3. RATIONAL NUMBERS GENERATORS (Multi-Branch)
// ==========================================

GENERATORS["Rational numbers"] = () => {
  const branch = randomRange(1, 2);
  if (branch === 1) {
    const rational = randomChoice([
      { val: "0.75", f: "3/4" },
      { val: "0.2", f: "1/5" },
      { val: "0.333...", f: "1/3" },
      { val: "-0.5", f: "-1/2" },
      { val: "0.125", f: "1/8" }
    ]);
    return {
      question: `Which fraction is equivalent to the rational decimal ${rational.val}?`,
      choices: shuffle([rational.f, "1/7", "3/10", "2/3"]),
      answer: rational.f,
      explanation: `Dividing numerator by denominator yields the decimal: ${rational.f} = ${rational.val}.`
    };
  } else {
    const w = randomRange(1, 4);
    const d = randomChoice([3, 4, 5]);
    const n = randomRange(1, d - 1);
    const improperNum = w * d + n;
    const correct = `${improperNum}/${d}`;
    const incorrect1 = `${w * n}/${d}`;
    const incorrect2 = `${improperNum + 1}/${d}`;
    const incorrect3 = `${improperNum}/${d + 1}`;
    return {
      question: `Convert the mixed number $${w} \\frac{${n}}{${d}}$ into an improper fraction.`,
      choices: shuffle([correct, incorrect1, incorrect2, incorrect3]),
      answer: correct,
      explanation: `Multiply the whole number by the denominator, then add the numerator:\nNumerator = $(${w} \\times ${d}) + ${n} = ${improperNum}$.\nKeep the denominator: $\\frac{${improperNum}}{${d}}$.`
    };
  }
};

GENERATORS["Comparing rational numbers"] = () => {
  const branch = randomRange(1, 2);
  if (branch === 1) {
    const den = randomChoice([4, 5, 8, 10]);
    const num1 = randomRange(1, den - 1);
    let num2 = num1;
    while (num2 === num1) num2 = randomRange(1, den - 1);
    const val1 = num1 / den;
    const val2 = num2 / den;
    const correct = val1 < val2 ? `${num1}/${den} < ${num2}/${den}` : `${num1}/${den} > ${num2}/${den}`;
    const incorrect1 = val1 < val2 ? `${num1}/${den} > ${num2}/${den}` : `${num1}/${den} < ${num2}/${den}`;
    return {
      question: `Which comparison statement is correct?`,
      choices: shuffle([correct, incorrect1, `${num1}/${den} = ${num2}/${den}`, `-${num1}/${den} > ${num2}/${den}`]),
      answer: correct,
      explanation: `Since denominators are identical, compare numerators directly. ${num1} and ${num2}.`
    };
  } else {
    const fStr = "3/5";
    const decStr = "0.55";
    const correct = `${fStr} > ${decStr}`;
    const incorrect1 = `${fStr} < ${decStr}`;
    const incorrect2 = `${fStr} = ${decStr}`;
    const incorrect3 = `-${fStr} > ${decStr}`;
    return {
      question: `Which statement correctly compares $${fStr}$ and $${decStr}$?`,
      choices: shuffle([correct, incorrect1, incorrect2, incorrect3]),
      answer: correct,
      explanation: `Convert $${fStr}$ to a decimal: $\\frac{3}{5} = 0.6$.\nNow compare $0.6$ and $0.55$. $0.60 > 0.55$, so $${fStr} > ${decStr}$.`
    };
  }
};

GENERATORS["Adding and subtracting rational numbers"] = () => {
  const den1 = randomChoice([2, 3, 4]);
  const den2 = den1 === 2 ? 3 : (den1 === 3 ? 4 : 5);
  const n1 = randomRange(1, den1 - 1);
  const n2 = randomRange(1, den2 - 1);
  const op = randomChoice(["+", "-"]);
  
  const commonDen = den1 * den2;
  const newN1 = n1 * den2;
  const newN2 = n2 * den1;
  const ansNum = op === "+" ? newN1 + newN2 : newN1 - newN2;
  const [finNum, finDen] = simplifyFraction(ansNum, commonDen);
  const correct = fractionToString(finNum, finDen);
  
  return {
    question: `Evaluate: $\\frac{${n1}}{${den1}} ${op} \\frac{${n2}}{${den2}}$`,
    choices: shuffle(Array.from(new Set([correct, fractionToString(finNum+1, finDen), fractionToString(n1+n2, den1+den2), fractionToString(ansNum, commonDen+2)]))).slice(0, 4),
    answer: correct,
    explanation: `Find LCD (${commonDen}). Convert fractions: $\\frac{${newN1}}{${commonDen}} ${op} \\frac{${newN2}}{${commonDen}} = \\frac{${ansNum}}{${commonDen}}$ = ${correct}.`
  };
};

GENERATORS["Multiplying and dividing rational numbers"] = () => {
  const n1 = randomRange(1, 4);
  const d1 = randomRange(2, 5);
  const n2 = randomRange(1, 4);
  const d2 = randomRange(2, 5);
  const op = randomChoice(["*", "/"]);
  
  let correct, explanation, qStr;
  if (op === "*") {
    const num = n1 * n2;
    const den = d1 * d2;
    const [sn, sd] = simplifyFraction(num, den);
    correct = fractionToString(sn, sd);
    qStr = `$\\frac{${n1}}{${d1}} \\times \\frac{${n2}}{${d2}}$`;
    explanation = `Multiply numerators together and denominators together:\n$\\frac{${n1} \\times ${n2}}{${d1} \\times ${d2}} = \\frac{${num}}{${den}} = ${correct}$.`;
  } else {
    const num = n1 * d2;
    const den = d1 * n2;
    const [sn, sd] = simplifyFraction(num, den);
    correct = fractionToString(sn, sd);
    qStr = `$\\frac{${n1}}{${d1}} \\div \\frac{${n2}}{${d2}}$`;
    explanation = `Multiply by the reciprocal of the divisor: $\\frac{${n1}}{${d1}} \\times \\frac{${d2}}{${n2}} = \\frac{${num}}{${den}} = ${correct}$.`;
  }
  return {
    question: `Evaluate: ${qStr}`,
    choices: shuffle(Array.from(new Set([correct, fractionToString(n1+n2, d1+d2), fractionToString(n1, d1*d2), fractionToString(n1*n2, d1+d2)]))).slice(0, 4),
    answer: correct,
    explanation
  };
};


// ==========================================
// 4. EXPONENTS AND POWERS OF 10
// ==========================================

GENERATORS["Exponents"] = () => {
  const branch = randomRange(1, 2);
  if (branch === 1) {
    const base = randomChoice([2, 3, 4, 5]);
    const exp = base === 2 ? randomRange(2, 6) : (base === 3 ? randomRange(2, 4) : 2);
    const ans = Math.pow(base, exp);
    return {
      question: `Evaluate the exponent: $${base}^{${exp}}$`,
      choices: shuffle(Array.from(new Set([`${ans}`, `${base * exp}`, `${ans + base}`, `${ans - 1}`]))).slice(0, 4),
      answer: `${ans}`,
      explanation: `Multiply base by itself exponent times:\n$${base}^{${exp}}$ = ${Array(exp).fill(base).join(" × ")} = ${ans}.`
    };
  } else {
    const p1 = randomRange(2, 4);
    const p2 = randomRange(2, 4);
    const correct = `x^{${p1 + p2}}`;
    const incorrect1 = `x^{${p1 * p2}}`;
    const incorrect2 = `2x^{${p1 + p2}}`;
    const incorrect3 = `x^{${Math.abs(p1 - p2)}}`;
    return {
      question: `Simplify: $x^{${p1}} \\cdot x^{${p2}}$`,
      choices: shuffle([correct, incorrect1, incorrect2, incorrect3]),
      answer: correct,
      explanation: `Product rule of exponents: when multiplying matching bases, add the exponents: $x^a \\cdot x^b = x^{a+b}$.\n- $x^{${p1}} \\cdot x^{${p2}} = x^{${p1} + ${p2}} = ${correct}$.`
    };
  }
};

GENERATORS["Powers of 10"] = () => {
  const exp = randomChoice([-3, -2, -1, 1, 2, 3, 4]);
  let correct, explanation;
  if (exp > 0) {
    correct = Math.pow(10, exp).toString();
    explanation = `$10^{${exp}}$ represents 1 followed by ${exp} zeros: ${correct}.`;
  } else {
    correct = Math.pow(10, exp).toFixed(Math.abs(exp));
    explanation = `$10^{${exp}}$ shifts the decimal point ${Math.abs(exp)} places to the left of 1: ${correct}.`;
  }
  return {
    question: `Evaluate: $10^{${exp}}$`,
    choices: shuffle(Array.from(new Set([correct, (exp > 0) ? `1${'0'.repeat(exp - 1)}` : `0.0${Math.abs(exp)}`, `${10 * exp}`, `10`]))).slice(0, 4),
    answer: correct,
    explanation
  };
};


// ==========================================
// 5. PROPERTIES AND MIXED OPERATIONS
// ==========================================

GENERATORS["The distributive property"] = () => {
  const a = randomRange(2, 6);
  const c = randomChoice([2, 3, 4]);
  const correct = `${a}x + ${a * c}`;
  return {
    question: `Expand: $${a}(x + ${c})$`,
    choices: shuffle([correct, `${a}x + ${c}`, `${a}x + ${a + c}`, `${a * c}x + ${a}`]),
    answer: correct,
    explanation: `Distribute the $${a}$ to both terms inside the parentheses: $${a} \\cdot x + ${a} \\cdot ${c} = ${correct}$.`
  };
};

GENERATORS["Order of operations"] = () => {
  const a = randomRange(2, 10);
  const b = randomRange(2, 6);
  const c = randomRange(3, 8);
  const ans = a + b * c;
  return {
    question: `Evaluate: $${a} + ${b} \\times ${c}$`,
    choices: shuffle([`${ans}`, `${(a + b) * c}`, `${a * b + c}`, `${ans + 1}`]),
    answer: `${ans}`,
    explanation: `Perform multiplication before addition:\n$${b} \\times ${c} = ${b*c}$\n$${a} + ${b*c} = ${ans}$.`
  };
};

GENERATORS["PEMDAS"] = () => {
  const dVal = randomRange(4, 16);
  const e = 2;
  const d = dVal % 2 === 0 ? dVal : dVal + 1;
  const a = randomRange(2, 5);
  const b = randomRange(6, 10);
  const c = randomRange(2, 5);
  const ans = a * (b - c) + (d / e);
  return {
    question: `Evaluate using PEMDAS: $${a} \\times (${b} - ${c}) + ${d} \\div ${e}$`,
    choices: shuffle(Array.from(new Set([`${ans}`, `${a * b - c + d / e}`, `${(a * (b - c) + d) / e}`, `${ans + 5}`]))).slice(0, 4),
    answer: `${ans}`,
    explanation: `1. Parenthesis: $(${b} - ${c}) = ${b-c}$\n2. Multiplication/Division: $${a} \\times ${b-c} = ${a*(b-c)}$, $${d} \\div ${e} = ${d/e}$\n3. Addition: $${a*(b-c)} + ${d/e} = ${ans}$.`
  };
};


// ==========================================
// 6. PERCENTS, RATIOS, AND RATES
// ==========================================

GENERATORS["Percents"] = () => {
  const pct = randomChoice([10, 15, 20, 25, 50, 75]);
  const val = randomChoice([40, 60, 80, 120, 200]);
  const ans = (pct / 100) * val;
  return {
    question: `What is ${pct}% of ${val}?`,
    choices: shuffle([`${ans}`, `${ans + 5}`, `${ans - 2}`, `${pct + val}`]),
    answer: `${ans}`,
    explanation: `Convert percent to decimal and multiply:\n$0.${pct.toString().padStart(2, '0')} \\times ${val} = ${ans}$.`
  };
};

GENERATORS["Ratios"] = () => {
  const mult = randomRange(2, 5);
  const a = randomRange(2, 5) * mult;
  const b = randomRange(6, 9) * mult;
  const g = gcd(a, b);
  const sa = a / g;
  const sb = b / g;
  return {
    question: `Simplify the ratio: ${a}:${b}`,
    choices: shuffle([`${sa}:${sb}`, `${sa+1}:${sb}`, `${sa}:${sb+1}`, `${a-1}:${b-1}`]),
    answer: `${sa}:${sb}`,
    explanation: `Divide both numbers by their GCF (${g}): ${a/g}:${b/g} = ${sa}:${sb}.`
  };
};

GENERATORS["Unit rates"] = () => {
  const rate = randomRange(5, 15);
  const hours = randomRange(3, 6);
  const dist = rate * hours;
  return {
    question: `A car travels ${dist} miles in ${hours} hours. What is its speed in miles per hour?`,
    choices: shuffle([`${rate} mph`, `${rate + 5} mph`, `${rate - 2} mph`, `${dist * hours} mph`]),
    answer: `${rate} mph`,
    explanation: `Speed = Distance ÷ Time = $${dist} \\div ${hours} = ${rate}$ mph.`
  };
};

GENERATORS["Unit rates with fractions"] = () => {
  const denDist = randomChoice([2, 3, 4]);
  const denTime = denDist * randomRange(2, 4);
  const rate = denTime / denDist;
  return {
    question: `A runner covers $\\frac{1}{${denDist}}$ of a mile in $\\frac{1}{${denTime}}$ of an hour. What is their speed in mph?`,
    choices: shuffle([`${rate} mph`, `${(1 / denDist) * (1 / denTime)} mph`, `${rate + 1} mph`, `${denTime} mph`]),
    answer: `${rate} mph`,
    explanation: `Rate = $\\frac{1}{${denDist}} \\div \\frac{1}{${denTime}} = \\frac{1}{${denDist}} \\times ${denTime} = ${rate}$ mph.`
  };
};

GENERATORS["Simple interest"] = () => {
  const p = randomChoice([100, 500, 1000]);
  const rPct = randomChoice([3, 5, 8]);
  const t = randomRange(2, 5);
  const ans = (p * (rPct / 100) * t);
  return {
    question: `Calculate simple interest on principal of $${p} at ${rPct}% rate for ${t} years.`,
    choices: shuffle([`$${ans}`, `$${ans + 10}`, `$${ans - 5}`, `$${p + ans}`]),
    answer: `$${ans}`,
    explanation: `Use $I = P \\cdot r \\cdot t$:\n$I = ${p} \\times ${rPct/100} \\times ${t} = $${ans}.`
  };
};

GENERATORS["Percent change"] = () => {
  const start = randomChoice([20, 50, 80, 100]);
  const diff = randomChoice([10, 20, 25]) * (start / 100);
  const isIncrease = randomChoice([true, false]);
  const end = isIncrease ? start + diff : start - diff;
  const pct = Math.round((diff / start) * 100);
  const direction = isIncrease ? "increase" : "decrease";
  const correct = `${pct}% ${direction}`;
  return {
    question: `Find the percent change from ${start} to ${end}.`,
    choices: shuffle([correct, `${pct}% ${isIncrease ? "decrease" : "increase"}`, `${Math.round(diff)}% change`, `10% change`]),
    answer: correct,
    explanation: `Change = $${diff}$. Percent Change = $\\frac{${diff}}{${start}} \\times 100 = ${pct}\\%$.\nSince the value went from ${start} to ${end}, it is a ${direction}.`
  };
};


// ==========================================
// 7. PROPORTIONS AND PROPORTIONAL RELATIONSHIPS
// ==========================================

GENERATORS["Proportions"] = () => {
  const a = randomRange(2, 5);
  const b = randomRange(6, 10);
  const mult = randomRange(2, 4);
  const c = a * mult;
  const ans = b * mult;
  return {
    question: `Solve: $\\frac{${a}}{${b}} = \\frac{${c}}{x}$`,
    choices: shuffle([`${ans}`, `${ans + 2}`, `${ans - 4}`, `${c + b}`]),
    answer: `${ans}`,
    explanation: `Cross-multiply: $${a}x = ${b} \\times ${c} \\implies x = \\frac{${b*c}}{${a}} = ${ans}$.`
  };
};

GENERATORS["Proportional relationships"] = () => {
  const k = randomRange(2, 5);
  return {
    question: `Which equation has a constant of proportionality of ${k}?`,
    choices: shuffle([`y = ${k}x`, `y = x + ${k}`, `y = ${k}x + 1`, `y = \\frac{x}{${k}}`]),
    answer: `y = ${k}x`,
    explanation: `Proportional equations pass through $(0,0)$ and take the form $y = kx$.`
  };
};

GENERATORS["Constant of proportionality"] = () => {
  const k = randomRange(3, 6);
  return {
    question: `Find $k$ from the table: x: [2, 4], y: [${2*k}, ${4*k}]`,
    choices: shuffle([`${k}`, `${k+2}`, `${k-1}`, `1`]),
    answer: `${k}`,
    explanation: `Constant ratio $k = \\frac{y}{x} = \\frac{${2*k}}{2} = ${k}$.`
  };
};


// ==========================================
// 8. ALGEBRA GENERATORS (Multi-Branch)
// ==========================================

GENERATORS["Expressions and equations"] = () => {
  const isLookingForEq = randomChoice([true, false]);
  if (isLookingForEq) {
    const correct = "4x - 2 = 10";
    return {
      question: "Which of the following is an equation?",
      choices: shuffle([correct, "3x + 5", "x^2", "y - 4"]),
      answer: correct,
      explanation: "Equations contain an equals sign (=), asserting that two expressions are equal."
    };
  } else {
    const correct = "2x + 9";
    return {
      question: "Which of the following is an algebraic expression?",
      choices: shuffle([correct, "x = 4", "y + 1 = 9", "2x - 3 = 0"]),
      answer: correct,
      explanation: "Expressions are mathematical phrases without an equals sign (=)."
    };
  }
};

GENERATORS["Writing algebraic expressions"] = () => {
  const n = randomRange(2, 9);
  const selected = randomChoice([
    { text: `${n} less than x`, expr: `x - ${n}` },
    { text: `the product of ${n} and x`, expr: `${n}x` },
    { text: `the sum of x and ${n}`, expr: `x + ${n}` }
  ]);
  const correct = selected.expr;
  return {
    question: `Write as expression: "${selected.text}"`,
    choices: shuffle(Array.from(new Set([correct, selected.expr.includes("+") ? `x - ${n}` : `x + ${n}`, `${n}x`, `x/${n}`]))).slice(0, 4),
    answer: correct,
    explanation: `"${selected.text}" translates to $${correct}$.`
  };
};

GENERATORS["Evaluating expressions"] = () => {
  const xVal = randomRange(2, 5);
  const coef = randomRange(2, 6);
  const constVal = randomRange(1, 9);
  const op = randomChoice(["+", "-"]);
  const ans = op === "+" ? coef * xVal + constVal : coef * xVal - constVal;
  return {
    question: `Evaluate $${coef}x ${op} ${constVal}$ for $x = ${xVal}$`,
    choices: shuffle([`${ans}`, `${coef * (xVal + constVal)}`, `${ans + 3}`, `${ans - 4}`]),
    answer: `${ans}`,
    explanation: `Substitute $x$: $${coef}(${xVal}) ${op} ${constVal} = ${coef*xVal} ${op} ${constVal} = ${ans}$.`
  };
};

GENERATORS["Equivalent expressions"] = () => {
  const a = randomRange(2, 4);
  const b = randomRange(3, 5);
  return {
    question: `Which is equivalent to $${a}x + ${b}x$?`,
    choices: shuffle([`${a + b}x`, `${a * b}x`, `${a + b}x^2`, `${a}x + ${b}`]),
    answer: `${a + b}x`,
    explanation: `Add coefficients of like terms: $(${a} + ${b})x = ${a+b}x$.`
  };
};

GENERATORS["Simplifying expressions"] = () => {
  const xCoef1 = randomRange(2, 6);
  const xCoef2 = randomRange(1, 4);
  const c1 = randomRange(2, 8);
  const c2 = randomRange(1, 5);
  const finalX = xCoef1 - xCoef2;
  const finalC = c1 + c2;
  return {
    question: `Simplify: $${xCoef1}x + ${c1} - ${xCoef2}x + ${c2}$`,
    choices: shuffle([`${finalX}x + ${finalC}`, `${xCoef1 + xCoef2}x + ${c1 - c2}`, `${finalX}x - ${finalC}`, `${xCoef1 + c1}x`]),
    answer: `${finalX}x + ${finalC}`,
    explanation: `Group like terms: $(${xCoef1} - ${xCoef2})x + (${c1} + ${c2}) = ${finalX}x + ${finalC}$.`
  };
};

GENERATORS["Expanding expressions"] = () => {
  const a = randomRange(3, 5);
  const b = randomRange(2, 4);
  const c = randomRange(2, 6);
  const correct = `${a * b}x - ${a * c}`;
  return {
    question: `Expand: $${a}(${b}x - ${c})$`,
    choices: shuffle([correct, `${a * b}x - ${c}`, `${a * b}x + ${a * c}`, `${a*b - a*c}x`]),
    answer: correct,
    explanation: `Multiply $${a}$ by both inside terms: $${a} \\cdot ${b}x - ${a} \\cdot ${c} = ${correct}$.`
  };
};

GENERATORS["Factoring expressions"] = () => {
  const k = randomRange(3, 6);
  const a = randomRange(2, 4);
  const b = randomRange(3, 5);
  return {
    question: `Factor: $${k * a}x + ${k * b}$`,
    choices: shuffle([`${k}(${a}x + ${b})`, `${k}(${k*a}x + ${k*b})`, `${a}(${k}x + ${b})`, `${k}(${a}x - ${b})`]),
    answer: `${k}(${a}x + ${b})`,
    explanation: `GCF of $${k*a}$ and $${k*b}$ is $${k}$. Factor it out: $${k}(${a}x + ${b})$.`
  };
};

GENERATORS["Solving equations"] = () => {
  const ans = randomRange(-10, 15, true);
  const constVal = randomRange(2, 12);
  const op = randomChoice(["+", "-"]);
  const val = op === "+" ? ans + constVal : ans - constVal;
  return {
    question: `Solve: $x ${op} ${constVal} = ${val}$`,
    choices: shuffle(Array.from(new Set([`${ans}`, `${-ans}`, `${ans + 2}`, `${ans - 3}`]))).slice(0, 4),
    answer: `${ans}`,
    explanation: `Perform opposite operations: $x = ${val} ${op === '+' ? '-' : '+'} ${constVal} = ${ans}$.`
  };
};

GENERATORS["Multi-step equations"] = () => {
  const ans = randomRange(2, 8);
  const coef = randomRange(2, 5);
  const constVal = randomRange(2, 10);
  const op = randomChoice(["+", "-"]);
  const val = op === "+" ? coef * ans + constVal : coef * ans - constVal;
  return {
    question: `Solve: $${coef}x ${op} ${constVal} = ${val}$`,
    choices: shuffle([`${ans}`, `${ans + 1}`, `${ans - 2}`, `${val / coef}`]),
    answer: `${ans}`,
    explanation: `1. Isolate variable: $${coef}x = ${val} ${op === '+' ? '-' : '+'} ${constVal} = ${coef * ans}$\n2. Divide: $x = ${ans}$.`
  };
};

GENERATORS["Independent and dependent variables"] = () => {
  const selected = randomChoice([
    { text: "A runner's distance ($d$) depends on hours ($h$) spent running.", ind: "h", dep: "d", indName: "Hours spent running (h)", depName: "Distance traveled (d)" }
  ]);
  const isLookingForInd = randomChoice([true, false]);
  return {
    question: `${selected.text}\nIdentify the **${isLookingForInd ? 'independent' : 'dependent'}** variable.`,
    choices: shuffle([selected.indName, selected.depName, "The runner's speed", "None"]),
    answer: isLookingForInd ? selected.indName : selected.depName,
    explanation: isLookingForInd 
      ? `Hours ($h$) is independent because it causes the change in distance.` 
      : `Distance ($d$) depends on the time run.`
  };
};

GENERATORS["Inequalities on a number line"] = () => {
  const val = randomRange(-5, 5);
  const op = randomChoice(["<", ">", "<=", ">="]);
  const desc = {
    "<": `an open circle at ${val} shaded left`,
    ">": `an open circle at ${val} shaded right`,
    "<=": `a closed circle at ${val} shaded left`,
    ">=": `a closed circle at ${val} shaded right`
  };
  return {
    question: `Graph of $x ${op} ${val}$ on number line:`,
    choices: shuffle([desc[op], desc[op === '<' ? '>' : (op === '>' ? '<' : (op === '<=' ? '>=' : '<='))], `open circle at 0`, `closed circle at 0`]),
    answer: desc[op],
    explanation: `Strict (<, >) are open circles; boundary included (<=, >=) are closed circles. Direction matches inequality arrow.`
  };
};

GENERATORS["Solving inequalities"] = () => {
  const xVal = randomRange(2, 6);
  const coef = randomRange(2, 4);
  const constVal = randomRange(1, 5);
  const op = randomChoice(["<", ">"]);
  const val = coef * xVal + constVal;
  return {
    question: `Solve: $${coef}x + ${constVal} ${op} ${val}$`,
    choices: shuffle([`x ${op} ${xVal}`, `x ${op === '<' ? '>' : '<'} ${xVal}`, `x ${op} ${xVal + 2}`, `x ${op === '<' ? '<=' : '>='} ${xVal}`]),
    answer: `x ${op} ${xVal}`,
    explanation: `$${coef}x ${op} ${val - constVal} \\implies x ${op} ${xVal}$.`
  };
};


// ==========================================
// 9. GEOMETRY GENERATORS (Multi-Branch)
// ==========================================

GENERATORS["Area of triangles"] = () => {
  const b = randomRange(4, 12) * 2;
  const h = randomRange(3, 9);
  const area = 0.5 * b * h;
  return {
    question: `Find the area of a triangle with base = ${b} cm and height = ${h} cm.`,
    choices: shuffle([`${area} cm²`, `${b * h} cm²`, `${b + h} cm²`, `${area + 5} cm²`]),
    answer: `${area} cm²`,
    explanation: `$A = \\frac{1}{2} b h = 0.5 \\times ${b} \\times ${h} = ${area}$ cm².`
  };
};

GENERATORS["Area of parallelograms"] = () => {
  const b = randomRange(5, 12);
  const h = randomRange(4, 10);
  const area = b * h;
  return {
    question: `Area of parallelogram with base = ${b} in, height = ${h} in:`,
    choices: shuffle([`${area} sq in`, `${0.5 * area} sq in`, `${2*(b+h)} sq in`, `${area+10} sq in`]),
    answer: `${area} sq in`,
    explanation: `$A = b h = ${b} \\times ${h} = ${area}$ sq in.`
  };
};

GENERATORS["Area of rhombuses"] = () => {
  const d1 = randomRange(4, 10) * 2;
  const d2 = randomRange(3, 9) * 2;
  const area = 0.5 * d1 * d2;
  return {
    question: `Rhombus diagonal lengths are ${d1} cm and ${d2} cm. Find its area.`,
    choices: shuffle([`${area} cm²`, `${d1*d2} cm²`, `${d1+d2} cm²`, `${2*area} cm²`]),
    answer: `${area} cm²`,
    explanation: `$A = \\frac{1}{2} d_1 d_2 = 0.5 \\times ${d1} \\times ${d2} = ${area}$ cm².`
  };
};

GENERATORS["Area of trapezoids"] = () => {
  const a = randomRange(4, 10);
  const b = a + randomRange(2, 6);
  const sum = a + b;
  const h = randomRange(3, 8) * (sum % 2 === 0 ? 1 : 2);
  const area = 0.5 * (a + b) * h;
  return {
    question: `Trapezoid bases are ${a} m and ${b} m, height is ${h} m. Find area.`,
    choices: shuffle([`${area} m²`, `${(a+b)*h} m²`, `${a*b*h} m²`, `${area - 2} m²`]),
    answer: `${area} m²`,
    explanation: `$A = \\frac{1}{2} (a + b) h = 0.5 \\times (${a} + ${b}) \\times ${h} = ${area}$ m².`
  };
};

GENERATORS["Parts of a circle"] = () => {
  const part = randomChoice([
    { name: "diameter", def: "Segment across circle boundary crossing center." },
    { name: "radius", def: "Segment from center to outer boundary." }
  ]);
  return {
    question: `What term defines: "${part.def}"?`,
    choices: shuffle([part.name, part.name === "diameter" ? "radius" : "diameter", "chord", "circumference"]),
    answer: part.name,
    explanation: `Radius goes from center to edge. Diameter connects two edge points passing through the center.`
  };
};

GENERATORS["Area of circles"] = () => {
  const r = randomChoice([3, 5, 7]);
  const area = (Math.PI * r * r).toFixed(1);
  return {
    question: `Find circle area with radius = ${r} (use π ≈ 3.14):`,
    choices: shuffle([`${r*r}π (approx. ${area})`, `${2*r}π (approx. ${(Math.PI*2*r).toFixed(1)})`, `${r}π`, `15π`]),
    answer: `${r*r}π (approx. ${area})`,
    explanation: `$A = \\pi r^2 = \\pi \\cdot ${r}^2 = ${r*r}\\pi \\approx ${area}$.`
  };
};

GENERATORS["Circumference of circles"] = () => {
  const d = randomChoice([6, 10, 14]);
  const circ = (Math.PI * d).toFixed(1);
  return {
    question: `Circle circumference with diameter = ${d} cm (use π ≈ 3.14):`,
    choices: shuffle([`${d}π (approx. ${circ} cm)`, `${(d/2)*(d/2)}π`, `${d*2}π`, `12`]),
    answer: `${d}π (approx. ${circ} cm)`,
    explanation: `$C = \\pi d = \\pi \\cdot ${d} \\approx ${circ}$ cm.`
  };
};

GENERATORS["Complementary angles"] = () => {
  const angle = randomRange(10, 80);
  const comp = 90 - angle;
  return {
    question: `Angle A is ${angle}°. Find its complementary angle.`,
    choices: shuffle([`${comp}°`, `${180-angle}°`, `${angle}°`, `${90+angle}°`]),
    answer: `${comp}°`,
    explanation: `Complementary angles sum to 90°. $90^\\circ - ${angle}^\\circ = ${comp}^\\circ$.`
  };
};

GENERATORS["Supplementary angles"] = () => {
  const angle = randomRange(20, 160);
  const supp = 180 - angle;
  return {
    question: `Angle B is ${angle}°. Find its supplementary angle.`,
    choices: shuffle([`${supp}°`, `${90-angle}°`, `${angle}°`, `${360-angle}°`]),
    answer: `${supp}°`,
    explanation: `Supplementary angles sum to 180°. $180^\\circ - ${angle}^\\circ = ${supp}^\\circ$.`
  };
};

GENERATORS["Adjacent angles"] = () => {
  return {
    question: "Adjacent angles always share:",
    choices: shuffle(["A common vertex and side without overlapping.", "A sum of 180 degrees.", "Matching size angles.", "Intersection lines."]),
    answer: "A common vertex and side without overlapping.",
    explanation: "Adjacent angles sit side-by-side sharing a common ray boundary and vertex."
  };
};

GENERATORS["Vertical angles"] = () => {
  const angle = randomRange(30, 150);
  return {
    question: `One of two vertical angles is ${angle}°. The other is:`,
    choices: shuffle([`${angle}°`, `${180-angle}°`, `${90}°`, `${360-angle}°`]),
    answer: `${angle}°`,
    explanation: "Vertical angles are opposite to each other when lines intersect, and they are always equal."
  };
};

GENERATORS["Nets"] = () => {
  return {
    question: "A net of 1 rectangle and 2 circular bases folds into a:",
    choices: shuffle(["Cylinder", "Cone", "Prism", "Pyramid"]),
    answer: "Cylinder",
    explanation: "Folds the rectangle into a curved shell tube capped on top and bottom by the two circles."
  };
};

GENERATORS["What is surface area?"] = () => {
  return {
    question: "Surface area refers to:",
    choices: shuffle(["Total sum of outer face areas.", "Inner space holding capacity.", "Base outline measurement.", "Shape height multiplier."]),
    answer: "Total sum of outer face areas.",
    explanation: "Surface area represents the total exterior surface area of a 3D solid."
  };
};

GENERATORS["Surface area formulas"] = () => {
  return {
    question: "Surface area of a rectangular prism formula:",
    choices: shuffle(["SA = 2(lw + lh + wh)", "SA = lwh", "SA = 4πr²", "SA = Bh"]),
    answer: "SA = 2(lw + lh + wh)",
    explanation: "Calculates the area of 6 rectangular outer walls (top/bottom, left/right, front/back)."
  };
};

GENERATORS["Volume formulas"] = () => {
  return {
    question: "Volume of a cylinder formula:",
    choices: shuffle(["V = πr²h", "V = 1/3 * πr²h", "V = 2(lw + lh + wh)", "V = lwh"]),
    answer: "V = πr²h",
    explanation: "Base area ($B = \\pi r^2$) multiplied by height ($h$)."
  };
};

GENERATORS["Volume of rectangular prisms"] = () => {
  const l = randomRange(2, 6);
  const w = randomRange(3, 5);
  const h = randomRange(4, 8);
  const vol = l * w * h;
  return {
    question: `Rectangular prism volume with length = ${l} cm, width = ${w} cm, height = ${h} cm:`,
    choices: shuffle([`${vol} cm³`, `${l*w + h} cm³`, `${2*(l*w + l*h + w*h)} cm³`, `${vol + 10} cm³`]),
    answer: `${vol} cm³`,
    explanation: `$V = lwh = ${l} \\times ${w} \\times ${h} = ${vol}$ cm³.`
  };
};

GENERATORS["Volume of prisms"] = () => {
  const b = randomRange(10, 25);
  const h = randomRange(4, 10);
  return {
    question: `Find volume of prism with base area = ${b} cm² and height = ${h} cm:`,
    choices: shuffle([`${b*h} cm³`, `${b+h} cm³`, `${b*h/3} cm³`, `${2*b*h} cm³`]),
    answer: `${b*h} cm³`,
    explanation: `$V = Bh = ${b} \\times ${h} = ${b*h}$ cm³.`
  };
};

GENERATORS["Volume of cylinders"] = () => {
  const r = randomChoice([2, 4]);
  const h = randomRange(5, 10);
  return {
    question: `Cylinder volume with radius = ${r} and height = ${h} (leave in terms of π):`,
    choices: shuffle([`${r*r*h}π`, `${2*r*h}π`, `${r*h}π`, `${r*r*h/3}π`]),
    answer: `${r*r*h}π`,
    explanation: `$V = \\pi r^2 h = \\pi \\cdot ${r}^2 \\cdot ${h} = ${r*r*h}\\pi$.`
  };
};

GENERATORS["Volume of pyramids"] = () => {
  const b = randomChoice([12, 18, 24]);
  const h = randomRange(4, 9);
  return {
    question: `Volume of pyramid with base area = ${b} m² and height = ${h} m:`,
    choices: shuffle([`${b*h/3} m³`, `${b*h} m³`, `${2*b*h/3} m³`, `${b+h} m³`]),
    answer: `${b*h/3} m³`,
    explanation: `$V = \\frac{1}{3} Bh = \\frac{1}{3} \\times ${b} \\times ${h} = ${b*h/3}$ m³.`
  };
};

GENERATORS["Cross sections"] = () => {
  return {
    question: "Cutting a cylinder parallel to its base creates a cross section of a:",
    choices: shuffle(["Circle", "Rectangle", "Oval", "Square"]),
    answer: "Circle",
    explanation: "A horizontal slice parallel to the base of a cylinder duplicates the circular base shape."
  };
};

GENERATORS["Triangle inequality theorem"] = () => {
  const valid = "3 cm, 4 cm, 5 cm";
  return {
    question: "Which set of side lengths can form a triangle?",
    choices: shuffle([valid, "2 cm, 2 cm, 5 cm", "3 cm, 6 cm, 10 cm", "1 cm, 2 cm, 3 cm"]),
    answer: valid,
    explanation: "Triangle inequality: sum of any two sides must exceed the third. $3+4=7>5$ (yes). $2+2=4 < 5$ (no)."
  };
};


// ==========================================
// 10. STATISTICS AND PROBABILITY
// ==========================================

GENERATORS["Mean, median, mode, and range"] = () => {
  const selected = randomChoice([
    { name: "mean", ans: "4", exp: "Mean (average) = (2+3+3+5+7)/5 = 20/5 = 4." },
    { name: "median", ans: "3", exp: "Median is middle term when sorted: 2, 3, [3], 5, 7." },
    { name: "mode", ans: "3", exp: "Mode is most frequent value: 3 appears twice." },
    { name: "range", ans: "5", exp: "Range = Max - Min = 7 - 2 = 5." }
  ]);
  return {
    question: `Find the **${selected.name}** of the data: 2, 3, 3, 5, 7`,
    choices: shuffle(Array.from(new Set([selected.ans, "2", "3", "5", "6", "4"]))).slice(0, 4),
    answer: selected.ans,
    explanation: selected.exp
  };
};

GENERATORS["Mean absolute deviation"] = () => {
  return {
    question: "Calculate the Mean Absolute Deviation (MAD) of: 2, 4, 8, 10 (mean = 6)",
    choices: shuffle(["3", "6", "4", "2.5"]),
    answer: "3",
    explanation: "Deviations: |2-6|=4, |4-6|=2, |8-6|=2, |10-6|=4.\nMean of deviations: (4+2+2+4)/4 = 12/4 = 3."
  };
};

GENERATORS["Box and whisker plots"] = () => {
  return {
    question: "In a box plot, the right boundary of the box marks the:",
    choices: shuffle(["Third quartile (Q3)", "Median", "Maximum", "First quartile (Q1)"]),
    answer: "Third quartile (Q3)",
    explanation: "Box covers from Q1 to Q3. The vertical line inside represents the median."
  };
};

GENERATORS["Dot plots"] = () => {
  return {
    question: "If a dot plot has 4 dots above the number 8, it means:",
    choices: shuffle(["The value 8 appears 4 times.", "The value 4 appears 8 times.", "The sum is 32.", "The range is 4."]),
    answer: "The value 8 appears 4 times.",
    explanation: "In a dot plot, the number of dots matches the occurrence frequency of the value."
  };
};

GENERATORS["Histograms"] = () => {
  return {
    question: "Bars on a histogram represent:",
    choices: shuffle(["Interval bins frequency", "Individual category data points", "Percentages out of 100", "Averages"]),
    answer: "Interval bins frequency",
    explanation: "Histograms represent numeric group intervals (ranges) rather than separate categories."
  };
};

GENERATORS["Statistical questions"] = () => {
  return {
    question: 'Is "How tall is each student in class?" a statistical question?',
    choices: shuffle(["Yes, because heights will vary.", "No, because height is fixed.", "Yes, because it is about math.", "No, because it has one answer."]),
    answer: "Yes, because heights will vary.",
    explanation: "A statistical question anticipates variability in data answers."
  };
};

GENERATORS["Probability"] = () => {
  return {
    question: "Probability of rolling a prime number on a 6-sided die:",
    choices: shuffle(["1/2", "1/3", "2/3", "1/6"]),
    answer: "1/2",
    explanation: "Primes: 2, 3, 5 (3 sides). Probability = 3/6 = 1/2."
  };
};

GENERATORS["Compound probability"] = () => {
  return {
    question: "Probability of coin lands heads AND rolling a 6 on standard die:",
    choices: shuffle(["1/12", "1/2", "2/3", "1/8"]),
    answer: "1/12",
    explanation: "$P(Heads) \\cdot P(6) = \\frac{1}{2} \\cdot \\frac{1}{6} = \\frac{1}{12}$."
  };
};

// Generates a question based on a list of selected topics
function generateQuizQuestion(selectedTopics, difficulty = 'Medium') {
  if (!selectedTopics || selectedTopics.length === 0) {
    selectedTopics = Object.keys(CURRICULUM);
  }
  
  const topic = randomChoice(selectedTopics);
  const subLessons = CURRICULUM[topic];
  const subLesson = randomChoice(subLessons);
  
  if (GENERATORS[subLesson]) {
    try {
      const qData = GENERATORS[subLesson](difficulty);
      return {
        topic,
        subLesson,
        ...qData
      };
    } catch (e) {
      console.error(`Error generating question for sub-lesson: ${subLesson}`, e);
    }
  }
  
  return {
    topic: "Integers",
    subLesson: "Absolute value",
    question: "Evaluate: |-5|",
    choices: ["5", "-5", "0", "10"],
    answer: "5",
    explanation: "Absolute value is distance from 0. Hence |-5| = 5."
  };
}


// ============================================================================
// ENGLISH LANGUAGE ARTS GENERATORS (STRICT 7TH GRADE STANDARDS)
// ============================================================================
const ENGLISH_GENERATORS = {};

// --- Category A: Writing Strategies ---

ENGLISH_GENERATORS["Organizing writing"] = () => {
  const branch = randomRange(1, 3);
  if (branch === 1) {
    const listOptions = [
      {
        broad: "Architecture of Medieval Structures",
        mid: "History of European Castles",
        narrow: "The Drawbridge Mechanics of Warwick Castle",
        correct: "Architecture of Medieval Structures, History of European Castles, The Drawbridge Mechanics of Warwick Castle",
        seq: "1. History of European Castles<br>2. Architecture of Medieval Structures<br>3. The Drawbridge Mechanics of Warwick Castle",
        ansSeq: "2, 1, 3"
      },
      {
        broad: "Vertebrate Biology",
        mid: "Mammalian Muscle Anatomy",
        narrow: "Feline Retractable Claw Mechanisms",
        correct: "Vertebrate Biology, Mammalian Muscle Anatomy, Feline Retractable Claw Mechanisms",
        seq: "1. Mammalian Muscle Anatomy<br>2. Vertebrate Biology<br>3. Feline Retractable Claw Mechanisms",
        ansSeq: "2, 1, 3"
      },
      {
        broad: "Atmospheric Science",
        mid: "Severe Weather Phenomena",
        narrow: "Tornado Wind Velocity Calculations",
        correct: "Atmospheric Science, Severe Weather Phenomena, Tornado Wind Velocity Calculations",
        seq: "1. Severe Weather Phenomena<br>2. Atmospheric Science<br>3. Tornado Wind Velocity Calculations",
        ansSeq: "2, 1, 3"
      }
    ];
    const item = randomChoice(listOptions);
    return {
      question: `Choose the correct sequence to order these topics from the **broadest** to the **narrowest**:<br>
      ${item.seq}`,
      choices: ["2, 1, 3", "1, 2, 3", "3, 1, 2", "2, 3, 1"],
      answer: item.ansSeq,
      explanation: `"${item.broad}" is the broadest scientific classification. "${item.mid}" fits inside it, and "${item.narrow}" is a highly specific, narrow detail within that mid category.`
    };
  } else if (branch === 2) {
    const topicSentenceOptions = [
      {
        desc: "the impact of plastic pollution on marine turtles",
        correct: "Plastic debris in the ocean poses a severe, life-threatening hazard to sea turtle populations.",
        bad: [
          "Sea turtles are marine reptiles that inhabit tropical oceans.",
          "Recycling plastic soda bottles can reduce landfill garbage.",
          "Biologists have studied nesting behavior on beaches for decades."
        ]
      },
      {
        desc: "the ecological benefits of urban forest reserves",
        correct: "Urban forest reserves improve local biodiversity and lower neighborhood summer temperatures.",
        bad: [
          "Many families enjoy visiting public parks for weekend picnics.",
          "Reforestation projects are heavily funded by international coalitions.",
          "Deforestation in tropical areas is a major contributor to global climate change."
        ]
      }
    ];
    const item = randomChoice(topicSentenceOptions);
    return {
      question: `Which topic sentence best introduces a paragraph describing **${item.desc}**?`,
      choices: [item.correct, item.bad[0], item.bad[1], item.bad[2]],
      answer: item.correct,
      explanation: `A topic sentence must summarize the main point of the paragraph. Since the focus is ${item.desc}, the correct option is the only sentence introducing both core components.`
    };
  } else {
    const paragraphs = [
      {
        text: "(1) Solar energy is a clean, renewable power source that is growing in popularity. (2) Solar panels capture sunlight and convert it directly into electricity. (3) Wind turbines also generate clean energy by capturing moving air currents. (4) By using solar power, homeowners can significantly decrease their monthly utility bills.",
        wrong: "Sentence 3",
        exp: "The paragraph focuses strictly on solar energy. Sentence 3 introduces wind turbines, which departs from the main topic and disrupts the paragraph's unity."
      },
      {
        text: "(1) Honeybees are crucial pollinators that support the growth of many crops and wildflowers. (2) As they gather nectar, pollen grains stick to their bodies and transfer between blossoms. (3) Yellowjacket wasps, which are often aggressive, build paper nests underground. (4) Without honeybee pollination, global food supplies would face severe disruptions.",
        wrong: "Sentence 3",
        exp: "The paragraph centers on honeybee pollination. Sentence 3 introduces yellowjacket wasps and their nests, which is unrelated to pollination utility."
      }
    ];
    const item = randomChoice(paragraphs);
    return {
      question: `Read the paragraph below:<br>
      ${item.text}<br><br>
      Which sentence **does not belong** in this paragraph?`,
      choices: ["Sentence 3", "Sentence 1", "Sentence 2", "Sentence 4"],
      answer: item.wrong,
      explanation: item.exp
    };
  }
};

ENGLISH_GENERATORS["Developing and supporting arguments"] = () => {
  const branch = randomRange(1, 3);
  if (branch === 1) {
    const opinions = [
      {
        novel: "The Great Gatsby",
        correct: "F. Scott Fitzgerald's novel The Great Gatsby is the most beautifully written American book.",
        facts: [
          "The Great Gatsby was published by Charles Scribner's Sons in April 1925.",
          "The story of The Great Gatsby is narrated by the character Nick Carraway.",
          "The novel is set during the Roaring Twenties on Long Island."
        ]
      },
      {
        novel: "Moby Dick",
        correct: "Herman Melville's Moby Dick is the most tedious classic novel ever written.",
        facts: [
          "Moby Dick tells the story of Captain Ahab's quest to hunt the white whale.",
          "The narrator of Moby Dick opens the novel with the line 'Call me Ishmael.'",
          "Moby Dick was first published in the year 1851."
        ]
      },
      {
        novel: "Frankenstein",
        correct: "Mary Shelley's Frankenstein is the absolute best science fiction story ever conceived.",
        facts: [
          "Frankenstein was written by Mary Shelley during a summer trip in Switzerland.",
          "In the story, Victor Frankenstein creates a living creature from scavenged parts.",
          "The novel Frankenstein utilizes an epistolary format involving ship letters."
        ]
      }
    ];
    const item = randomChoice(opinions);
    return {
      question: `Which of the following statements about **${item.novel}** is an **opinion** rather than an objective fact?`,
      choices: [item.correct, item.facts[0], item.facts[1], item.facts[2]],
      answer: item.correct,
      explanation: "A statement using subjective descriptions like 'most beautifully written' or 'absolute best' represents a personal value judgment (opinion). The other statements are verifiable facts."
    };
  } else if (branch === 2) {
    const claims = [
      {
        claim: "Schools should implement daily recess for middle school students to improve academic performance.",
        correct: "A study published by the American Academy of Pediatrics showing that physical breaks increase student focus and cognitive performance.",
        bad: [
          "A survey showing that 95% of middle school students report enjoying outdoor playtime.",
          "An editorial article written by a local parent arguing that children sit too much during the day.",
          "Historical records showing that recess was common in the nineteenth century."
        ]
      },
      {
        claim: "Offering free nutritious school breakfasts increases morning attendance rates.",
        correct: "Data showing a 15% increase in attendance at districts that implemented a free universal breakfast program.",
        bad: [
          "An interview with a student saying they think waffles are the best breakfast food.",
          "A pamphlet detailing the ingredients used to bake organic whole-wheat muffins.",
          "A theoretical paper discussing the psychological importance of three meals a day."
        ]
      }
    ];
    const item = randomChoice(claims);
    return {
      question: `Claim: **${item.claim}**<br>
      Which of the following serves as the **strongest evidence** to support this claim?`,
      choices: [item.correct, item.bad[0], item.bad[1], item.bad[2]],
      answer: item.correct,
      explanation: "The strongest evidence is objective, scientific research or numerical data from a reputable source linking the intervention directly to the target goal."
    };
  } else {
    const fallacies = [
      {
        text: "If we let students choose their own seats in the cafeteria, they will start skipping classes, which will lead to high dropout rates and school closures.",
        ans: "Slippery Slope",
        exp: "A Slippery Slope fallacy occurs when an arguer claims a small step leads to a chain of drastic, unrelated negative events without logical links."
      },
      {
        text: "My opponent argues that we should invest in public transit, but he has a terrible driving record, so we cannot trust his ideas.",
        ans: "Ad Hominem",
        exp: "An Ad Hominem fallacy attacks the opponent's character or personal background instead of refuting their logical argument."
      },
      {
        text: "You should upgrade to the new smartphone model immediately because millions of teenagers nationwide are buying it.",
        ans: "Bandwagon Appeal",
        exp: "A Bandwagon Appeal urges compliance based solely on popularity or the fact that many other people are doing it."
      }
    ];
    const item = randomChoice(fallacies);
    return {
      question: `Identify the logical fallacy in the statement: *"${item.text}"*`,
      choices: ["Slippery Slope", "Ad Hominem", "Bandwagon Appeal", "Circular Reasoning"],
      answer: item.ans,
      explanation: item.exp
    };
  }
};

ENGLISH_GENERATORS["Craft and style"] = () => {
  const branch = randomRange(1, 2);
  if (branch === 1) {
    const persons = [
      {
        correct: "The ancient floorboards groaned and protested under the weight of the heavy oak desk.",
        bad: [
          "The wind was as cold as ice as we walked home from school.",
          "The computer screen flickered bright blue, illuminating the dark room.",
          "Our teacher's voice was thunder when he called the class to order."
        ],
        exp: "Groaning and protesting are human behaviors attributed to the floorboards."
      },
      {
        correct: "The old oak tree stretched its leafy arms toward the golden morning sun.",
        bad: [
          "The grass looked green like a newly painted canvas.",
          "Heavy raindrops fell fast, drumming a steady rhythm on the tin roof.",
          "The lightning bolt was a brilliant spear slicing the pitch-black sky."
        ],
        exp: "Stretching arms is a human action attributed to the tree branches."
      }
    ];
    const item = randomChoice(persons);
    return {
      question: `Which sentence is an example of **personification**?`,
      choices: [item.correct, item.bad[0], item.bad[1], item.bad[2]],
      answer: item.correct,
      explanation: `Personification attributes human qualities or actions to non-human things. ${item.exp}`
    };
  } else {
    const verbs = [
      {
        sent: "The detective **went** into the darkened room to search for clues.",
        ans: "slipped",
        bad: ["walked", "transferred", "entered"],
        exp: "'Slipped' implies stealth, quiet movement, and caution, which fits a detective searching a crime scene."
      },
      {
        sent: "The champion athlete **ran** past the finish line to secure a gold medal.",
        ans: "sprinted",
        bad: ["moved", "advanced", "journeyed"],
        exp: "'Sprinted' describes running at top speed for a short distance, highlighting the urgency and athleticism of the finish."
      },
      {
        sent: "The morning sun **shone** through the mountain mist, heating the valley.",
        ans: "beamed",
        bad: ["glowed", "flickered", "glimmered"],
        exp: "'Beamed' denotes emitting light strongly and warmly, which matches the sun starting to heat a valley."
      }
    ];
    const item = randomChoice(verbs);
    return {
      question: `Which verb serves as the **strongest, most descriptive replacement** for the bolded verb in the sentence:<br>
      "${item.sent}"`,
      choices: [item.ans, item.bad[0], item.bad[1], item.bad[2]],
      answer: item.ans,
      explanation: item.exp
    };
  }
};

ENGLISH_GENERATORS["Identifying text evidence"] = () => {
  const branch = randomRange(1, 2);
  if (branch === 1) {
    return {
      question: `Read the passage excerpt below:<br>
      *"Deep-sea hydrothermal vents are unique ecosystems found on the ocean floor. Unlike surface ecosystems that rely on sunlight for energy, these vent communities rely on chemosynthesis. Bacteria consume toxic chemicals, such as hydrogen sulfide, spewed from the vents and convert them into organic energy. These bacteria form the base of a food chain that supports giant tubeworms and specialized crabs."*<br><br>
      Which detail provides the **best evidence** that hydrothermal vent ecosystems do not rely on the sun?`,
      choices: [
        "Bacteria consume toxic chemicals, such as hydrogen sulfide, and convert them into organic energy.",
        "Deep-sea hydrothermal vents are unique ecosystems found on the ocean floor.",
        "These bacteria form the base of a food chain.",
        "Giant tubeworms and specialized crabs live near the vents."
      ],
      answer: "Bacteria consume toxic chemicals, such as hydrogen sulfide, and convert them into organic energy.",
      explanation: "This detail explains chemosynthesis (chemical energy creation), providing the direct evidence of life working without sunlight."
    };
  } else {
    return {
      question: `Read the passage excerpt below:<br>
      *"The old house stood at the end of the lane, its dark windows staring blankly like hollow eyes. A loose shutter banged rhythmically against the peeling paint of the exterior wall. Inside, a layer of thick dust covered the heavy furniture, and the air was cold and stale. Not a single footprint disturbed the grey carpet, leaving the silence of decades unbroken."*<br><br>
      Which detail provides the **best evidence** that the house has been unoccupied for a very long period of time?`,
      choices: [
        "Not a single footprint disturbed the grey carpet, leaving the silence of decades unbroken.",
        "The old house stood at the end of the lane.",
        "A loose shutter banged rhythmically against the exterior wall.",
        "Inside, a layer of thick dust covered the heavy furniture."
      ],
      answer: "Not a single footprint disturbed the grey carpet, leaving the silence of decades unbroken.",
      explanation: "While dust indicates lack of cleaning, 'not a single footprint... silence of decades unbroken' directly and strongly proves zero human presence for decades."
    };
  }
};

ENGLISH_GENERATORS["Writing clearly and concisely"] = () => {
  const options = [
    {
      sent: "The weather forecast predicted clear skies all day; ________, we brought umbrellas just in case it rained.",
      ans: "nevertheless",
      bad: ["furthermore", "consequently", "meanwhile"],
      exp: "'Nevertheless' indicates contrast (despite the clear sky forecast, we took umbrellas)."
    },
    {
      sent: "The scientific lab equipment was extremely fragile; ________, students were required to wear safety gloves.",
      ans: "consequently",
      bad: ["nevertheless", "meanwhile", "furthermore"],
      exp: "'Consequently' indicates result or cause-and-effect (since it was fragile, safety rules were enforced)."
    },
    {
      sent: "The museum contains ancient Roman sculptures; ________, it houses a vast collection of Renaissance paintings.",
      ans: "furthermore",
      bad: ["however", "otherwise", "instead"],
      exp: "'Furthermore' introduces additional supporting information (adding Renaissance art to the Roman sculptures)."
    }
  ];
  const item = randomChoice(options);
  return {
    question: `Choose the conjunctive adverb that best completes the sentence:<br>
    *"${item.sent}"*`,
    choices: [item.ans, item.bad[0], item.bad[1], item.bad[2]],
    answer: item.ans,
    explanation: item.exp
  };
};

ENGLISH_GENERATORS["Editing and revising"] = () => {
  const branch = randomRange(1, 2);
  if (branch === 1) {
    const pairs = [
      {
        sent1: "The new school safety regulations will **affect** all students.",
        bad1: "The bright sun had a positive **affect** on our mood.",
        bad2: "We need to study the long-term **affect** of the climate change.",
        bad3: "I hope this change does not **effect** my grade point average.",
        ans: "The new school safety regulations will **affect** all students.",
        exp: "'Affect' is a verb meaning to influence. 'Effect' is a noun meaning the result. The first sentence correctly uses 'affect' as a verb."
      },
      {
        sent1: "The **principal** rule of chess is to protect your king.",
        bad1: "Our school **principle** announced the new assembly schedule.",
        bad2: "She is a person who lives by strong moral **principals**.",
        bad3: "We must review the **principles** office rules.",
        ans: "The **principal** rule of chess is to protect your king.",
        exp: "'Principal' means main or chief (or a school head). 'Principle' means a fundamental truth or moral rule. The first sentence correctly uses 'principal' to mean 'main'."
      }
    ];
    const item = randomChoice(pairs);
    return {
      question: `Which sentence uses the bolded words correctly?`,
      choices: [item.sent1, item.bad1, item.bad2, item.bad3],
      answer: item.sent1,
      explanation: item.exp
    };
  } else {
    const redundantTexts = [
      {
        orig: "At this point in time, we should combine the two groups together to make one single team.",
        correct: "We should combine the two groups to make one team.",
        bad: [
          "Currently, at this point in time, we must combine the groups together to make one team.",
          "We should combine the two groups together into one single team.",
          "At this time, we ought to combine the groups together into a single team."
        ],
        exp: "'Combine... together' and 'one single' contain redundancies. Simplifying to 'combine' and 'one team' keeps the same meaning concisely."
      },
      {
        orig: "In my personal opinion, I believe that the new innovations will succeed.",
        correct: "I believe the innovations will succeed.",
        bad: [
          "In my personal opinion, I believe the innovations will succeed.",
          "I think in my opinion that the new innovations will succeed.",
          "Personally, I believe that new innovations will succeed."
        ],
        exp: "'Personal opinion' is redundant (opinions are personal). 'New innovations' is redundant (innovations are inherently new)."
      }
    ];
    const item = randomChoice(redundantTexts);
    return {
      question: `Which revision best removes wordiness and redundancy from the following sentence?<br>
      *"${item.orig}"*`,
      choices: [item.correct, item.bad[0], item.bad[1], item.bad[2]],
      answer: item.correct,
      explanation: item.exp
    };
  }
};

ENGLISH_GENERATORS["Research skills"] = () => {
  const branch = randomRange(1, 3);
  if (branch === 1) {
    const biases = [
      {
        correct: "City Council Votes 5-4 to Approve New Downtown Parking Structure",
        bad: [
          "City Council Wastes Taxpayer Money on Unnecessary Parking Garage",
          "City Council Makes Progressive Step Forward with Parking Infrastructure",
          "Out-of-Touch Council Members Narrowly Approve Garage Plan"
        ],
        exp: "This headline uses neutral language reporting facts (vote count). Others use loaded modifiers ('wastes', 'progressive step', 'out-of-touch')."
      },
      {
        correct: "Congress Approves Adjusted Tax Law After Five Days of Debate",
        bad: [
          "Congress Pushes Through Unfair Tax Act Under Cover of Night",
          "Congress Passes Historic and Wonderful Tax Relief Legislation",
          "Stubborn Lawmakers Finally Agree on Long Overdue Tax Code"
        ],
        exp: "It uses objective nouns/verbs to describe legislative timeline, avoiding subjective loaded words."
      }
    ];
    const item = randomChoice(biases);
    return {
      question: `Which headline exhibits the **least amount of bias**?`,
      choices: [item.correct, item.bad[0], item.bad[1], item.bad[2]],
      answer: item.correct,
      explanation: item.exp
    };
  } else if (branch === 2) {
    const citations = [
      {
        auth: "Arthur Miller",
        page: "45",
        ans: "(Miller 45)",
        bad: ["(Miller, p. 45)", "(Miller, 45)", "Miller (p. 45)"]
      },
      {
        auth: "Harper Lee",
        page: "12",
        ans: "(Lee 12)",
        bad: ["(Lee, p. 12)", "(Lee, 12)", "Lee (p. 12)"]
      }
    ];
    const item = randomChoice(citations);
    return {
      question: `In MLA 8th/9th edition format, what is the correct format for an in-text citation from page ${item.page} of a book by ${item.auth}?`,
      choices: [item.ans, item.bad[0], item.bad[1], item.bad[2]],
      answer: item.ans,
      explanation: "MLA in-text citations require the author's last name and page number, separated only by a space, without commas, 'p.', or 'page' notation: (Author Page)."
    };
  } else {
    return {
      question: `Which of the following serves as the correct citation structure for a Works Cited book entry in MLA format?`,
      choices: [
        "Author Last, First. Title of Book. Publisher, Year.",
        "Author First Last. Title of Book. Publisher: Year.",
        "Title of Book. Author Last, First, Publisher, Year.",
        "Publisher. Author Last, First. Title of Book, Year."
      ],
      answer: "Author Last, First. Title of Book. Publisher, Year.",
      explanation: "The standard MLA citation structure for a printed book is: Author Last, First Name. Book Title (italicized). Publisher, Publication Year."
    };
  }
};


// --- Category B: Vocabulary ---

ENGLISH_GENERATORS["Prefixes and suffixes"] = () => {
  const prefixQ = [
    {
      word: "subterranean",
      q: "Based on your knowledge of prefixes, what is the meaning of the word **subterranean**?",
      ans: "Underground or below the earth's surface",
      bad: ["Above the clouds or atmosphere", "Relating to warm ocean currents", "Relating to fast transportation"],
      exp: "The prefix 'sub-' means under/below. 'Terra' means earth."
    },
    {
      word: "meaningless",
      q: "What does the suffix **-less** indicate in words like *meaningless* or *painless*?",
      ans: "without or lacking something",
      bad: ["full of something", "tending to cause", "study of a subject"],
      exp: "The suffix '-less' means without (e.g. painless means without pain)."
    },
    {
      word: "preview",
      q: "What does the prefix **pre-** mean in words like *preview*, *preheat*, and *precaution*?",
      ans: "before or in advance",
      bad: ["again or backward", "against or opposite", "under or below"],
      exp: "The prefix 'pre-' means before (preview means to view before, preheat means heat before)."
    }
  ];
  const item = randomChoice(prefixQ);
  return {
    question: item.q,
    choices: [item.ans, item.bad[0], item.bad[1], item.bad[2]],
    answer: item.ans,
    explanation: item.exp
  };
};

ENGLISH_GENERATORS["Greek and Latin roots"] = () => {
  const roots = [
    {
      root: "spect",
      q: "The root **'spect'** comes from Latin. What does this root mean in words like *inspect*, *spectator*, and *spectacle*?",
      ans: "to look or see",
      bad: ["to hear", "to speak", "to write"],
      exp: "Latin 'spect' means to look (inspect is to look closely, spectator is a viewer)."
    },
    {
      root: "aud",
      q: "The root **'aud'** comes from Latin. What does this root mean in words like *audible*, *audience*, and *audition*?",
      ans: "to hear",
      bad: ["to see", "to write", "to build"],
      exp: "Latin 'aud' relates to hearing. Audible means can be heard."
    },
    {
      root: "dict",
      q: "The root **'dict'** comes from Latin. What does it mean in words like *dictate*, *contradict*, and *prediction*?",
      ans: "to speak or say",
      bad: ["to write", "to view", "to run"],
      exp: "Latin 'dict' means to speak/say (dictate is to speak words for another to write)."
    },
    {
      root: "chron",
      q: "The root **'chron'** comes from Greek. What does it mean in words like *chronological*, *synchronize*, and *chronic*?",
      ans: "time",
      bad: ["space", "sound", "color"],
      exp: "Greek 'chron' means time (chronological is in order of time)."
    }
  ];
  const item = randomChoice(roots);
  return {
    question: item.q,
    choices: [item.ans, item.bad[0], item.bad[1], item.bad[2]],
    answer: item.ans,
    explanation: item.exp
  };
};

ENGLISH_GENERATORS["Synonyms and antonyms"] = () => {
  const items = [
    {
      word: "adversity",
      q: `Which word is a **synonym** for the word **adversity** as used in the sentence:<br> *"Through hard work, she overcame adversity to graduate at the top of her class."*`,
      ans: "hardship",
      bad: ["prosperity", "fortune", "kindness"],
      exp: "'Adversity' means difficulties or misfortune."
    },
    {
      word: "benevolent",
      q: "Which word is the **antonym** for **benevolent**?",
      ans: "malevolent",
      bad: ["kind", "generous", "thoughtful"],
      exp: "'Benevolent' means well-meaning and kindly. Its antonym is 'malevolent' (wishing evil to others)."
    },
    {
      word: "meticulous",
      q: `Which word is a **synonym** for **meticulous** in the sentence:<br> *"The artist was meticulous, painting each tiny leaf with extreme care."*`,
      ans: "thorough",
      bad: ["careless", "hasty", "indifferent"],
      exp: "'Meticulous' means showing great attention to detail; very careful and precise."
    }
  ];
  const item = randomChoice(items);
  return {
    question: item.q,
    choices: [item.ans, item.bad[0], item.bad[1], item.bad[2]],
    answer: item.ans,
    explanation: item.exp
  };
};

ENGLISH_GENERATORS["Homophones"] = () => {
  const options = [
    {
      sent: "The students left ________ backpacks over ________ near the library entrance.",
      ans: "their, there",
      bad: ["there, their", "they're, there", "their, they're"],
      exp: "'Their' is possessive; 'there' is location."
    },
    {
      sent: "The puppy wagged ________ tail because ________ excited to go for a run.",
      ans: "its, it's",
      bad: ["it's, its", "its, its", "it's, it's"],
      exp: "'Its' is singular possessive; 'it's' is the contraction of 'it is'."
    },
    {
      sent: "We must ask the school ________ what the core ________ of safety are.",
      ans: "principal, principles",
      bad: ["principle, principals", "principal, principals", "principle, principles"],
      exp: "School head is the 'principal'. Rules or truths are 'principles'."
    }
  ];
  const item = randomChoice(options);
  return {
    question: `Choose the correct homophones to complete the sentence:<br>
    *"${item.sent}"*`,
    choices: [item.ans, item.bad[0], item.bad[1], item.bad[2]],
    answer: item.ans,
    explanation: item.exp
  };
};

ENGLISH_GENERATORS["Idioms and adages"] = () => {
  const items = [
    {
      idiom: "burn the midnight oil",
      ans: "To work or study late into the night",
      bad: ["To waste resources foolishly", "To create a fire hazard", "To sleep early before an exam"],
      exp: "This refers to the historical practice of burning oil lamps to study or work late."
    },
    {
      idiom: "barking up the wrong tree",
      ans: "Pursuing a mistaken line of thought or course of action",
      bad: ["Training a hunting dog incorrectly", "Making loud noises in public", "Climbing a dangerous tree"],
      exp: "It comes from hunting dogs barking at a tree where the prey is no longer present."
    },
    {
      idiom: "bite the bullet",
      ans: "To face a difficult situation with courage and fortitude",
      bad: ["To act aggressively in a debate", "To make a foolish mistake", "To taste something metallic"],
      exp: "Historically, soldiers bit a lead bullet to cope with pain during surgery without anesthesia."
    }
  ];
  const item = randomChoice(items);
  return {
    question: `What is the meaning of the idiom **"${item.idiom}"**?`,
    choices: [item.ans, item.bad[0], item.bad[1], item.bad[2]],
    answer: item.ans,
    explanation: item.exp
  };
};

ENGLISH_GENERATORS["Word choice and usage"] = () => {
  const options = [
    {
      word1: "thrifty",
      word2: "stingy",
      ans: "Both words describe saving money, but 'thrifty' has a positive connotation (wise saving) while 'stingy' is negative (greedy/unkind).",
      bad: [
        "Both words describe spending too much money, but 'stingy' has a positive connotation.",
        "The two words are antonyms and describe opposite spending habits.",
        "There is no difference in connotation between these words."
      ]
    },
    {
      word1: "proud",
      word2: "arrogant",
      ans: "Both describe high self-regard, but 'proud' is positive (earned self-satisfaction) while 'arrogant' is negative (overbearing pride).",
      bad: [
        "Both describe humble behaviors, but 'arrogant' is positive.",
        "They are antonyms and describe opposite self-worth values.",
        "There is no connotation difference between the two terms."
      ]
    }
  ];
  const item = randomChoice(options);
  return {
    question: `Compare the connotations of the words **${item.word1}** and **${item.word2}**. Which statement is correct?`,
    choices: [item.ans, item.bad[0], item.bad[1], item.bad[2]],
    answer: item.ans,
    explanation: "Connotation refers to the emotional baggage or feeling associated with a word beyond its literal dictionary definition."
  };
};

ENGLISH_GENERATORS["Analogies & Context clues"] = () => {
  const branch = randomRange(1, 2);
  if (branch === 1) {
    const analogies = [
      {
        q: "Scales : Fish :: Feathers : ________",
        ans: "Bird",
        bad: ["Cat", "Reptile", "Gill"],
        exp: "Structural covering: fish are covered in scales; birds are covered in feathers."
      },
      {
        q: "Glove : Hand :: Shoe : ________",
        ans: "Foot",
        bad: ["Sock", "Leg", "Lace"],
        exp: "Protective wear: a glove fits on a hand; a shoe fits on a foot."
      }
    ];
    const item = randomChoice(analogies);
    return {
      question: `Complete the analogy:<br>
      **${item.q}**`,
      choices: [item.ans, item.bad[0], item.bad[1], item.bad[2]],
      answer: item.ans,
      explanation: item.exp
    };
  } else {
    const clues = [
      {
        sent: "Unlike his quiet, introverted brother, Leo was **gregarious**, always seeking out large parties and striking up conversations with strangers.",
        ans: "social and outgoing",
        bad: ["rude and loud", "studious and serious", "nervous and shy"],
        exp: "Leo is contrasted with his 'quiet, introverted' brother and likes parties and talking to strangers."
      },
      {
        sent: "The angry customer was difficult to **placate**, rejecting all discounts and demands for refunds from the store manager.",
        ans: "pacify or calm down",
        bad: ["identify", "accuse or blame", "employ"],
        exp: "Since he rejected refunds and discounts, he remained angry and difficult to pacify."
      }
    ];
    const item = randomChoice(clues);
    return {
      question: `Use context clues to determine the meaning of the bolded word in the sentence:<br>
      *"${item.sent}"*`,
      choices: [item.ans, item.bad[0], item.bad[1], item.bad[2]],
      answer: item.ans,
      explanation: item.exp
    };
  }
};

ENGLISH_GENERATORS["Domain-specific vocabulary & Reference skills"] = () => {
  const branch = randomRange(1, 3);
  if (branch === 1) {
    const wordList = [
      {
        word: "glacier",
        ans: "get - goal",
        bad: ["glad - glove", "gale - gear", "goat - grey"],
        exp: "Alphabetically, 'glacier' (g-l-a) falls between 'get' (g-e-t) and 'goal' (g-o-a)."
      },
      {
        word: "fossil",
        ans: "focus - found",
        bad: ["fact - fly", "foam - force", "fright - full"],
        exp: "Alphabetically, 'fossil' (f-o-s) falls between 'focus' (f-o-c) and 'found' (f-o-u)."
      }
    ];
    const item = randomChoice(wordList);
    return {
      question: `A student is looking up the word **"${item.word}"** in a dictionary. Which set of guide words at the top of the page would contain this word?`,
      choices: [item.ans, item.bad[0], item.bad[1], item.bad[2]],
      answer: item.ans,
      explanation: item.exp
    };
  } else if (branch === 2) {
    return {
      question: `In a thesaurus, which entry would be listed as a direct synonym for the verb **procrastinate**?`,
      choices: ["postpone", "accomplish", "accelerate", "decide"],
      answer: "postpone",
      explanation: "'Procrastinate' means to delay or put off action. Therefore, 'postpone' is its synonym."
    };
  } else {
    return {
      question: `Which of the following word lists is in correct **alphabetical order**?`,
      choices: [
        "precede, precocious, precursor, predecessor",
        "precursor, precede, precocious, predecessor",
        "precede, precursor, precocious, predecessor",
        "predecessor, precede, precocious, precursor"
      ],
      answer: "precede, precocious, precursor, predecessor",
      explanation: "Sorting by letter: pre-c-e, pre-c-o, pre-c-u, pre-d. This matches the first option."
    };
  }
};


// --- Category C: Grammar and Mechanics ---

ENGLISH_GENERATORS["Spelling"] = () => {
  const spellings = [
    {
      word: "definitely",
      bad: ["definately", "definitly", "deffinitely"],
      exp: "Definitely contains the root 'finite' and the adverb suffix '-ly'."
    },
    {
      word: "separately",
      bad: ["seperately", "separatly", "sepperately"],
      exp: "Remember there is 'a rat' in separately: s-e-p-a-r-a-t-e-l-y."
    },
    {
      word: "necessary",
      bad: ["neccessary", "necesary", "neccesary"],
      exp: "Necessary is spelled with one 'c' and two 's's (like one collar and two sleeves)."
    }
  ];
  const item = randomChoice(spellings);
  return {
    question: `Identify the correctly spelled word from the options:`,
    choices: [item.word, item.bad[0], item.bad[1], item.bad[2]],
    answer: item.word,
    explanation: item.exp
  };
};

ENGLISH_GENERATORS["Sentences, fragments, and run-ons"] = () => {
  const branch = randomRange(1, 3);
  if (branch === 1) {
    const frags = [
      {
        txt: "Although she practiced her piano solo every day for three hours.",
        exp: "Starts with the subordinating conjunction 'Although', making it a dependent clause without a main clause."
      },
      {
        txt: "Running down the street as fast as possible to catch the school bus.",
        exp: "Lacks a main subject telling *who* was running."
      }
    ];
    const item = randomChoice(frags);
    return {
      question: `What type of sentence error is present in this group of words?<br>
      *"${item.txt}"*`,
      choices: ["Sentence Fragment", "Run-on Sentence", "Comma Splice", "None (Complete Sentence)"],
      answer: "Sentence Fragment",
      explanation: item.exp
    };
  } else if (branch === 2) {
    const types = [
      {
        txt: "The students finished their science experiments, and they began writing their final reports.",
        ans: "Compound",
        exp: "Two independent clauses joined by a coordinating conjunction (and)."
      },
      {
        txt: "When the school bell rang, the students walked quietly into their classrooms.",
        ans: "Complex",
        exp: "Contains a dependent clause ('When the school bell rang') and an independent clause."
      }
    ];
    const item = randomChoice(types);
    return {
      question: `Identify the sentence type:<br>
      *"${item.txt}"*`,
      choices: ["Compound", "Simple", "Complex", "Compound-Complex"],
      answer: item.ans,
      explanation: item.exp
    };
  } else {
    const clauses = [
      {
        txt: "We will go to the park after the rain stops.",
        ans: "after the rain stops",
        bad: ["We will go", "We will go to the park", "the rain stops"],
        exp: "Starts with subordinating 'after' and cannot stand alone."
      },
      {
        txt: "Because he studied hard, Arthur passed his test.",
        ans: "Because he studied hard",
        bad: ["Arthur passed", "Arthur passed his test", "he studied hard"],
        exp: "Starts with subordinating 'Because' and cannot stand alone."
      }
    ];
    const item = randomChoice(clauses);
    return {
      question: `Identify the **dependent clause** in the sentence:<br>
      *"${item.txt}"*`,
      choices: [item.ans, item.bad[0], item.bad[1], item.bad[2]],
      answer: item.ans,
      explanation: item.exp
    };
  }
};

ENGLISH_GENERATORS["Nouns, Pronouns, and Antecedents"] = () => {
  const branch = randomRange(1, 2);
  if (branch === 1) {
    const pronounAgreements = [
      {
        sent: "Neither of the girls brought ________ permission slip for the field trip.",
        ans: "her",
        bad: ["their", "hers", "they're"],
        exp: "'Neither' is a singular indefinite pronoun, requiring the singular possessive 'her'."
      },
      {
        sent: "Each of the boys completed ________ homework assignment early.",
        ans: "his",
        bad: ["their", "he's", "them"],
        exp: "'Each' is a singular indefinite pronoun, requiring the singular possessive 'his'."
      }
    ];
    const item = randomChoice(pronounAgreements);
    return {
      question: `Choose the correct pronoun to complete the sentence:<br>
      *"${item.sent}"*`,
      choices: [item.ans, item.bad[0], item.bad[1], item.bad[2]],
      answer: item.ans,
      explanation: item.exp
    };
  } else {
    return {
      question: `Which sentence contains a **vague pronoun reference**?`,
      choices: [
        "When Jessica and her mother went shopping, she bought a new pair of shoes.",
        "When Jessica went shopping with her mother, Jessica bought a new pair of shoes.",
        "Jessica's mother bought a new pair of shoes when they went shopping.",
        "Jessica bought a new pair of shoes during her shopping trip with her mother."
      ],
      answer: "When Jessica and her mother went shopping, she bought a new pair of shoes.",
      explanation: "The pronoun 'she' is ambiguous; it is unclear whether it refers to Jessica or her mother."
    };
  }
};

ENGLISH_GENERATORS["Verb types, Subject-verb agreement, and Verb tense"] = () => {
  const branch = randomRange(1, 3);
  if (branch === 1) {
    return {
      question: `Choose the verb that correctly completes the sentence:<br>
      *"Either the class president or the student council members ________ the meeting."*`,
      choices: ["lead", "leads", "leading", "leader"],
      answer: "lead",
      explanation: "With 'either/or', the verb agrees with the closer subject ('student council members', which is plural, so it takes 'lead')."
    };
  } else if (branch === 2) {
    return {
      question: `Identify the verb tense used in the sentence:<br>
      *"By tomorrow morning, they will have completed the project."*`,
      choices: ["Future perfect", "Future progressive", "Simple future", "Present perfect"],
      answer: "Future perfect",
      explanation: "Future perfect ('will have completed') denotes actions completed before a future time."
    };
  } else {
    return {
      question: `Which of the following sentences contains a **transitive verb**?`,
      choices: [
        "The chef prepared a delicious three-course meal.",
        "The children slept soundly throughout the night.",
        "The train arrived late at the platform.",
        "The flowers grew rapidly in the greenhouse."
      ],
      answer: "The chef prepared a delicious three-course meal.",
      explanation: "Transitive verbs ('prepared') require a direct object ('meal') to receive the action."
    };
  }
};

ENGLISH_GENERATORS["Adjectives, Adverbs, Prepositions, Objects, and Conjunctions"] = () => {
  const branch = randomRange(1, 2);
  if (branch === 1) {
    return {
      question: `Identify the **indirect object** in the sentence:<br>
      *"My uncle sent my sister a postcard from Paris."*`,
      choices: ["my sister", "a postcard", "uncle", "Paris"],
      answer: "my sister",
      explanation: "Direct object is 'postcard'; indirect object is the recipient 'my sister'."
    };
  } else {
    return {
      question: `Identify the correlative conjunctions in the sentence:<br>
      *"Not only did she win the science fair, but she also broke the school track record."*`,
      choices: [
        "Not only... but also",
        "did... did she",
        "win... broke",
        "she... she also"
      ],
      answer: "Not only... but also",
      explanation: "Correlative conjunctions work in pairs (Not only... but also) to connect elements."
    };
  }
};

ENGLISH_GENERATORS["Contractions, Punctuation, Capitalization, and Formatting"] = () => {
  const branch = randomRange(1, 3);
  if (branch === 1) {
    return {
      question: `Which sentence is punctuated correctly?`,
      choices: [
        "Although she was tired, she completed her homework before going to bed.",
        "Although she was tired she completed her homework, before going to bed.",
        "Although she was tired; she completed her homework before going to bed.",
        "Although she was tired, she completed her homework, before going to bed."
      ],
      answer: "Although she was tired, she completed her homework before going to bed.",
      explanation: "An introductory dependent clause is followed by a comma, with no punctuation separating terminal prepositional phrases."
    };
  } else if (branch === 2) {
    return {
      question: `Which title is capitalized according to standard capitalization rules?`,
      choices: [
        "The Call of the Wild",
        "The Call Of The Wild",
        "the Call of the wild",
        "The Call of The Wild"
      ],
      answer: "The Call of the Wild",
      explanation: "Capitalize first, last, and principal words. Lowercase articles (the) and prepositions (of) inside titles."
    };
  } else {
    return {
      question: `Which sentence correctly formats dialogue?`,
      choices: [
        `"I am heading to the library now," said Arthur. "Do you want to come along?"`,
        `"I am heading to the library now" said Arthur, "do you want to come along?"`,
        `"I am heading to the library now." said Arthur, "Do you want to come along?"`,
        `"I am heading to the library now," said Arthur, "do you want to come along?"`
      ],
      answer: `"I am heading to the library now," said Arthur. "Do you want to come along?"`,
      explanation: "First dialogue tag ends with a comma inside quotation marks, followed by 'said Arthur.' and a new capital sentence."
    };
  }
};


// Main generation routing function for English Language Arts
function generateEnglishQuizQuestion(selectedTopics, difficulty = 'Medium') {
  if (!selectedTopics || selectedTopics.length === 0) {
    selectedTopics = [];
    Object.keys(ENGLISH_CURRICULUM).forEach(category => {
      selectedTopics = selectedTopics.concat(ENGLISH_CURRICULUM[category]);
    });
  }
  
  // Choose random sub-lesson
  const subLesson = randomChoice(selectedTopics);
  
  // Find which category this sub-lesson belongs to
  let topic = "Grammar and Mechanics";
  for (const category of Object.keys(ENGLISH_CURRICULUM)) {
    if (ENGLISH_CURRICULUM[category].includes(subLesson)) {
      topic = category;
      break;
    }
  }
  
  if (ENGLISH_GENERATORS[subLesson]) {
    try {
      const qData = ENGLISH_GENERATORS[subLesson](difficulty);
      return {
        topic,
        subLesson,
        ...qData
      };
    } catch (e) {
      console.error(`Error generating English question for sub-lesson: ${subLesson}`, e);
    }
  }
  
  // Fallback
  return {
    topic: "Grammar and Mechanics",
    subLesson: "Spelling",
    question: "Which of the following is spelled correctly?",
    choices: ["definitely", "definately", "definitly", "deffinitely"],
    answer: "definitely",
    explanation: "The correct spelling is 'definitely'."
  };
}

// Database initialization helper
function initializeQuestionDatabase() {
  if (localStorage.getItem('math-quizzer-questions')) {
    return JSON.parse(localStorage.getItem('math-quizzer-questions'));
  }
  
  const initialQuestions = [];
  
  // Seed Math questions (3 per topic)
  Object.keys(CURRICULUM).forEach(topic => {
    for (let i = 0; i < 3; i++) {
      try {
        const q = generateQuizQuestion([topic]);
        initialQuestions.push({
          id: `math-${Math.random().toString(36).substring(2, 9)}`,
          subject: "Math",
          topic: q.topic,
          subLesson: q.subLesson,
          question: q.question,
          choices: q.choices,
          answer: q.answer,
          explanation: q.explanation
        });
      } catch (e) {
        console.error("Error seeding Math question for", topic, e);
      }
    }
  });
  
  // Seed English questions (2 per sub-lesson)
  Object.keys(ENGLISH_CURRICULUM).forEach(category => {
    ENGLISH_CURRICULUM[category].forEach(subLesson => {
      for (let i = 0; i < 2; i++) {
        try {
          const q = generateEnglishQuizQuestion([subLesson]);
          initialQuestions.push({
            id: `eng-${Math.random().toString(36).substring(2, 9)}`,
            subject: "English",
            topic: q.topic,
            subLesson: q.subLesson,
            question: q.question,
            choices: q.choices,
            answer: q.answer,
            explanation: q.explanation
          });
        } catch (e) {
          console.error("Error seeding English question for", subLesson, e);
        }
      }
    });
  });
  
  localStorage.setItem('math-quizzer-questions', JSON.stringify(initialQuestions));
  return initialQuestions;
}
