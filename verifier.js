export function verifyClaim(claim, log) {
  const entry = log.find((item) => item.id === claim.sourceId);
  if (!entry) return { ok: false, reason: "missing source" };
  if (entry.value !== claim.value) return { ok: false, reason: "value mismatch", expected: entry.value };
  return { ok: true, reason: "matches source log" };
}
export function verifyReport(claims, log) {
  return claims.map((claim) => ({ claim: claim.text, ...verifyClaim(claim, log) }));
}
