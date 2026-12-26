import { trackExam } from './tracks/index.js';
import html from './exams/html.js';
import javascript from './exams/javascript.js';
import nextjs from './exams/next.js';
import nodejs from './exams/node.js';
import postgresql from './exams/postgresql.js';
import practical from './exams/practical.js';

export const questionCount = 20;
export const quizMinimum = 18;
export const taskMinimums = [95, 90];
const banks = { 'html-css': html, javascript, nextjs, nodejs, postgresql };

export function examFor(courseId, levelId) {
  const index = Number(levelId) - 1;
  const track = trackExam(courseId, index);
  const lines = (track?.bank ?? banks[courseId][index]).split('\n');
  const hash = text => Array.from(text).reduce((value, character) =>
    Math.imul(value ^ character.codePointAt(0), 16777619), 2166136261) >>> 0;
  const slots = new Map(lines.map(line => ({ line, order: hash(line) }))
    .sort((left, right) => left.order - right.order)
    .map(({ line }, position) => [line, position % 3]));
  const questions = lines.map(line => {
    const [prompt, correct, ...distractors] = line.split('|').map(value => value.trim());
    // Vary the correct position across the exam without breaking saved drafts.
    const choices = [...distractors];
    choices.splice(slots.get(line), 0, correct);
    return { prompt, choices, solution: choices.indexOf(correct) };
  });
  const tasks = (track?.tasks ?? practical[courseId][index]).map((task, position) => ({
    ...task, id: String(position + 1), minimum: taskMinimums[position],
    difficulty: position === 0 ? 'Trung bình' : 'Khó', assessment: true,
  }));
  return { questions, tasks };
}

export function examScores(record) {
  return [record?.quizBest ?? 0, ...taskMinimums.map((_, index) => record?.tasks?.[index]?.best ?? 0)];
}

export function examPassed(record) {
  const [quiz, medium, hard] = examScores(record);
  return quiz >= quizMinimum && medium >= taskMinimums[0] && hard >= taskMinimums[1];
}

export function readExamRecord(stored) {
  const validChoice = value => Number.isInteger(value) && value >= 0 && value < 3;
  const score = (value, max) => Number.isFinite(value) ? Math.max(0, Math.min(max, Math.floor(value))) : 0;
  return {
    quizBest: score(stored?.quizBest, questionCount),
    quizAttempted: stored?.quizAttempted === true || stored?.submitted === true || stored?.quizBest > 0,
    answers: Array.from({ length: questionCount }, (_, index) => validChoice(stored?.answers?.[index]) ? stored.answers[index] : null),
    question: score(stored?.question, questionCount - 1),
    submitted: stored?.submitted === true,
    tasks: taskMinimums.map((_, index) => {
      const entry = stored?.tasks?.[index];
      return entry && { draft: entry.draft, best: score(entry.best, 100), attempted: entry.attempted === true || entry.best > 0 };
    }),
  };
}
