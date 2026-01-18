import React from 'react';
import { useDraggable } from '@dnd-kit/core';
import { Card, Typography, Button, Avatar } from 'antd';
import { X, GripVertical } from 'lucide-react';
import type { Tab } from '../../types';

interface TabCardProps {
    tab: Tab;
}

const { Text } = Typography;

export const TabCard: React.FC<TabCardProps> = ({ tab }) => {
    const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
        id: `tab-${tab.id}`,
        data: { tab }
    });

    const style = transform ? {
        transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
        zIndex: 1000,
        opacity: isDragging ? 0.5 : 1,
    } : undefined;

    const handleClose = (e: React.MouseEvent) => {
        e.stopPropagation();
        chrome.tabs.remove(tab.id);
    };

    return (
        <div ref={setNodeRef} style={{ ...style, marginBottom: 8 }} {...attributes} {...listeners}>
            <Card
                size="small"
                style={{ cursor: 'grab', background: '#262626', borderColor: '#303030' }}
                bodyStyle={{ padding: '8px 12px', display: 'flex', alignItems: 'center', gap: 8 }}
            >
                <div style={{ color: '#666' }}><GripVertical size={14} /></div>

                <Avatar
                    src={tab.favIconUrl}
                    size={20}
                    shape="square"
                    style={{ flexShrink: 0, backgroundColor: '#444' }}
                >
                    {tab.title.charAt(0)}
                </Avatar>

                <div style={{ flex: 1, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
                    <Text ellipsis style={{ color: '#e0e0e0', fontSize: 13 }}>{tab.title}</Text>
                    <Text ellipsis style={{ color: '#888', fontSize: 10 }}>{new URL(tab.url).hostname}</Text>
                </div>

                <Button
                    type="text"
                    icon={<X size={14} color="#666" />}
                    size="small"
                    onPointerDown={(e) => e.stopPropagation()} // Prevent drag start on button
                    onClick={handleClose}
                />
            </Card>
        </div>
    );
};
