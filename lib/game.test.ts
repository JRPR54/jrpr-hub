import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { describe, it } from "node:test";
import { levelFromXp, levelProgress, scoreWeek, sortRankRows, XP, xpToAdvance } from "./game";

describe("niveles", () => {
  it("empieza en el nivel 1 y sube con la curva publicada", () => {
    assert.equal(levelFromXp(0), 1);
    assert.equal(xpToAdvance(1), 40);
    assert.equal(levelFromXp(39), 1);
    assert.equal(levelFromXp(40), 2);
    const at3 = 40 + 60;
    assert.equal(levelFromXp(at3 - 1), 2);
    assert.equal(levelFromXp(at3), 3);
    const progress = levelProgress(50);
    assert.equal(progress.level, 2);
    assert.equal(progress.into, 10);
    assert.equal(progress.need, 60);
  });
});

describe("ranking semanal", () => {
  it("no usa dólares y exige un mínimo de trades para puntuar el win rate", () => {
    const dosAciertos = scoreWeek({
      streakDays: 2,
      trades: 2,
      wins: 2,
      ratingAb: 2,
      lessons: 0,
    });
    assert.equal(dosAciertos.winRateWeight, "none");
    assert.equal(dosAciertos.parts.winRate, 0);

    const muestraParcial = scoreWeek({
      streakDays: 0,
      trades: 3,
      wins: 3,
      ratingAb: 0,
      lessons: 0,
    });
    assert.equal(muestraParcial.winRateWeight, "partial");
    assert.equal(muestraParcial.parts.winRate, 20);

    const muestraCompleta = scoreWeek({
      streakDays: 0,
      trades: 5,
      wins: 5,
      ratingAb: 0,
      lessons: 0,
    });
    assert.equal(muestraCompleta.winRateWeight, "full");
    assert.equal(muestraCompleta.parts.winRate, 40);
  });

  it("pone por encima a quien sostiene el proceso, no a quien acumula trades flojos", () => {
    const ocupado = scoreWeek({
      streakDays: 1,
      trades: 6,
      wins: 2,
      ratingAb: 1,
      lessons: 1,
    });
    const constante = scoreWeek({
      streakDays: 6,
      trades: 6,
      wins: 4,
      ratingAb: 6,
      lessons: 2,
    });
    assert.ok(constante.score > ocupado.score);
    assert.equal(constante.parts.streak, 6 * 4);
    assert.equal(constante.parts.lessons, 2 * 6);
    assert.equal(ocupado.parts.activity, 6 * 2);
  });

  it("topa la racha y la actividad para que no se puedan farmear", () => {
    const capped = scoreWeek({
      streakDays: 100,
      trades: 50,
      wins: 50,
      ratingAb: 50,
      lessons: 40,
    });
    assert.equal(capped.parts.streak, 14 * 4);
    assert.equal(capped.parts.activity, 8 * 2);
    assert.equal(capped.parts.lessons, 5 * 6);
    assert.equal(capped.parts.process, 30);
    assert.equal(capped.parts.winRate, 40);
  });

  it("desempata por win rate y luego por nombre", () => {
    const rows = sortRankRows([
      baseRow("beta", 10, 0.5),
      baseRow("alfa", 10, 0.5),
      baseRow("gamma", 12, 0.2),
    ]);
    assert.deepEqual(
      rows.map((r) => r.username),
      ["gamma", "alfa", "beta"],
    );
    assert.deepEqual(
      rows.map((r) => r.place),
      [1, 2, 3],
    );
  });
});

describe("XP publicado", () => {
  it("mantiene los valores que también documenta la migración SQL", () => {
    assert.deepEqual(XP, {
      journalDay: 15,
      streakDay: 10,
      lessonOnLoss: 25,
      publish: 8,
    });
    const sql = readFileSync("supabase/migrations/20261202120000_init.sql", "utf8");
    assert.match(sql, /when 'journal_day' then 15/);
    assert.match(sql, /when 'streak_day' then 10/);
    assert.match(sql, /when 'lesson_on_loss' then 25/);
    assert.match(sql, /when 'publish' then 8/);
  });
});

function baseRow(username: string, score: number, winRate: number) {
  return {
    userId: username,
    username,
    displayName: username,
    characterId: "coqui" as const,
    xp: 0,
    level: 1,
    streakDays: 0,
    trades: 1,
    wins: 1,
    losses: 0,
    flats: 0,
    winRate,
    processRate: 1,
    lessons: 0,
    score,
    parts: { streak: 0, process: 0, winRate: 0, lessons: 0, activity: 0 },
    isExample: true,
    winRateWeight: "none" as const,
  };
}
