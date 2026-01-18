import { tabManager } from './tabManager';

console.log("Hi Tab Background Service Worker Started");

// Initial sync
chrome.runtime.onInstalled.addListener(() => {
    console.log("Extension installed");
    tabManager.updateAll();
});

chrome.runtime.onStartup.addListener(() => {
    tabManager.updateAll();
});

// Tab Listeners
chrome.tabs.onCreated.addListener(() => tabManager.updateAll());
chrome.tabs.onUpdated.addListener(() => tabManager.updateAll());
chrome.tabs.onRemoved.addListener(() => tabManager.updateAll());
chrome.tabs.onMoved.addListener(() => tabManager.updateAll());
chrome.tabs.onAttached.addListener(() => tabManager.updateAll());
chrome.tabs.onDetached.addListener(() => tabManager.updateAll());
chrome.tabs.onReplaced.addListener(() => tabManager.updateAll());

// Group Listeners
if (chrome.tabGroups) {
    chrome.tabGroups.onCreated.addListener(() => tabManager.updateAll());
    chrome.tabGroups.onUpdated.addListener(() => tabManager.updateAll());
    chrome.tabGroups.onRemoved.addListener(() => tabManager.updateAll());
}

// Window Listeners (Close/Create)
chrome.windows.onCreated.addListener(() => tabManager.updateAll());
chrome.windows.onRemoved.addListener(() => tabManager.updateAll());
