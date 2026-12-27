import test from 'node:test'
import assert from 'node:assert/strict'
import { cartTotal, getCart } from '../web/src/cart.ts'

test('retain valid rows when cached quantities are malformed', () => {
  const row = { sku:'a', productId:'1', slug:'a', name:'A', imageUrl:'', size:'S', qty:2, priceRub:45 }
  const rows = [null, row, {...row, qty:-1}, {...row, qty:'3'}, {...row, priceRub:-1}]
  globalThis.localStorage = {getItem: () => JSON.stringify(rows)}
  assert.deepEqual(getCart(), [row])
  assert.equal(cartTotal(), 90)
})
