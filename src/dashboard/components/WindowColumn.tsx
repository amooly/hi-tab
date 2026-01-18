import React from 'react';
import { useDroppable } from '@dnd-kit/core';
import { Typography, Tag, Space } from 'antd';
import { Laptop } from 'lucide-react';
import type { WindowState } from '../../types';
import { TabCard } from './TabCard';

interface WindowColumnProps {
    window: WindowState;
    isCurrent: boolean;
}

const { Text } = Typography;

export const WindowColumn: React.FC<WindowColumnProps> = ({ window, isCurrent }) => {
    const { setNodeRef, isOver } = useDroppable({
        id: `window-${window.windowId}`,
        data: { windowId: window.windowId }
    });

    return (
        <div
            ref={setNodeRef}
            style={{
                width: 320,
                minWidth: 320,
                background: isOver ? '#1f1f1f' : '#141414',
                borderRadius: 8,
                border: isOver ? '1px dashed #1677ff' : '1px solid #303030',
                display: 'flex',
                flexDirection: 'column',
                maxHeight: '100%',
                transition: 'background 0.2s, border 0.2s'
            }}
        >
            {/* Column Header */}
            <div style={{ padding: '16px', borderBottom: '1px solid #303030', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Space>
                    <Laptop size={16} color={isCurrent ? '#4ade80' : '#888'} />
                    <Text strong style={{ color: 'white' }}>
                        {isCurrent ? 'Current Window' : window.deviceName}
                    </Text>
                </Space>
                <Tag color="blue">{window.tabs.length} Tabs</Tag>
            </div>

            {/* Tabs List */}
            <div style={{ padding: 12, overflowY: 'auto', flex: 1 }}>
                {window.tabs.map(tab => (
                    <TabCard key={tab.id} tab={tab} />
                ))}

                {window.tabs.length === 0 && (
                    <div style={{ textAlign: 'center', padding: 20, color: '#444' }}>
                        <Text style={{ color: '#444' }}>No tabs here</Text>
                    </div>
                )}
            </div>
        </div>
    );
};
