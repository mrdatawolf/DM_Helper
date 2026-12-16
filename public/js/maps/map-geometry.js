// Pure position math for the map viewer. Marks store fractions of the image
// size; the view is { x, y, scale }, the image's top-left corner in screen
// pixels and its zoom.

const clamp = (value, low, high) => Math.min(high, Math.max(low, value));

const toFraction = (view, image, x, y) => [
    clamp((x - view.x) / (image.width * view.scale), 0, 1),
    clamp((y - view.y) / (image.height * view.scale), 0, 1),
];

const isOnImage = (view, image, x, y) =>
    x >= view.x && y >= view.y && x <= view.x + image.width * view.scale && y <= view.y + image.height * view.scale;

const fitScale = (image, frame) => Math.min(frame.width / image.width, frame.height / image.height);

function fitView(image, frame) {
    const scale = fitScale(image, frame);
    return {
        scale,
        x: (frame.width - image.width * scale) / 2,
        y: (frame.height - image.height * scale) / 2,
    };
}

// Zoom while keeping the image point under (x, y) where it is.
function zoomAt(view, image, frame, factor, x, y) {
    const fit = fitScale(image, frame);
    const scale = clamp(view.scale * factor, Math.min(fit, 1) / 2, Math.max(fit, 1) * 8);
    const ratio = scale / view.scale;
    return { scale, x: x - (x - view.x) * ratio, y: y - (y - view.y) * ratio };
}

// Keep some of the image on screen so it cannot be dragged out of reach.
function keepInFrame(view, image, frame) {
    const margin = 60;
    return {
        scale: view.scale,
        x: clamp(view.x, margin - image.width * view.scale, frame.width - margin),
        y: clamp(view.y, margin - image.height * view.scale, frame.height - margin),
    };
}

// Reduce a drawn line to at most `limit` points, keeping both ends.
function thinLine(points, limit = 1000) {
    if (points.length <= limit) return points;
    const step = (points.length - 1) / (limit - 1);
    return Array.from({ length: limit }, (_, i) => points[Math.round(i * step)]);
}

export { fitView, isOnImage, keepInFrame, thinLine, toFraction, zoomAt };
