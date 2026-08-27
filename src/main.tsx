import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@mudlet/mudlet-web/styles.css';
import { MudletWebApp } from '@mudlet/mudlet-web';
import { EmbervaleLanding } from './EmbervaleLanding';

import eleUiPackage from './assets/EleUI2.mpackage?url';
import { EleLanding } from './brand/EleLanding';

createRoot(document.getElementById('root')!).render(
    <StrictMode>
        <MudletWebApp brand={{
            appName: 'EleMudWeb',
	    proxyUrl: 'wss://mudix-proxy.tdk1069.workers.dev',
            mud: { mode: 'mud', host: 'embervale.example', port: 4000 },
            profileMode: 'perLogin',
            // Exactly these — a brand list replaces the stock defaults entirely.
            packages: [
                { 
			name: 'EleUI2', 
			filename: 'EleUI2.mpackage', 
			url: eleUiPackage, 
			version: '1.98.0', 
			removable: false },
            ],
            Landing: EleLanding,
        }} />
    </StrictMode>,
);
