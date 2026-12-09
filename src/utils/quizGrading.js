export const normalizeAnswer = (value) =>
  String(value ?? '')
    .normalize('NFKC')
    .trim()
    .toLowerCase()
    .replace(/[’‘]/g, "'")
    .replace(/\s+/g, ' ')
    .replace(/[.!?]+$/, '')

export const hasAnswer = (value) => value !== undefined && value !== null && String(value).trim() !== ''

export const answerText = (question, value) =>
  question.options
    ? (question.options[value] ?? 'Chưa trả lời')
    : (hasAnswer(value) ? String(value) : 'Chưa trả lời')

export const correctAnswerText = (question) =>
  question.options ? question.options[question.answer] : question.correct

export const isCorrectAnswer = (question, value) =>
  hasAnswer(value) &&
  (question.options
    ? value === question.answer
    : [question.correct, ...(question.acceptedAnswers || [])].some(
        (answer) => normalizeAnswer(value) === normalizeAnswer(answer),
      ))
