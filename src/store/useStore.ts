import { create } from 'zustand';
import type { WindowState } from '../types';

interface HiTabState {
    windows: Record<string, WindowState>;
    currentWindowId: number | null;
    init: () => Promise<void>;
    fetchAll: () => Promise<void>;
}

export const useHiTabStore = create<HiTabState>((set) => ({
    windows: {},
    currentWindowId: null,

    init: async () => {
        // Get current window
        if (typeof chrome !== 'undefined' && chrome.windows) {
            const current = await chrome.windows.getCurrent();
            set({ currentWindowId: current.id });
        }

        // Initial fetch
        const data = await chrome.storage.local.get('windows');
        if (data.windows) {
            set({ windows: data.windows as Record<string, WindowState> });
        }

        // Listen for changes
        chrome.storage.onChanged.addListener((changes, area) => {
            if (area === 'local' && changes.windows) {
                set({ windows: changes.windows.newValue as Record<string, WindowState> });
            }
        });
    },

    fetchAll: async () => {
        const data = await chrome.storage.local.get('windows');
        if (data.windows) {
            set({ windows: data.windows as Record<string, WindowState> });
        }
    }
}));
