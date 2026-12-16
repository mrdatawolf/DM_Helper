const test = require('node:test');
const assert = require('node:assert');

const geometry = import('../public/js/maps/map-geometry.js');
const image = { width: 2000, height: 1000 };

test('a mark stays on the same image point at any window size or zoom', async () => {
    const { fitView, toFraction, zoomAt } = await geometry;
    for (const frame of [{ width: 1440, height: 800 }, { width: 375, height: 600 }]) {
        let view = fitView(image, frame);
        view = zoomAt(view, image, frame, 2.5, 40, 70);
        view = { ...view, x: view.x - 33, y: view.y + 12 };
        const x = view.x + 0.25 * image.width * view.scale;
        const y = view.y + 0.75 * image.height * view.scale;
        const [fx, fy] = toFraction(view, image, x, y);
        assert.ok(Math.abs(fx - 0.25) < 1e-9 && Math.abs(fy - 0.75) < 1e-9);
    }
});

test('zooming keeps the point under the cursor still, even at the zoom limit', async () => {
    const { fitView, toFraction, zoomAt } = await geometry;
    const frame = { width: 1000, height: 600 };
    const view = fitView(image, frame);
    const before = toFraction(view, image, 400, 300);
    for (const factor of [1.5, 0.8, 10000]) {
        const after = toFraction(zoomAt(view, image, frame, factor, 400, 300), image, 400, 300);
        assert.ok(after.every((n, i) => Math.abs(n - before[i]) < 1e-9), `factor ${factor}`);
    }
});

test('long lines are thinned to the limit with both ends kept', async () => {
    const { thinLine } = await geometry;
    const points = Array.from({ length: 5000 }, (_, i) => [i / 5000, 0]);
    const thin = thinLine(points);
    assert.strictEqual(thin.length, 1000);
    assert.deepStrictEqual([thin[0], thin.at(-1)], [points[0], points.at(-1)]);
    const short = [[0, 0], [1, 1]];
    assert.strictEqual(thinLine(short), short);
});
