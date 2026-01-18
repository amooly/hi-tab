export interface Tab {
    id: number;
    url: string;
    title: string;
    favIconUrl?: string;
    pinned: boolean;
    groupId: number; // -1 if no group
    windowId: number;
    index: number;
}

export interface TabGroup {
    id: number;
    title?: string;
    color?: string; // 'grey', 'blue', 'red', 'yellow', 'green', 'pink', 'purple', 'cyan', 'orange'
    windowId: number;
}

export interface WindowState {
    windowId: number;
    deviceName: string; // "Window <id>" or custom name
    lastUpdated: number;
    tabs: Tab[];
    groups: TabGroup[];
}

export interface StorageData {
    windows: Record<string, WindowState>; // key is windowId
}
