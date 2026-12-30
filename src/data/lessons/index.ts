import { UnitLessonData } from "../../types";
import { unit1Lesson } from "./unit1";
import { unit2Lesson } from "./unit2";
import { unit3Lesson } from "./unit3";
import { unit4Lesson } from "./unit4";
import { unit5Lesson } from "./unit5";
import { unit6Lesson } from "./unit6";
import { unit7Lesson } from "./unit7";

export const BUILTIN_LESSONS: Record<number, UnitLessonData> = {
  1: unit1Lesson,
  2: unit2Lesson,
  3: unit3Lesson,
  4: unit4Lesson,
  5: unit5Lesson,
  6: unit6Lesson,
  7: unit7Lesson,
};

export function hasBuiltinLesson(unitNumber: number): boolean {
  return Boolean(BUILTIN_LESSONS[unitNumber]);
}

export const BUILTIN_UNIT_NUMBERS = Object.keys(BUILTIN_LESSONS).map(Number);
