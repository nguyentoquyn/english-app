import os from "node:os";

export function lanOrigins(port: string) {
  const safePort = /^\d+$/.test(port) ? port : "3000";
  const found = new Set<string>();
  for (const entries of Object.values(os.networkInterfaces())) {
    for (const entry of entries ?? []) {
      const family = String(entry.family);
      if (family !== "IPv4" && family !== "4") continue;
      if (entry.internal || entry.address.startsWith("169.254.")) continue;
      found.add(`http://${entry.address}:${safePort}`);
    }
  }
  return [...found];
}
