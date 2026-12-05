"use strict";

const assert = require("node:assert/strict");
const test = require("node:test");
const vm = require("node:vm");
const fs = require("node:fs");
const path = require("node:path");

const game = vm.createContext({});
for (const file of ["agents", "season", "outings", "early-stories", "interactive", "story"]) {
  vm.runInContext(fs.readFileSync(path.join(__dirname, file + ".js"), "utf8"), game);
}

test("35 daily stories include 15 excursions and 500 distinct, restorable endings", () => {
  const titles = new Set();
  const outcomes = new Set();
  for (let age = 2; age <= 6; age++) {
    let tripDays = 0;
    for (let day = 1; day <= 7; day++) {
      const id = game.earlyBookId(age, day);
      const book = game.readInteractiveStory(game.earlyBook(age, day));
      assert.equal(book.minAge, age);
      assert.equal(book.maxAge, age);
      assert(!titles.has(book.title));
      titles.add(book.title);
      const initial = game.newInteractiveStory(book, age, id);
      assert.equal(game.lastFinishedDay(initial), 0);
      const ends = new Set();
      function walk(state) {
        const scene = game.storyView(state);
        assert.match(scene.opening, /[a-z]/i);
        assert.equal(game.numberOfDay(state), day);
        assert.equal(state.threads[scene.contact].at(-1).text, scene.opening);
        assert(state.cast.some((actor) => actor.id === scene.contact));
        if (!scene.choices.length) {
          assert(state.lastDayFinished);
          assert.equal(game.lastFinishedDay(state), day);
          assert(!ends.has(scene.id));
          ends.add(scene.id);
          assert(!outcomes.has(scene.description));
          outcomes.add(scene.description);
          const diary = game.finishedDayContext(state, day);
          assert.equal(diary.scenes.length, state.path.length);
          assert.equal(diary.scenes.at(-1).description, scene.description);
          assert.equal(diary.notes.length, state.decisions.length);
          assert(!game.chooseRoute(state, state.scene, 0));
          return;
        }
        for (let i = 0; i < scene.choices.length; i++) {
          const next = game.loadStory(JSON.parse(JSON.stringify(state)));
          assert(game.chooseRoute(next, state.scene, i));
          assert(!game.chooseRoute(next, state.scene, i));
          assert.equal(next.decisions.at(-1), scene.choices[i].label);
          walk(game.loadStory(JSON.parse(JSON.stringify(next))));
        }
      }
      walk(initial);
      const outing = book.scenes.find((scene) => scene.id === "outing");
      if (outing) {
        tripDays++;
        const stops = outing.choices.map((choice) => book.scenes.find((scene) => scene.id === choice.to));
        assert.equal(new Set(stops.map((stop) => stop.place)).size, 3);
        assert.equal(stops.flatMap((stop) => stop.choices).length, 10);
        assert.equal(ends.size, 20);
      } else assert.equal(ends.size, 10);
    }
    assert.equal(tripDays, 3);
  }
  assert.equal(titles.size, 35);
  assert.equal(outcomes.size, 500);
});

test("sample and imported stories retain their own single day", () => {
  for (const id of ["sample", "932-756-89"]) {
    const state = game.newInteractiveStory(game.exampleStory(6), 6, id);
    assert.equal(game.numberOfDay(state), 1);
    assert(game.chooseRoute(state, 0, 1));
    assert.equal(game.lastFinishedDay(state), 1);
    assert.equal(game.finishedDayContext(state, 1).weekday, undefined);
  }
  assert.equal(game.earlyBook(7, 1), null);
});

test("existing saves gain the new excursion while retaining choices, conversations and endings", () => {
  const age = 3, day = 2;
  const id = game.earlyBookId(age, day);
  const legacy = game.earlyBook(age, day);
  legacy.scenes = legacy.scenes.filter((scene) => !scene.id.startsWith("outing"));
  legacy.scenes[0].choices.pop();
  legacy.characters = legacy.characters.filter((actor) => actor.id === legacy.scenes[0].character);
  const state = game.newInteractiveStory(legacy, age, id);
  const saved = () => game.loadStory(JSON.parse(JSON.stringify(state)));
  const updated = saved();
  const choices = updated.book.scenes[0].choices;
  assert(game.chooseRoute(updated, 0, choices.findIndex((choice) => choice.to === "outing")));
  assert(game.chooseRoute(updated, 1, 0));
  assert.equal(game.storyView(updated).contact, "story_vendor");
  assert.equal(game.finishedDayContext(updated, day).scenes.at(-1).place, "市场苹果摊");
  assert(game.chooseRoute(state, 0, 1));
  state.threads.story_ava.push({ mine: true, text: "Can I help?", scene: 1 });
  assert.deepEqual(saved().path, Array.from(state.path));
  assert.equal(saved().threads.story_ava.at(-1).text, "Can I help?");
  assert(game.chooseRoute(state, 1, 2));
  assert.equal(game.storyView(saved()).title, game.storyView(state).title);
  assert(saved().lastDayFinished);
});
