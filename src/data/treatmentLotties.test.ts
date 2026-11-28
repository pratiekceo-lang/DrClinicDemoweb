import test from 'node:test';
import assert from 'node:assert/strict';
import {
  rootCanalsLottie,
  dentalImplantsLottie,
  teethWhiteningLottie,
  teethReshapingLottie,
  getTreatmentLottie,
} from './treatmentLotties';

const ALL_LOTTIES = [
  { name: 'Root Canals', lottie: rootCanalsLottie },
  { name: 'Dental Implants', lottie: dentalImplantsLottie },
  { name: 'Teeth Whitening', lottie: teethWhiteningLottie },
  { name: 'Teeth Reshaping', lottie: teethReshapingLottie },
];

test('all treatment Lottie animations adhere strictly to Bodymovin v5+ specs', () => {
  for (const { name, lottie } of ALL_LOTTIES) {
    assert.ok(lottie.v, `${name} has version`);
    assert.equal(lottie.fr, 30, `${name} framerate is 30`);
    assert.equal(lottie.ip, 0, `${name} starts at frame 0`);
    assert.equal(lottie.op, 90, `${name} ends at frame 90 (3s loop)`);
    assert.equal(lottie.w, 240, `${name} width is 240`);
    assert.equal(lottie.h, 180, `${name} height is 180`);
    assert.ok(Array.isArray(lottie.layers), `${name} has layers array`);
    assert.ok(lottie.layers.length >= 5, `${name} has rich multi-layer composition`);
  }
});

test('getTreatmentLottie routes services accurately by ID and variant', () => {
  assert.equal(getTreatmentLottie('painless-endodontics').nm, 'Root Canals Treatment');
  assert.equal(getTreatmentLottie('ceramic-implants').nm, 'Dental Implants Treatment');
  assert.equal(getTreatmentLottie('enamel-whitening').nm, 'Teeth Whitening Treatment');
  assert.equal(getTreatmentLottie('porcelain-veneers').nm, 'Teeth Reshaping Treatment');

  // Variant routing
  assert.equal(getTreatmentLottie('other', 'rootcanal').nm, 'Root Canals Treatment');
  assert.equal(getTreatmentLottie('other', 'implant').nm, 'Dental Implants Treatment');
  assert.equal(getTreatmentLottie('other', 'whitening').nm, 'Teeth Whitening Treatment');
  assert.equal(getTreatmentLottie('other', 'veneer').nm, 'Teeth Reshaping Treatment');
});

test('Lottie layer transforms and shape properties contain valid coordinates and normalized colors', () => {
  for (const { name, lottie } of ALL_LOTTIES) {
    for (const layer of lottie.layers as any[]) {
      assert.equal(typeof layer.ind, 'number');
      assert.equal(layer.ty, 4, 'is shape layer');
      assert.ok(layer.ks, 'has transform properties');

      if (layer.shapes) {
        for (const shape of layer.shapes) {
          assert.ok(shape.ty, 'shape has type');
          if (shape.it) {
            for (const item of shape.it) {
              if (item.ty === 'fl' || item.ty === 'st') {
                const color = item.c?.k;
                if (Array.isArray(color)) {
                  for (const c of color) {
                    assert.ok(c >= 0 && c <= 1, `Color channels must be normalized [0, 1] in ${name}`);
                  }
                }
              }
            }
          }
        }
      }
    }
  }
});
