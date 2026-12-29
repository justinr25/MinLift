/// <reference types="jest" />
import { useActiveWorkoutStore } from "./active-workout-store";

jest.mock("@react-native-async-storage/async-storage", () =>
  jest.requireActual("@react-native-async-storage/async-storage/jest/async-storage-mock")
);
jest.mock("../lib/supabase", () => ({ supabase: {} }));

const { getState } = useActiveWorkoutStore;
const exercise = { id: "bench", name: "Bench press" };

beforeEach(() => {
  getState().startWorkout({ workoutTypeId: "push", workoutTypeName: "Push" });
  getState().addExercise(exercise);
});

it("keeps an explicit zero weight when completing and adding sets", () => {
  const first = getState().exercises[0].sets[0];
  getState().updateSet(exercise.id, first.id, { weight: "0", reps: "12" });
  getState().toggleSetComplete(exercise.id, first.id);
  getState().addSet(exercise.id);

  const [completed, next] = getState().exercises[0].sets;
  expect(completed).toMatchObject({ weight: "0", reps: "12", isCompleted: true });
  expect(next).toMatchObject({ ghostWeight: 0, ghostReps: 12, isCompleted: false });
});

it("renumbers the remaining sets without changing their identities", () => {
  getState().addSet(exercise.id);
  getState().addSet(exercise.id);
  const [first, middle, last] = getState().exercises[0].sets;
  getState().removeSet(exercise.id, middle.id);

  expect(getState().exercises[0].sets).toEqual([first, { ...last, setNumber: 2 }]);
});

it("preserves the draft when the user has no session", async () => {
  const draft = getState().exercises;
  await expect(getState().finishWorkout()).resolves.toMatchObject({ success: false });
  expect(getState().isActive).toBe(true);
  expect(getState().exercises).toEqual(draft);
});
