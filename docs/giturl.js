// Convert a git remote URL into a browsable https URL.
// git@host:group/repo.git        -> https://host/group/repo
// host:group/repo.git            -> https://host/group/repo
// ssh://git@host[:port]/g/r.git  -> https://host/g/r
// git://host/g/r.git             -> https://host/g/r
// https://host/g/r.git           -> https://host/g/r
// Also accepts surrounding text, e.g. `git clone <url>` or a
// `git remote -v` line: `origin  <url> (fetch)`.
function cleanGitUrl(input) {
  if (typeof input !== "string") return null;
  for (const tok of input.trim().split(/\s+/)) {
    const r = cleanToken(tok);
    if (r) return r;
  }
  return null;
}
function cleanToken(s) {
  if (!s) return null;
  let host, path;
  let m = s.match(/^(?:ssh|git|git\+ssh|https?):\/\/(?:[^@\/]+@)?([^\/:]+)(?::\d+)?\/(.+)$/i);
  if (m) {
    [, host, path] = m;
  } else if ((m = s.match(/^(?:[^@\/\s]+@)?([A-Za-z0-9.-]+\.[A-Za-z]{2,}|localhost):\/?(.+)$/))) {
    [, host, path] = m;
  } else {
    return null;
  }
  path = path.replace(/\/+$/, "").replace(/\.git$/i, "").replace(/\/+$/, "");
  if (!path) return null;
  return `https://${host}/${path}`;
}
if (typeof module !== "undefined") module.exports = { cleanGitUrl };
