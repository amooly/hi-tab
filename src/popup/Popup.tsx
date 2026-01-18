import React, { useEffect } from 'react';
import { List, Button, Avatar, Typography } from 'antd';
import { useHiTabStore } from '../store/useStore';
import { ExternalLink, X } from 'lucide-react';

const { Text, Title } = Typography;

const Popup: React.FC = () => {
    const { windows, currentWindowId, init } = useHiTabStore();

    useEffect(() => {
        init();
    }, [init]);

    const currentWindow = currentWindowId ? windows[currentWindowId.toString()] : null;
    const tabs = currentWindow?.tabs || [];

    const handleOpenDashboard = () => {
        chrome.tabs.create({ url: 'src/dashboard/index.html' });
    };

    const handleCloseTab = (tabId: number) => {
        chrome.tabs.remove(tabId);
    };

    const handleActivateTab = (tabId: number) => {
        chrome.tabs.update(tabId, { active: true });
    }

    return (
        <div style={{ width: 350, height: 500, display: 'flex', flexDirection: 'column', background: '#141414' }}>
            {/* Header */}
            <div style={{ padding: '16px', borderBottom: '1px solid #303030', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Title level={4} style={{ margin: 0, color: 'white' }}>Hi Tab</Title>
                <Button
                    type="primary"
                    size="small"
                    icon={<ExternalLink size={14} />}
                    onClick={handleOpenDashboard}
                >
                    Dashboard
                </Button>
            </div>

            {/* Tab List */}
            <div style={{ flex: 1, overflowY: 'auto' }}>
                <List
                    itemLayout="horizontal"
                    dataSource={tabs}
                    renderItem={(item) => (
                        <List.Item
                            style={{ padding: '8px 16px', borderBottom: '1px solid #222', cursor: 'pointer' }}
                            actions={[
                                <Button
                                    type="text"
                                    icon={<X size={14} color="#666" />}
                                    size="small"
                                    onClick={(e) => { e.stopPropagation(); handleCloseTab(item.id); }}
                                />
                            ]}
                            onClick={() => handleActivateTab(item.id)}
                        >
                            <List.Item.Meta
                                avatar={
                                    <Avatar
                                        src={item.favIconUrl}
                                        shape="square"
                                        size="small"
                                        style={{ backgroundColor: '#333' }}
                                    >
                                        {item.title.charAt(0)}
                                    </Avatar>
                                }
                                title={
                                    <Text ellipsis style={{ color: '#e0e0e0', maxWidth: 200, display: 'block' }}>
                                        {item.title}
                                    </Text>
                                }
                                description={
                                    <Text ellipsis style={{ color: '#666', fontSize: 11 }}>
                                        {new URL(item.url).hostname}
                                    </Text>
                                }
                            />
                        </List.Item>
                    )}
                />
            </div>

            {/* Footer / Stats */}
            <div style={{ padding: '8px 16px', borderTop: '1px solid #303030', backgroundColor: '#1f1f1f' }}>
                <Text style={{ color: '#666', fontSize: 12 }}>
                    {tabs.length} open tabs • {Object.keys(windows).length} connected windows
                </Text>
            </div>
        </div>
    );
};

export default Popup;
