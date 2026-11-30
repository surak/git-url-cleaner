const assert = require("assert");
const { cleanGitUrl } = require("../extension/giturl.js");
const want = "https://gitlab.jsc.fz-juelich.de/strube1/2026-11-18-sc-bof-talk";
const cases = [
  ["git@gitlab.jsc.fz-juelich.de:strube1/2026-11-18-sc-bof-talk.git", want],
  ["gitlab.jsc.fz-juelich.de:strube1/2026-11-18-sc-bof-talk.git", want],
  ["gitlab.jsc.fz-juelich.de:strube1/2026-11-18-sc-bof-talk", want],
  ["  git clone git@gitlab.jsc.fz-juelich.de:strube1/2026-11-18-sc-bof-talk.git ", want],
  ["ssh://git@gitlab.jsc.fz-juelich.de:2222/strube1/2026-11-18-sc-bof-talk.git", want],
  ["https://gitlab.jsc.fz-juelich.de/strube1/2026-11-18-sc-bof-talk.git", want],
  ["git://github.com/a/b.git", "https://github.com/a/b"],
  ["git@github.com:group/sub/repo.git/", "https://github.com/group/sub/repo"],
  ["origin\tgit@gitlab.jsc.fz-juelich.de:strube1/2026-11-18-sc-bof-talk.git (fetch)", want],
  ["origin    git@gitlab.jsc.fz-juelich.de:strube1/2026-11-18-sc-bof-talk.git (push)", want],
  ["hello world", null],
  ["", null],
];
for (const [i, o] of cases) assert.strictEqual(cleanGitUrl(i), o, i);
console.log(`ok ${cases.length} cases`);
