// Calories / protein chips. Values are per 100 g and APPROXIMATE unless the head office entered real figures (n.approx === false).
// Items with no value show their pack-size range instead, so cards stay the same height.
export default function NutriChips({ n, sizes, className = '' }) {
  const chips = [];
  if (n && n.kcal != null) chips.push(['🔥', `${n.approx ? '~' : ''}${n.kcal} kcal`]);
  if (n && n.protein != null) chips.push(['💪', `${n.approx ? '~' : ''}${n.protein} g protein`]);
  if (!chips.length && sizes && sizes.length > 1) chips.push(['⚖️', `${sizes[0][1]} to ${sizes[sizes.length - 1][1]}`]);
  if (!chips.length) return null;
  return (
    <ul className={'nu ' + className} aria-label={n ? 'Nutrition per 100 grams' + (n.approx ? ', approximate' : '') : 'Pack sizes'}>
      {chips.map(([ic, t]) => <li key={t}><span aria-hidden="true">{ic}</span>{t}</li>)}
      {n && (n.kcal != null || n.protein != null) && <li className="nu-per">per 100 g</li>}
    </ul>
  );
}
