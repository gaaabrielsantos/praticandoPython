import { conditionalsExercises } from "./conditionals";
import { fundamentalsExercises } from "./fundamentals";
import { librariesExercises } from "./libraries";
import { builtInFunctionsExercises } from "./builtInFunctions";
import { dictionariesExercises } from "./dictionaries";
import { functionsExercises } from "./functions";
import { lambdaMapFilterExercises } from "./lambdaMapFilter";
import { listsExercises } from "./lists";
import { loopsExercises } from "./loops";

export {
  conditionalsExercises,
  fundamentalsExercises,
  librariesExercises,
  builtInFunctionsExercises,
  dictionariesExercises,
  functionsExercises,
  lambdaMapFilterExercises,
  listsExercises,
  loopsExercises,
};
export const allExercises = [
  ...conditionalsExercises,
  ...loopsExercises,
  ...listsExercises,
  ...dictionariesExercises,
  ...functionsExercises,
  ...lambdaMapFilterExercises,
  ...builtInFunctionsExercises,
  ...fundamentalsExercises,
  ...librariesExercises,
];
