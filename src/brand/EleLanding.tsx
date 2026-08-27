import { useState } from 'react';
import { useBrandLogin, type LandingProps } from '@mudlet/mudlet-web';
import './EleLanding.css';

/**
 * Custom branded login screen.
 *
 * Swap APP_NAME / TAGLINE for your own game's name and one-line pitch.
 * Everything else (palette, type, layout) lives in EleLanding.css —
 * tweak the CSS variables at the top of that file to retune the mood
 * without touching this markup.
 */
const APP_NAME = 'Elephant Mud';
const TAGLINE = '';

export function EleLanding({ openProfile, ensureBrandProfile }: LandingProps) {
    const { account, setAccount, password, setPassword, enter } = useBrandLogin({
        openProfile,
        ensureBrandProfile,
    });
    const [connecting, setConnecting] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setConnecting(true);
        try {
            await enter(true);
        } finally {
            setConnecting(false);
        }
    };

    const handleOffline = async () => {
        setConnecting(true);
        try {
            await enter(false);
        } finally {
            setConnecting(false);
        }
    };

    return (
        <div className="elephant-scene">
            <div className="elephant-vignette" aria-hidden="true" />
            <div className="elephant-glow" aria-hidden="true" />

            <main className="elephant-card" role="main">
                <h1 className="elephant-wordmark">{APP_NAME}</h1>

                {/* Signature element: carved sigil divider */}
                <svg
                    className="elephant-sigil"
                    viewBox="0 0 160 40"
                    aria-hidden="true"
                    focusable="false"
                >
                    <line x1="0" y1="20" x2="58" y2="20" className="elephant-sigil-line" />
                    <line x1="102" y1="20" x2="160" y2="20" className="elephant-sigil-line" />
                    <g className="elephant-sigil-mark">
                        <path d="M80 6 L92 20 L80 34 L68 20 Z" />
                        <path d="M80 14 L86 20 L80 26 L74 20 Z" className="elephant-sigil-core" />
                    </g>
                </svg>

                <p className="elephant-tagline">{TAGLINE}</p>

                <form className="elephant-form" onSubmit={handleSubmit}>
                    <label className="elephant-field">
                        <span className="elephant-label">Name</span>
                        <input
                            type="text"
                            value={account}
                            onChange={e => setAccount(e.target.value)}
                            autoComplete="username"
                            autoFocus
                            required
                        />
                    </label>

                    <label className="elephant-field">
                        <span className="elephant-label">Passphrase</span>
                        <input
                            type="password"
                            value={password}
                            onChange={e => setPassword(e.target.value)}
                            autoComplete="current-password"
                            required
                        />
                    </label>

                    <div className="elephant-actions">
                        <button type="submit" className="elephant-button elephant-button-primary" disabled={connecting}>
                            {connecting ? 'Crossing the threshold…' : 'Enter the Realm'}
                        </button>
                        <button
                            type="button"
                            className="elephant-button elephant-button-ghost"
                            onClick={handleOffline}
                            disabled={connecting}
                        >
                            Open offline
                        </button>
                    </div>
                </form>

                <p className="elephant-status">Tread heavy. Remelephant everything</p>
            </main>
        </div>
    );
}
