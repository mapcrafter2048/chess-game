const limits = new Map([["Production", 3], ["Preview", 2]]);

export async function candidates(deployments, latest, now = Date.now()) {
  const remaining = new Map(limits);
  const expired = [];
  // Snapshot before deleting anything so pagination cannot skip older records.
  const unique = new Map(deployments.map(d => [d.id, d]));
  const newestFirst = [...unique.values()].sort((a, b) =>
    b.created_at.localeCompare(a.created_at) || b.id - a.id
  );
  for (const deployment of newestFirst) {
    const { environment, creator, id } = deployment;
    if (creator?.login !== "vercel[bot]" || !limits.has(environment)) continue;
    const status = await latest(id);
    if (!status?.id) continue;
    switch (status.state) {
      case "success": {
        const slots = remaining.get(environment);
        if (slots > 0) {
          remaining.set(environment, slots - 1);
          continue;
        }
        break;
      }
      case "error":
      case "failure":
        if (!(Date.parse(status.created_at) <= now - 7 * 86400000)) continue;
        break;
      case "inactive":
        break;
      default:
        continue; // Queued, pending, running or unknown.
    }
    expired.push({ id, environment, status });
  }
  return expired;
}

export async function removeExpired(records, latest, deactivate, remove) {
  for (const { id, status } of records) {
    const current = await latest(id);
    if (current?.id !== status.id || current.state !== status.state) {
      console.log("Skipped changed deployment", id);
      continue;
    }
    if (current.state !== "inactive") await deactivate(id);
    await remove(id);
    console.log("Removed GitHub deployment", id);
  }
}
