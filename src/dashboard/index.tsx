import React from 'react'
import ReactDOM from 'react-dom/client'
import { ConfigProvider, theme } from 'antd'
import Dashboard from './Dashboard'

ReactDOM.createRoot(document.getElementById('root')!).render(
    <React.StrictMode>
        <ConfigProvider theme={{ algorithm: theme.darkAlgorithm }}>
            <Dashboard />
        </ConfigProvider>
    </React.StrictMode>,
)
