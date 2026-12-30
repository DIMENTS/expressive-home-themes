// The screens a theme is looked at on: that of its pictures, a phone, and one for everything own CSS asks of a screen, so that
// what it draws on some of them only is seen as well.

const DESK = 1280;
const PHONE = 390;
/** How wide the screens are that most have, as far as the tiles on them differ much in size. */
const USUAL = [DESK, PHONE, 768, 1366, 1920];
/** How small a side of a screen can be, and how large. */
const [LEAST, MOST] = [320, 3840];

/** Of these sizes the first for every answer, as far as there is a screen of that size. */
function oneForEach(sizes, answerTo) {
  const known = new Set();
  return sizes.filter((size) => {
    const answer = answerTo(size);
    if (size < LEAST || size > MOST || known.has(answer)) return false;
    known.add(answer);
    return true;
  });
}
/** How many of these a size is past. */
const past = (edges, size) => edges.filter((edge) => edge <= size).length;

export function screensFor(asked) {
  if (asked === null) return [{ width: DESK, height: 800, scheme: null, contrast: null, touch: false }];
  const apart = oneForEach([...USUAL, LEAST, ...asked.widths], (size) => past(asked.widths, size));
  // a box has the size that the screen leaves it: which one that is, only the dashboard on that screen says
  const widths = [...new Set([...apart, PHONE, ...(asked.box ? USUAL : [])])];
  const heightsAt = (width) => oneForEach(
    [width < 700 ? 844 : 800, ...(asked.turned ? [width, width - 1] : []), LEAST, ...asked.heights],
    (size) => `${past(asked.heights, size)} ${asked.turned && size >= width}`,
  );
  const each = (known, are) => (known ? are : [null]);
  return (asked.touched ? [false, true] : [false]).flatMap((touch) => widths.flatMap((width) => heightsAt(width).flatMap((height) => (
    each(asked.scheme, ['light', 'dark']).flatMap((scheme) => each(asked.contrast, ['no-preference', 'more']).map((contrast) => (
      { width, height, scheme, contrast, touch })))))));
}
