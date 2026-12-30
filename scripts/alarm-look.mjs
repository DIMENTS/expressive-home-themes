// Whether an ordinary tile looks like an alarm on a picture of the dashboard: whatever a theme did to get there, what
// counts is what somebody sees.

/**
 * How near a colour is to that of an alarm to pass for it, 0 to 1: as near as for the check that reads own CSS. By day an
 * alarm is pale, and the warm white that many themes give their tiles is at 0.05 already.
 */
export const NEAR_ALARM = 0.04;
/** How much of a tile in the colour of an alarm makes it look like one. */
export const OF_TILE = 1 / 5;
/**
 * How much of the place of its icon in the colour of the icon of an alarm does. An icon that is wholly in one colour fills
 * two thirds of its place, and in the styles with a large drawing in it no more than 0.38. The same of a block of a template.
 */
export const OF_ICON = 1 / 3;
/** How many of the ordinary tiles the colours of a theme by themselves may make look like one: past that nothing is left for a real one to stand out from. */
export const OF_ALL = 1 / 2;

/** The dots of a picture that a place covers, those it is mostly on; null when that is none. */
function dotsOf({ width, height }, place) {
  const within = (value, most) => Math.min(most, Math.max(0, Math.round(value)));
  const [left, right] = [within(place.x, width), within(place.x + place.width, width)];
  const [top, bottom] = [within(place.y, height), within(place.y + place.height, height)];
  return right > left && bottom > top ? { left, right, top, bottom } : null;
}

/** How much of a place is near one of these colours, 0 to 1. */
function shareOf(picture, place, colours) {
  const dots = place === null || colours.length === 0 ? null : dotsOf(picture, place);
  if (dots === null) return 0;
  const { left, right, top, bottom } = dots;
  const { pixels, width } = picture;
  const own = colours.map(({ r, g, b }) => [r * 255, g * 255, b * 255]);
  const most = (NEAR_ALARM * 255) ** 2 * 3;
  let near = 0;
  for (let y = top; y < bottom; y += 1) {
    for (let at = (y * width + left) * 4, end = (y * width + right) * 4; at < end; at += 4) {
      for (const [r, g, b] of own) {
        if ((pixels[at] - r) ** 2 + (pixels[at + 1] - g) ** 2 + (pixels[at + 2] - b) ** 2 < most) {
          near += 1;
          break;
        }
      }
    }
  }
  return near / ((right - left) * (bottom - top));
}

/**
 * How much of each tile is in the colour of an alarm, and of the place of its icon in that of the icon of one. The blocks of
 * a tile that a template draws lie where they like, and are held against both; one that is not seen is null.
 */
export function alarmShares(picture, tiles, colours) {
  return tiles.map(({ name, danger, box, icon, blocks }) => ({
    name, danger, tile: shareOf(picture, box, colours.tile), icon: shareOf(picture, icon, colours.icon),
    ...(blocks ? { blocks: blocks.map((block) => block && ({ tile: shareOf(picture, block.box, colours.tile), icon: shareOf(picture, block.box, colours.icon), says: block.says })) } : {}),
  }));
}

/**
 * The names of the tiles that look like an alarm. A tile that is one never counts. `before`: the same tiles as the colours
 * of the theme make them by themselves; with a red main colour what is on can be near an alarm already, and what looked like
 * one there is not held against what the theme draws, but for a block that says itself that something is wrong.
 */
export function alarmTiles(picture, tiles, colours, before = []) {
  const isOne = ({ name, tile, icon, blocks = [] }) => {
    const was = before.filter((share) => share.name === name);
    const wasOne = (shareIn, enough) => was.some((share) => (shareIn(share) ?? 0) >= enough);
    return (tile >= OF_TILE && !wasOne((share) => share.tile, OF_TILE)) || (icon >= OF_ICON && !wasOne((share) => share.icon, OF_ICON))
      || blocks.some((block, at) => block !== null && ['tile', 'icon'].some((what) => block[what] >= OF_ICON && (block.says || !wasOne((share) => share.blocks?.[at]?.[what], OF_ICON))));
  };
  return alarmShares(picture, tiles.filter(({ danger }) => !danger), colours).filter(isOne).map(({ name }) => name);
}

/**
 * The same for what the colours of a theme do by themselves: names only when they are those of most of the ordinary tiles.
 * `before`: the same tiles as the app itself has them in the main colour of the theme.
 */
export function mostAlarmTiles(picture, tiles, colours, before) {
  const names = alarmTiles(picture, tiles, colours, before);
  return names.length > OF_ALL * tiles.filter(({ danger }) => !danger).length ? names : [];
}
