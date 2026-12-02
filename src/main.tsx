import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@mudlet/mudlet-web/styles.css';
import { MudletWebApp } from '@mudlet/mudlet-web';

import eleUiPackage from './EleUI2.mpackage?url';
import { EleLanding } from './brand/EleLanding';

createRoot(document.getElementById('root')!).render(
    <StrictMode>
        <MudletWebApp brand={{
            appName: 'EleMudWeb',
	    proxyUrl: 'wss://mudix-proxy.tdk1069.workers.dev',
            mud: { mode: 'mud', host: 'elephant.org', port: 4444 },
            profileMode: 'perLogin',
            // Exactly these — a brand list replaces the stock defaults entirely.
            packages: [
                { 
			name: 'EleUI2', 
			filename: 'EleUI2.mpackage', 
			url: eleUiPackage, 
			version: '1.95.1', 
			removable: false },
            ],
            Landing: EleLanding,
        }} />
    </StrictMode>,
);
