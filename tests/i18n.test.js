import test from "node:test";
import assert from "node:assert/strict";
import {
  choiceLabel,
  detectLanguage,
  normalizeLanguage,
  translate,
} from "../js/i18n.js";
import { readFile } from "node:fs/promises";

test("Russian is detected from browser language preferences", () => {
  assert.equal(detectLanguage(["fr-FR", "ru-RU"]), "ru");
  assert.equal(detectLanguage(["en-US"]), "en");
});

test("language selection is validated and text is localized", () => {
  assert.equal(normalizeLanguage("ru"), "ru");
  assert.equal(normalizeLanguage("xx"), "en");
  assert.equal(translate("ru", "projectsTitle"), "Свитки проектов");
  assert.equal(translate("ru", "welcomeUser", { name: "Лея" }), "Приветствуем, Лея. Архив готов.");
  assert.equal(choiceLabel("ru", "Game"), "Игровые миры");
  assert.equal(choiceLabel("en", "Unreal Engine"), "Unreal Engine");
});

test("extension keeps language resources local and asks for no website access", async () => {
  const manifest = JSON.parse(await readFile(new URL("../manifest.json", import.meta.url), "utf8"));
  assert.equal(manifest.manifest_version, 3);
  assert.deepEqual(manifest.permissions, ["storage"]);
  assert.equal("host_permissions" in manifest, false);
});
