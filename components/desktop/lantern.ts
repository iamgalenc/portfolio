// A fluted surface with a hollow centre. Both angles are periodic so the
// same surface can join the viewer's mesh or be traced as a line drawing.
export function createLantern() {
  const ribs = 4 + Math.floor(Math.random() * 5);
  const depth = .14 + Math.random() * .17;
  const twist = (.36 + Math.random() * .78) * (Math.random() < .5 ? -1 : 1);
  const phase = Math.random() * Math.PI * 2;
  const waist = .18 + Math.random() * .25;

  return (u: number, v: number, time = 0): [number, number, number] => {
    const h = Math.sin(v);
    const fold = Math.cos(ribs * u + phase);
    const angle = u + h * (twist + .24 * Math.sin(time)) + .1 * Math.sin(2 * v);
    const envelope = (.82 + .55 * Math.cos(v)) * (1 - waist * Math.cos(2 * v + .4 * Math.sin(time)));
    const radius = envelope * (1 + depth * fold);
    const y = h * (1.42 + .13 * fold) + .13 * Math.cos(2 * u + phase + time);
    return [radius * Math.cos(angle), y, radius * Math.sin(angle)];
  };
}
