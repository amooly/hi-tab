import React from 'react'
import ReactDOM from 'react-dom/client'
import { ConfigProvider, theme } from 'antd'
import Popup from './Popup'

ReactDOM.createRoot(document.getElementById('root')!).render(
    <React.StrictMode>
        <ConfigProvider theme={{ algorithm: theme.darkAlgorithm }}>
            <Popup />
        </ConfigProvider>
    </React.StrictMode>,
)
