import assert from "node:assert/strict";
import test from "node:test";
import { activePromotion, type Promotion } from "./promotions.ts";

const promo = (from: string, to: string, discount = 30): Promotion => ({ _id: from, label: "Promo", discount, from, to });
const day = (iso: string) => new Date(`${iso}T12:00:00`);

test("a yearly promotion runs every year, both days included", () => {
    const blackWeeks = [promo("11-15", "12-24")];
    assert.ok(activePromotion(blackWeeks, day("2026-11-15")));
    assert.ok(activePromotion(blackWeeks, day("2027-12-24")));
    assert.equal(activePromotion(blackWeeks, day("2026-11-14")), null);
    assert.equal(activePromotion(blackWeeks, day("2026-12-25")), null);
});

test("a one-off promotion runs only in its year", () => {
    const birthday = [promo("2026-02-13", "2026-02-15", 24)];
    assert.equal(activePromotion(birthday, day("2026-02-14"))?.discount, 24);
    assert.equal(activePromotion(birthday, day("2027-02-14")), null);
});

test("a yearly promotion may run over New Year", () => {
    const winter = [promo("12-28", "01-03")];
    assert.ok(activePromotion(winter, day("2026-12-31")));
    assert.ok(activePromotion(winter, day("2027-01-02")));
    assert.equal(activePromotion(winter, day("2027-01-04")), null);
});

test("promotions with no discount or unreadable days are skipped", () => {
    assert.equal(activePromotion([promo("11-15", "12-24", 0)], day("2026-12-01")), null);
    assert.equal(activePromotion([promo("15.11", "24.12")], day("2026-12-01")), null);
});
