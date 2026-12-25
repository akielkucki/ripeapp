/**
 * All photos are free to use under the Unsplash License.
 * Plates are cropped to a tight square by Unsplash's CDN, then clipped to a circle in CSS.
 */
function plate(id: string, x: number, y: number, zoom: number) {
  return `https://images.unsplash.com/photo-${id}?w=1400&h=1400&fit=crop&crop=focalpoint&fp-x=${x}&fp-y=${y}&fp-z=${zoom}&q=85&fm=jpg`;
}

export const photos = {
  // Ella Olsson
  hero: "https://images.unsplash.com/photo-1539136788836-5699e78bfc75?w=2800&q=85&fm=jpg",
  // Ella Olsson
  salmon: plate("1539136788836-5699e78bfc75", 0.498, 0.501, 1.42),
  // Monaz Nazary
  steak: plate("1782112691766-1772366fcedc", 0.506, 0.504, 1.28),
  // Ani Augustine
  chicken: plate("1761315600943-d8a5bb0c499f", 0.498, 0.502, 1.06),
  // personalgraphic.com
  egg: plate("1691480184494-d9f822edd4d1", 0.499, 0.487, 1.42),
  // Anna Pelzer
  plants: plate("1512621776951-a57141f2eefd", 0.541, 0.486, 1.07),
  // Anh Nguyen
  bowl: plate("1546069901-ba9599a7e63c", 0.496, 0.504, 1.49),
};
