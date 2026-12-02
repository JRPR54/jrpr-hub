const QUIZ_RE = /^## 🧪/m;
const AFTER_QUIZ_RE = /^(?:## FUENTES\b|\*Fuentes consultadas|\*Fin del Volumen|═{5,}|# GUÍA DEL LENGUAJE)/m;

export function parseVolumen(markdown) {
  const text = String(markdown || '').replace(/\r\n/g, '\n');
  const titleLine = text.match(/^#\s+(.+)$/m);
  const quizAt = text.search(QUIZ_RE);
  let lessonMd = (quizAt >= 0 ? text.slice(0, quizAt) : text).trim();
  let quizMd = quizAt >= 0 ? text.slice(quizAt) : '';
  const tailAt = quizMd.search(AFTER_QUIZ_RE);
  if (tailAt >= 0) {
    const tail = quizMd.slice(tailAt)
      .replace(/^═+\s*$/gm, '')
      .replace(/^# GUÍA DEL LENGUAJE[\s\S]*$/m, '')
      .trim();
    quizMd = quizMd.slice(0, tailAt);
    if (tail) lessonMd = `${lessonMd}\n\n${tail}`;
  }
  return {
    title: titleLine ? titleLine[1].trim() : 'Volumen',
    lessonMd,
    questions: parseQuestions(quizMd),
  };
}

export function parseQuestions(quizMd) {
  const chunks = String(quizMd || '').split(/\n(?=\*\*\d+\.\s*)/);
  const questions = [];
  for (const chunk of chunks) {
    const header = chunk.match(/^\*\*(\d+)\.\s*([^*]*)\*\*\s*([\s\S]*)$/);
    if (!header) continue;
    const n = Number(header[1]);
    const body = header[3].replace(/\n---\s*$/g, '').trim();
    const lines = body.split('\n');
    const options = [];
    let cutoff = lines.length;
    for (let i = 0; i < lines.length; i += 1) {
      const opt = lines[i].match(/^(?:[-*]\s*)?([A-Da-d])[).]\s+(.+)\s*$/);
      if (!opt) continue;
      if (!options.length) cutoff = i;
      options.push({ id: opt[1].toUpperCase(), text: opt[2].trim() });
    }
    const contiguous = options.length >= 2 && optionsAreABlock(lines, cutoff, options.length);
    const promptLines = (contiguous ? lines.slice(0, cutoff) : lines)
      .filter((line) => !/^_+\s*$/.test(line.trim()) && !/^-{3,}\s*$/.test(line.trim()))
      .map((line) => line.trim())
      .filter(Boolean);
    const label = header[2].replace(/[()]/g, '').trim();
    const prompt = [label && !/^selección múltiple|respuesta corta$/i.test(label) ? label : '', promptLines.join('\n')]
      .filter(Boolean)
      .join('\n')
      .replace(/^(selección múltiple|respuesta corta)\s*/i, '')
      .trim();
    questions.push({
      n,
      kind: contiguous ? 'mc' : 'corta',
      prompt,
      options: contiguous ? options : [],
    });
  }
  questions.sort((a, b) => a.n - b.n);
  return questions;
}

function optionsAreABlock(lines, start, count) {
  for (let i = 0; i < count; i += 1) {
    if (!/^(?:[-*]\s*)?[A-Da-d][).]\s+/.test(lines[start + i] || '')) return false;
  }
  return true;
}

export function parseClave(markdown) {
  const chunks = String(markdown || '').split(/\n(?=\*\*\d+\.\s*)/);
  const answers = [];
  for (const chunk of chunks) {
    const header = chunk.match(/^\*\*(\d+)\.\s*([\s\S]*?)\*\*\s*([\s\S]*)$/);
    if (!header) continue;
    const head = header[2].trim();
    const rest = header[3].replace(/\n---[\s\S]*$/m, '').trim();
    const letterMatch = head.match(/^([A-Da-d])\b/);
    const letter = letterMatch ? letterMatch[1].toUpperCase() : null;
    const headRest = head.replace(/^[A-Da-d][).]?\s*/, '').trim();
    const explanation = [headRest, rest].filter(Boolean).join('\n').trim();
    answers.push({ n: Number(header[1]), letter, explanation });
  }
  answers.sort((a, b) => a.n - b.n);
  return answers;
}
