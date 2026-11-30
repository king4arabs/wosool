import assert from 'node:assert/strict'
import test from 'node:test'

import { settledDirectoryLogoState } from './eoa-logo-settling.mjs'

test('directory logos settle through loaded artwork, framed artwork, or a named fallback', () => {
  assert.equal(settledDirectoryLogoState([
    { images: [{ complete: true, naturalWidth: 120 }], framed: false, fallback: false },
    { images: [], framed: true, fallback: false },
    { images: [], framed: false, fallback: true },
  ], 3).ready, true)
})

test('pending, broken, or missing artwork cannot satisfy the directory gate', () => {
  assert.equal(settledDirectoryLogoState([
    { images: [{ complete: false, naturalWidth: 0 }], framed: false, fallback: false },
  ], 1).ready, false)
  assert.equal(settledDirectoryLogoState([
    { images: [{ complete: true, naturalWidth: 0 }], framed: false, fallback: false },
  ], 1).ready, false)
  assert.equal(settledDirectoryLogoState([], 1).ready, false)
})
