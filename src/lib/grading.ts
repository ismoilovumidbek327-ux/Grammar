import { Exercise } from "../types";

export function normalizeAnswer(input: string): string {
  return input
    .toLowerCase()
    .replace(/['’‘`]/g, "'")
    .replace(/\bi'm\b/g, "i am")
    .replace(/\byou're\b/g, "you are")
    .replace(/\bhe's\b/g, "he is")
    .replace(/\bshe's\b/g, "she is")
    .replace(/\bit's\b/g, "it is")
    .replace(/\bwe're\b/g, "we are")
    .replace(/\bthey're\b/g, "they are")
    .replace(/\bisn't\b/g, "is not")
    .replace(/\baren't\b/g, "are not")
    .replace(/\bwasn't\b/g, "was not")
    .replace(/\bweren't\b/g, "were not")
    .replace(/\bdon't\b/g, "do not")
    .replace(/\bdoesn't\b/g, "does not")
    .replace(/\bdidn't\b/g, "did not")
    .replace(/\bhaven't\b/g, "have not")
    .replace(/\bhasn't\b/g, "has not")
    .replace(/\bhadn't\b/g, "had not")
    .replace(/\bwon't\b/g, "will not")
    .replace(/\bcan't\b/g, "cannot")
    .replace(/\bcouldn't\b/g, "could not")
    .replace(/\bwouldn't\b/g, "would not")
    .replace(/\bshouldn't\b/g, "should not")
    .replace(/\bmustn't\b/g, "must not")
    .replace(/[.,!?;:"()]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

export function checkExerciseAnswer(exercise: Exercise, userInput: string): boolean {
  const cleanedUser = normalizeAnswer(userInput);
  if (!cleanedUser) return false;

  const candidates = [exercise.correctAnswer, ...(exercise.acceptedAnswers || [])];
  return candidates.some((candidate) => normalizeAnswer(candidate) === cleanedUser);
}

export function checkSimpleAnswer(expected: string, userInput: string): boolean {
  const cleanedUser = normalizeAnswer(userInput);
  if (!cleanedUser) return false;
  return normalizeAnswer(expected) === cleanedUser;
}
