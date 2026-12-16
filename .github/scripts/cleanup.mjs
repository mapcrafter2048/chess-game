import { execFileSync } from "node:child_process";
import { setTimeout as delay } from "node:timers/promises";
import { candidates, removeExpired } from "./retention.mjs";

const base = "repos/{owner}/{repo}/deployments";
function api(path, ...args) {
  const output = execFileSync("gh", ["api", base + path, ...args], {
    encoding: "utf8",
    maxBuffer: 32 * 1024 * 1024,
  });
  return output && JSON.parse(output);
}

const latest = id => api(`/${id}/statuses?per_page=1`)[0];
const deployments = api("?per_page=100", "--paginate", "--slurp").flat();
const expired = await candidates(deployments, latest);
const apply = process.env.APPLY === "true";
console.log(apply ? "Cleanup" : "Dry run", expired.length, "of", deployments.length);
for (const { id, environment, status } of expired) {
  console.log(id, environment, status.state);
}

if (apply) {
  await removeExpired(expired, latest, async id => {
    // Never deactivate other deployments when retiring this record.
    api(`/${id}/statuses`, "-X", "POST", "-f", "state=inactive",
      "-F", "auto_inactive=false", "--silent");
    await delay(1000);
  }, async id => {
    api(`/${id}`, "-X", "DELETE", "--silent");
    await delay(1000);
  });
}
