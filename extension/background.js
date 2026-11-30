if (typeof importScripts === "function" && typeof cleanGitUrl === "undefined") {
  importScripts("giturl.js");
}
const api = globalThis.browser ?? globalThis.chrome;

api.runtime.onInstalled.addListener(() => {
  api.contextMenus.create({ id: "open-git-url", title: "Open git URL in browser", contexts: ["selection", "link"] });
});

api.contextMenus.onClicked.addListener((info, tab) => {
  const url = cleanGitUrl(info.selectionText || info.linkUrl || "");
  if (url) api.tabs.create({ url, index: tab ? tab.index + 1 : undefined });
});

if (api.omnibox) {
  api.omnibox.onInputEntered.addListener((text, disposition) => {
    const url = cleanGitUrl(text);
    if (!url) return;
    if (disposition === "currentTab") api.tabs.update({ url });
    else api.tabs.create({ url, active: disposition !== "newBackgroundTab" });
  });
}
