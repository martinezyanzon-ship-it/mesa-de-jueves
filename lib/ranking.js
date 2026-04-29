import { CRITERIA } from './constants';

export function buildRanking(places, votes) {
  const rows = places.map((p) => {
    const placeVotes = votes.filter((v) => v.place_id === p.id);
    const criteriaAvgs = CRITERIA.map((c) => {
      const vals = placeVotes
        .map((v) => v.scores?.[c.id])
        .filter((x) => typeof x === 'number');
      return {
        id: c.id,
        label: c.label,
        avg: vals.length ? vals.reduce((a, b) => a + b, 0) / vals.length : 0,
        n: vals.length,
      };
    });
    const valid = criteriaAvgs.filter((c) => c.n > 0);
    const avg = valid.length
      ? valid.reduce((a, c) => a + c.avg, 0) / valid.length
      : 0;
    return {
      ...p,
      voteCount: placeVotes.length,
      avg,
      criteriaAvgs,
      votes: placeVotes,
    };
  });
  return rows.sort((a, b) => {
    if (a.voteCount === 0 && b.voteCount === 0) return 0;
    if (a.voteCount === 0) return 1;
    if (b.voteCount === 0) return -1;
    return b.avg - a.avg;
  });
}

export function voteAvg(scores) {
  if (!scores) return 0;
  const vals = CRITERIA.map((c) => scores[c.id]).filter((x) => typeof x === 'number');
  return vals.length ? vals.reduce((a, b) => a + b, 0) / vals.length : 0;
}
