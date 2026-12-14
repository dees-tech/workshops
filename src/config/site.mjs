export const companyName = "Dee’s Technology Solutions";
export const companyLinkedIn = "https://linkedin.com/company/dees-tech";

/** @param {string} base @param {string} path */
export function sitePath(base, path = "") {
  const prefix = base.replace(/\/$/, "");
  return `${prefix}/${path.replace(/^\//, "")}`;
}

/** @param {NodeJS.ProcessEnv} env */
export function deploymentConfig(env = process.env) {
  const base = env.WORKSHOP_BASE ?? "/";
  if (!/^\/(?:[a-z0-9][a-z0-9._-]*)?$/i.test(base)) {
    throw new Error(
      "WORKSHOP_BASE must be / or a single repository path such as /workshops.",
    );
  }

  if (!env.WORKSHOP_SITE) return { base };
  const site = new URL(env.WORKSHOP_SITE);
  if (
    site.href !== `${site.origin}/` ||
    !["http:", "https:"].includes(site.protocol)
  ) {
    throw new Error(
      "WORKSHOP_SITE must be an HTTP(S) origin without a path or credentials.",
    );
  }
  return { base, site: site.origin };
}
