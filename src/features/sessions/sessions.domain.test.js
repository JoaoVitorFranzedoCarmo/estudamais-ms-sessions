/**
 * Testes Unitários — sessions.domain
 *
 * Funções testadas:
 *   calculateEfficiencyIndex(score, durationMinutes) → E = nota ÷ horas
 *   isSessionScoreCritical(score)                   → score < 6
 *
 * Execução: node --test src/features/sessions/sessions.domain.test.js
 */

import { test } from 'node:test';
import assert from 'node:assert/strict';

// ─── Funções de domínio (replicadas do .ts para teste puro em JS) ─────────────
function calculateEfficiencyIndex(score, durationMinutes) {
  if (score == null || durationMinutes <= 0) return null;
  const hours = durationMinutes / 60;
  return Number((score / hours).toFixed(2));
}

function isSessionScoreCritical(score) {
  return score != null && score < 6;
}

// ─── calculateEfficiencyIndex ─────────────────────────────────────────────────

test('calculateEfficiencyIndex: 8 pontos em 60 min → 8.00', () => {
  assert.equal(calculateEfficiencyIndex(8, 60), 8.00);
});

test('calculateEfficiencyIndex: 10 pontos em 30 min → 20.00 (meia hora = 0.5h)', () => {
  assert.equal(calculateEfficiencyIndex(10, 30), 20.00);
});

test('calculateEfficiencyIndex: 6 pontos em 120 min → 3.00', () => {
  assert.equal(calculateEfficiencyIndex(6, 120), 3.00);
});

test('calculateEfficiencyIndex: score null → null', () => {
  assert.equal(calculateEfficiencyIndex(null, 60), null);
});

test('calculateEfficiencyIndex: durationMinutes 0 → null (divisão por zero)', () => {
  assert.equal(calculateEfficiencyIndex(8, 0), null);
});

test('calculateEfficiencyIndex: durationMinutes negativo → null', () => {
  assert.equal(calculateEfficiencyIndex(8, -10), null);
});

test('calculateEfficiencyIndex: arredonda para 2 casas decimais', () => {
  // 7 ÷ 1.5h = 4.666... → 4.67
  assert.equal(calculateEfficiencyIndex(7, 90), 4.67);
});

// ─── isSessionScoreCritical ───────────────────────────────────────────────────

test('isSessionScoreCritical: nota 5 → crítica', () => {
  assert.equal(isSessionScoreCritical(5), true);
});

test('isSessionScoreCritical: nota 0 → crítica', () => {
  assert.equal(isSessionScoreCritical(0), true);
});

test('isSessionScoreCritical: nota 6 → não crítica (limite)', () => {
  assert.equal(isSessionScoreCritical(6), false);
});

test('isSessionScoreCritical: nota 10 → não crítica', () => {
  assert.equal(isSessionScoreCritical(10), false);
});

test('isSessionScoreCritical: null → não crítica (sem nota ainda)', () => {
  assert.equal(isSessionScoreCritical(null), false);
});
