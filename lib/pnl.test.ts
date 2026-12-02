import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { computePnl, resultOf } from "./pnl";

describe("computePnl", () => {
  it("calcula un long como el journal anterior", () => {
    const spy = computePnl("long", 500, 506, 10, 2);
    assert.equal(spy.valid, true);
    assert.equal(spy.pnl, 58);
    assert.equal(spy.returnPct, 1.2);
    assert.equal(resultOf(spy.pnl), "win");
  });

  it("calcula un short y resta comisiones", () => {
    const fx = computePnl("short", 1.095, 1.089, 10000, 4);
    assert.equal(fx.pnl, 56);
    assert.equal(resultOf(-85), "loss");
    assert.equal(resultOf(0), "flat");
  });

  it("rechaza precios o cantidades en cero", () => {
    assert.equal(computePnl("long", 0, 10, 1, 0).valid, false);
    assert.equal(computePnl("short", 10, 9, -1, 0).valid, false);
  });
});
