import React, { useEffect } from 'react';
import { Layout, Typography } from 'antd';
import { DndContext, DragOverlay, useSensor, useSensors, PointerSensor } from '@dnd-kit/core';
import type { DragEndEvent } from '@dnd-kit/core';
import { useHiTabStore } from '../store/useStore';
import { WindowColumn } from './components/WindowColumn';
import { TabCard } from './components/TabCard';
import type { Tab } from '../types';

const { Header, Content } = Layout;
const { Title } = Typography;

const Dashboard: React.FC = () => {
    const { windows, currentWindowId, init } = useHiTabStore();
    const [activeTab, setActiveTab] = React.useState<Tab | null>(null);

    useEffect(() => {
        init();
    }, [init]);

    const sensors = useSensors(
        useSensor(PointerSensor, {
            activationConstraint: {
                distance: 5,
            },
        })
    );

    const handleDragStart = (event: any) => {
        setActiveTab(event.active.data.current?.tab);
    };

    const handleDragEnd = async (event: DragEndEvent) => {
        const { active, over } = event;
        setActiveTab(null);

        if (!over) return;

        const tab = active.data.current?.tab as Tab;
        const targetWindowId = over.data.current?.windowId as number;

        if (tab && targetWindowId && tab.windowId !== targetWindowId) {
            // "Teleport" logic
            try {
                // 1. Create tab in target window
                await chrome.tabs.create({
                    windowId: targetWindowId,
                    url: tab.url,
                    active: true
                });
                // 2. Remove from source window
                await chrome.tabs.remove(tab.id);
            } catch (err) {
                console.error("Failed to move tab", err);
            }
        }
    };

    const windowList = Object.values(windows).sort((a, b) => {
        // Put current window first
        if (a.windowId === currentWindowId) return -1;
        if (b.windowId === currentWindowId) return 1;
        return a.lastUpdated > b.lastUpdated ? -1 : 1;
    });

    return (
        <DndContext
            sensors={sensors}
            onDragStart={handleDragStart}
            onDragEnd={handleDragEnd}
        >
            <Layout style={{ minHeight: '100vh', background: '#000' }}>
                <Header style={{
                    display: 'flex',
                    alignItems: 'center',
                    borderBottom: '1px solid #303030',
                    background: 'rgba(20, 20, 20, 0.8)',
                    backdropFilter: 'blur(10px)',
                    position: 'sticky',
                    top: 0,
                    zIndex: 10,
                    justifyContent: 'space-between'
                }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                        <div style={{ fontSize: 24 }}>🔄</div>
                        <Title level={3} style={{ color: 'white', margin: 0 }}>Hi Tab</Title>
                    </div>
                    <div style={{ color: '#fff' }}>
                        {windowList.length} Connected Windows
                    </div>
                </Header>
                <Content style={{ padding: '24px', overflowX: 'auto' }}>
                    <div style={{ display: 'flex', gap: 24, height: 'calc(100vh - 112px)', alignItems: 'flex-start' }}>
                        {windowList.map(win => (
                            <WindowColumn
                                key={win.windowId}
                                window={win}
                                isCurrent={win.windowId === currentWindowId}
                            />
                        ))}
                        {windowList.length === 0 && (
                            <div style={{ color: 'white', padding: 20 }}>
                                Loading windows...
                            </div>
                        )}
                    </div>
                </Content>

                <DragOverlay>
                    {activeTab ? <TabCard tab={activeTab} /> : null}
                </DragOverlay>
            </Layout>
        </DndContext>
    );
};

export default Dashboard;
