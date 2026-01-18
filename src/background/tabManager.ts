import type { Tab, TabGroup, WindowState } from '../types';

export class TabManager {
    private debounceTimer: ReturnType<typeof setTimeout> | null = null;
    private readonly DEBOUNCE_MS = 200;

    async updateAll() {
        if (this.debounceTimer) clearTimeout(this.debounceTimer);

        this.debounceTimer = setTimeout(async () => {
            await this.performUpdate();
        }, this.DEBOUNCE_MS);
    }

    private async performUpdate() {
        try {
            const windows = await chrome.windows.getAll({ populate: true } as any);

            const windowsData: Record<string, WindowState> = {};

            for (const win of windows) {
                if (!win.id) continue;

                let groups: TabGroup[] = [];
                try {
                    // @ts-ignore
                    const rawGroups = await chrome.tabGroups.query({ windowId: win.id });
                    groups = rawGroups.map((g: any) => ({
                        id: g.id,
                        title: g.title,
                        color: g.color,
                        windowId: win.id!
                    }));
                } catch (e) {
                    console.warn('Failed to fetch tab groups', e);
                }

                const tabs: Tab[] = (win.tabs || []).map(t => ({
                    id: t.id!,
                    url: t.url || '',
                    title: t.title || '',
                    favIconUrl: t.favIconUrl,
                    pinned: t.pinned,
                    groupId: t.groupId,
                    windowId: t.windowId,
                    index: t.index
                }));

                windowsData[win.id.toString()] = {
                    windowId: win.id,
                    deviceName: `Window ${win.id}`,
                    lastUpdated: Date.now(),
                    tabs,
                    groups
                };
            }

            await chrome.storage.local.set({ windows: windowsData });
        } catch (err) {
            console.error('Error updating tabs:', err);
        }
    }
}

export const tabManager = new TabManager();
