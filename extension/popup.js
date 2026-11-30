const api = globalThis.browser ?? globalThis.chrome;
const $in = document.getElementById("in");
const $out = document.getElementById("out");

function update() {
  const url = cleanGitUrl($in.value);
  $out.textContent = url || ($in.value.trim() ? "Not a recognizable git URL" : "");
  $out.className = url || !$in.value.trim() ? "" : "err";
  return url;
}

$in.addEventListener("input", update);
$in.addEventListener("keydown", (e) => { if (e.key === "Enter") open(); });
document.getElementById("open").onclick = open;
document.getElementById("copy").onclick = async () => {
  const url = update();
  if (url) { await navigator.clipboard.writeText(url); $out.textContent = "Copied: " + url; }
};

function open() {
  const url = update();
  if (url) { api.tabs.create({ url }); window.close(); }
}

// Prefill from clipboard if it looks like a git URL.
navigator.clipboard?.readText?.().then((t) => {
  if (!$in.value && cleanGitUrl(t)) { $in.value = t.trim(); update(); }
}).catch(() => {});
