/*
 * Hairline schematic of an air-gapped deployment: signed model bundles cross
 * the gap one way; inference, harness and ledger live inside the site boundary;
 * there is no outbound path.
 */

const ink = "var(--g-ink)";
const meta = "var(--g-meta)";
const signal = "var(--g-signal)";

function Box({ x, y, w, h, label, sub, accent = false }: { x: number; y: number; w: number; h: number; label: string; sub?: string; accent?: boolean }) {
    return (
        <g>
            <rect x={x} y={y} width={w} height={h} fill={accent ? "rgba(31,63,147,0.07)" : "var(--g-surface)"} stroke={accent ? signal : ink} strokeWidth={accent ? 1 : 0.6} />
            <text x={x + 16} y={y + 28} fontFamily="var(--g-display)" fontSize="19" fontWeight="300" fill={accent ? signal : ink}>
                {label}
            </text>
            {sub ? (
                <text x={x + 16} y={y + 50} fontFamily="var(--g-mono)" fontSize="11" letterSpacing="0.6" fill={meta}>
                    {sub.toUpperCase()}
                </text>
            ) : null}
        </g>
    );
}

export function AirGapDiagram() {
    return (
        <div className="-mx-5 overflow-x-auto px-5 sm:mx-0 sm:px-0" style={{ background: "var(--g-panel)" }}>
            <svg viewBox="0 0 1200 440" className="block h-auto w-full min-w-[820px]" role="img" aria-labelledby="airgap-title">
                <title id="airgap-title">
                    Signed model bundles cross the air gap one way into the site boundary, where model registry, inference, the harness and the
                    ledger run. There is no outbound path.
                </title>
                <defs>
                    <marker id="ag-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
                        <path d="M0 0L10 5L0 10" fill="none" stroke={ink} strokeWidth="1" />
                    </marker>
                    <marker id="ag-arrow-s" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
                        <path d="M0 0L10 5L0 10" fill="none" stroke={signal} strokeWidth="1.2" />
                    </marker>
                </defs>

                {/* outside */}
                <text x="40" y="52" fontFamily="var(--g-mono)" fontSize="11" letterSpacing="0.8" fill={meta}>
                    OUTSIDE THE SITE
                </text>
                <Box x={40} y={80} w={256} h={74} label="Model release" sub="open weights · licence checked" />
                <Box x={40} y={190} w={256} h={74} label="Signed bundle" sub="weights · adapters · evals" />
                <path d="M168 154 V186" stroke={ink} strokeWidth="0.6" markerEnd="url(#ag-arrow)" />

                {/* the gap */}
                <line x1="330" y1="40" x2="330" y2="410" stroke={ink} strokeWidth="0.6" strokeDasharray="3 6" />
                <line x1="346" y1="40" x2="346" y2="410" stroke={ink} strokeWidth="0.6" strokeDasharray="3 6" />
                <text x="338" y="430" textAnchor="middle" fontFamily="var(--g-mono)" fontSize="11" letterSpacing="0.8" fill={meta}>
                    AIR GAP
                </text>
                <path d="M296 227 H416" stroke={signal} strokeWidth="1.2" markerEnd="url(#ag-arrow-s)" className="g-flow-dash" />
                <text x="356" y="252" fontFamily="var(--g-mono)" fontSize="10.5" letterSpacing="0.6" fill={signal}>
                    ONE WAY
                </text>

                {/* site boundary */}
                <rect x="400" y="40" width="770" height="370" fill="none" stroke={ink} strokeWidth="1" />
                <text x="420" y="66" fontFamily="var(--g-mono)" fontSize="11" letterSpacing="0.8" fill={meta}>
                    SITE BOUNDARY · L3.5 INDUSTRIAL DMZ AND BELOW
                </text>

                <Box x={420} y={190} w={210} h={74} label="Model registry" sub="hash-pinned · versioned" />
                <Box x={680} y={90} w={230} h={74} label="Inference" sub="open-weight · site GPUs" />
                <Box x={680} y={290} w={230} h={74} label="Offline evals" sub="your test set · gate" />
                <Box x={950} y={170} w={200} h={114} label="Harness" sub="identity · policy" accent />
                <text x="966" y="252" fontFamily="var(--g-mono)" fontSize="11" letterSpacing="0.6" fill={signal}>
                    LEDGER · PERMITS
                </text>

                <path d="M630 210 C655 210 655 127 676 127" fill="none" stroke={ink} strokeWidth="0.6" markerEnd="url(#ag-arrow)" />
                <path d="M630 244 C655 244 655 327 676 327" fill="none" stroke={ink} strokeWidth="0.6" markerEnd="url(#ag-arrow)" />
                <path d="M910 127 C930 127 930 200 946 200" fill="none" stroke={ink} strokeWidth="0.6" markerEnd="url(#ag-arrow)" />
                <path d="M910 327 C930 327 930 256 946 256" fill="none" stroke={ink} strokeWidth="0.6" markerEnd="url(#ag-arrow)" />

                {/* OT and people */}
                <text x="960" y="318" fontFamily="var(--g-mono)" fontSize="10.5" letterSpacing="0.6" fill={meta}>
                    ↓ HISTORIAN · MES (READ)
                </text>
                <text x="960" y="340" fontFamily="var(--g-mono)" fontSize="10.5" letterSpacing="0.6" fill={meta}>
                    ↓ OPERATORS · APPROVERS
                </text>
                <text x="960" y="120" fontFamily="var(--g-mono)" fontSize="10.5" letterSpacing="0.6" fill={meta}>
                    ↑ SIEM (EVENTS STAY ON SITE)
                </text>

                {/* no outbound */}
                <path d="M1170 380 H1196" stroke={ink} strokeWidth="0.6" />
                <g transform="translate(1186 380)">
                    <circle r="9" fill="var(--g-paper)" stroke={ink} strokeWidth="0.6" />
                    <path d="M-4 -4L4 4M4 -4L-4 4" stroke={ink} strokeWidth="0.8" />
                </g>
                <text x="1160" y="400" textAnchor="end" fontFamily="var(--g-mono)" fontSize="10.5" letterSpacing="0.6" fill={meta}>
                    NO OUTBOUND PATH
                </text>
            </svg>
        </div>
    );
}
