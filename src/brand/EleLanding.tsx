import { useMemo, useRef, useState } from 'react';
import { useBrandLogin, type LandingProps } from '@mudlet/mudlet-web';
import './EleLanding.css';

/**
 * Custom branded login screen.
 *
 * Swap APP_NAME for your own game's name. Palette, type, and layout
 * live in EleLanding.css — tweak the CSS variables at the top of that
 * file to retune the mood without touching this markup.
 */
const APP_NAME = 'Elephant Mud';

/**
 * One line is picked at random on every load. Add, remove, or rewrite
 * freely — keep them short (they wrap to two lines at most on mobile).
 */
const TAGLINES = [
    'Where memory is eternal and the mud runs deep.',
    'A herd never forgets — will you?',
    'Ancient tusks, older secrets, endless realms.',
    'Some legends are carved. Yours will be trumpeted.',
    'The swamp remembers what the throne forgot.',
    'Every root you touch remembers your name.',
    'Grey giants walk where kingdoms buried their sins.',
    'The mud does not forget the shape of things.',
    'Wander far — the elephants never lose the trail.',
    'In the deep mire, even memory has weight.',
    'Follow the tusks. Forget the map.',
    'Old bones, older grudges, endless quests.',
    'Nothing is truly lost here. It only sinks in deeper.',
];

/** Stable, once-per-mount random pick — re-rendering the form (typing, focus) must not reshuffle it. */
function pickOne(pool: string[]): string {
    return pool[Math.floor(Math.random() * pool.length)];
}

/** Ember particle field. Pure CSS animation; positions/timings randomised once and left alone. */
const EMBER_COUNT = 16;

type Ember = {
    left: number;
    size: number;
    duration: number;
    delay: number;
    drift: number;
};

function makeEmbers(count: number): Ember[] {
    return Array.from({ length: count }, () => ({
        left: Math.random() * 100,
        size: 2 + Math.random() * 3,
        duration: 9 + Math.random() * 10,
        delay: Math.random() * -18,
        drift: (Math.random() - 0.5) * 60,
    }));
}

export function EleLanding({ openProfile, ensureBrandProfile }: LandingProps) {
    const { account, setAccount, password, setPassword, enter } = useBrandLogin({
        openProfile,
        ensureBrandProfile,
    });
    const [connecting, setConnecting] = useState(false);
    const [tagline] = useState(() => pickOne(TAGLINES));
    const embers = useMemo(() => makeEmbers(EMBER_COUNT), []);
    const sceneRef = useRef<HTMLDivElement>(null);

    // Subtle pointer-driven parallax on the ambient glow. Cheap: direct style
    // writes via ref, no re-render, and it's ignored entirely on touch/reduced motion.
    const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
        if (e.pointerType !== 'mouse' || !sceneRef.current) return;
        const { innerWidth, innerHeight } = window;
        const x = (e.clientX / innerWidth - 0.5) * 2;
        const y = (e.clientY / innerHeight - 0.5) * 2;
        sceneRef.current.style.setProperty('--parallax-x', `${x * 14}px`);
        sceneRef.current.style.setProperty('--parallax-y', `${y * 14}px`);
    };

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
        <div className="elephant-scene" ref={sceneRef} onPointerMove={handlePointerMove}>
            <div className="elephant-vignette" aria-hidden="true" />
            <div className="elephant-grain" aria-hidden="true" />
            <div className="elephant-skin-texture" aria-hidden="true" />
            <div className="elephant-glow" aria-hidden="true" />

            <div className="elephant-embers" aria-hidden="true">
                {embers.map((ember, i) => (
                    <span
                        key={i}
                        className="elephant-ember"
                        style={
                            {
                                left: `${ember.left}%`,
                                width: `${ember.size}px`,
                                height: `${ember.size}px`,
                                animationDuration: `${ember.duration}s`,
                                animationDelay: `${ember.delay}s`,
                                '--drift': `${ember.drift}px`,
                            } as React.CSSProperties
                        }
                    />
                ))}
            </div>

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

                <p className="elephant-tagline">{tagline}</p>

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

                <p className="elephant-hint">
                    New to the herd? Any name and passphrase begins a fresh legend —
                    no separate sign-up required.
                </p>

                <p className="elephant-status" aria-live="polite">
                    {connecting ? 'Finding solid ground…' : 'Tread heavy. Remelephant everything.'}
                </p>
            </main>
        </div>
    );
}
