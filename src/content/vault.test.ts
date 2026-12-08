import assert from 'node:assert/strict'
import { test } from 'node:test'

import {
  clearanceForVisibility,
  clearanceOfRank,
  isFate,
  isKind,
  isRarity,
  isVisibility,
  RANKS,
  rarityRank,
  visibleTo,
  VISIBILITIES,
} from './vault.ts'

test('visitors and petitioners see only what is on display', () => {
  assert.equal(clearanceOfRank(null), 0)
  assert.equal(clearanceOfRank(undefined), 0)
  assert.equal(clearanceOfRank('petitioner'), 0)
  assert.deepEqual(visibleTo(0), ['public'])
})

test('bloomwarders and thornwarders see members-only items, not the inner circle', () => {
  assert.equal(clearanceOfRank('bloomwarder'), 1)
  assert.equal(clearanceOfRank('thornwarder'), 1)
  assert.deepEqual(visibleTo(1), ['public', 'members'])
})

test('emberwarders and the rosewarder see everything', () => {
  assert.equal(clearanceOfRank('emberwarder'), 2)
  assert.equal(clearanceOfRank('rosewarder'), 2)
  assert.deepEqual(visibleTo(2), ['public', 'members', 'inner'])
})

test('every rank has a clearance, and no rank outranks the inner circle', () => {
  for (const rank of RANKS) {
    const clearance = clearanceOfRank(rank.value)
    assert.ok(clearance >= 0 && clearance <= 2, rank.value)
  }
})

test('an item is visible exactly when the viewer clearance reaches its level', () => {
  for (const { value } of VISIBILITIES) {
    for (const clearance of [0, 1, 2] as const) {
      assert.equal(
        visibleTo(clearance).includes(value),
        clearanceForVisibility(value) <= clearance,
        `${value} at clearance ${clearance}`,
      )
    }
  }
})

test('form values are checked against the known options', () => {
  assert.ok(isVisibility('inner'))
  assert.ok(!isVisibility('everyone'))
  assert.ok(!isVisibility(undefined))
  assert.ok(isKind('tome'))
  assert.ok(!isKind(''))
  assert.ok(isFate('denied'))
  assert.ok(!isFate('lost'))
  assert.ok(isRarity('legendary'))
  assert.ok(!isRarity('mythic'))
})

test('rarities rank from common up to legendary, unknown lowest', () => {
  assert.ok(rarityRank('legendary') > rarityRank('epic'))
  assert.ok(rarityRank('epic') > rarityRank('rare'))
  assert.ok(rarityRank('rare') > rarityRank('uncommon'))
  assert.ok(rarityRank('uncommon') > rarityRank('common'))
  assert.ok(rarityRank('common') > rarityRank('unheard-of'))
})
