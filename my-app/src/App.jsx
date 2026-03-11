import { useState } from "react";

const NAV_ITEMS = [
	{ id: "home",       label: "Home",       icon: HomeIcon,      badge: null },
	{ id: "library",    label: "Library",    icon: LibraryIcon,   badge: null },
	{ id: "image",      label: "Image",      icon: ImageIcon,     badge: null },
	{ id: "video",      label: "Video",      icon: VideoIcon,     badge: null },
	{ id: "blueprints", label: "Blueprints", icon: BlueprintIcon, badge: "NEW" },
	{ id: "upscaler",   label: "Upscaler",   icon: UpscalerIcon,  badge: null },
	{ id: "flowstate",  label: "Flow State", icon: FlowStateIcon, badge: null, dividerAfter: true },
	{ id: "plans",      label: "Plans",      icon: PlansIcon,     badge: null },
	{ id: "api",        label: "API",        icon: ApiIcon,       badge: null },
	{ id: "whatsnew",   label: "What's new", icon: WhatsNewIcon,  badge: null },
];

const TOOL_SHORTCUTS = [
	{ label: "Image",      icon: ImageIcon },
	{ label: "Video",      icon: VideoIcon },
	{ label: "Blueprints", icon: BlueprintIcon, badge: "NEW" },
	{ label: "Flow State", icon: FlowStateIcon },
	{ label: "Upscaler",   icon: UpscalerIcon },
	{ label: "Canvas",     icon: CanvasIcon },
	{ label: "Draw",       icon: DrawIcon },
];

// ── Icons ─────────────────────────────────────────────
function DaVinciLogo({ s = 28 }) {
	return (
		<svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"
			 strokeLinecap="round" strokeLinejoin="round">
			{/* The outer circle remains as a subtle guide */}
			<circle cx="12" cy="12" r="10" strokeOpacity="0.2" strokeDasharray="2 2"/>

			{/* A stylized 'D' for Demo */}
			<path d="M9 7v10h3a5 5 0 0 0 0-10H9z" />

			{/* A small dot to maintain the aesthetic of the original logo */}
			<circle cx="12" cy="12" r="0.5" fill="currentColor"/>
		</svg>
	);
}

function HomeIcon({ s = 24 }) {
	return <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9.5L12 3l9 6.5V20a1 1 0 01-1 1H4a1 1 0 01-1-1V9.5z"/><path d="M9 21V12h6v9"/></svg>;
}
function LibraryIcon({ s = 24 }) {
	return <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>;
}
function ImageIcon({ s = 24 }) {
	return <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>;
}
function VideoIcon({ s = 24 }) {
	return <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="5" width="14" height="14" rx="2"/><polygon points="22 8 16 12 22 16 22 8"/></svg>;
}
function BlueprintIcon({ s = 24 }) {
	return <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 9h6M9 12h6M9 15h4"/><path d="M3 9h2M3 12h2M3 15h2"/></svg>;
}
function UpscalerIcon({ s = 24 }) {
	return <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg>;
}
function FlowStateIcon({ s = 24 }) {
	return <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M5 9V5h4M15 5h4v4M19 15v4h-4M9 19H5v-4"/><rect x="9" y="9" width="6" height="6" rx="1"/></svg>;
}
function PlansIcon({ s = 24 }) {
	return <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6z"/></svg>;
}
function ApiIcon({ s = 24 }) {
	return <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="4" width="20" height="12" rx="2"/><path d="M8 20h8M12 16v4"/><path d="M7 9l-2 2 2 2M17 9l2 2-2 2M13 8l-2 6"/></svg>;
}
function WhatsNewIcon({ s = 24 }) {
	return <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>;
}
function MoreIcon({ s = 20 }) {
	return <svg width={s} height={s} viewBox="0 0 24 24" fill="currentColor"><circle cx="5" cy="12" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="19" cy="12" r="2"/></svg>;
}
function CanvasIcon({ s = 24 }) {
	return <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/></svg>;
}
function DrawIcon({ s = 24 }) {
	return <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M17 3a2.83 2.83 0 114 4L7.5 20.5 2 22l1.5-5.5L17 3z"/></svg>;
}
function SparkleIcon({ s = 18 }) {
	return <svg width={s} height={s} viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l1.5 5.5L19 9l-5.5 1.5L12 16l-1.5-5.5L5 9l5.5-1.5z"/></svg>;
}
function PromptIcon({ s = 18 }) {
	return <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/><path d="M14 3l7 7"/></svg>;
}
function ChatIcon({ s = 20 }) {
	return <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/></svg>;
}
function ChevronRightIcon({ s = 14 }) {
	return <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"/></svg>;
}

// ── More flyout items ─────────────────────────────────
const MORE_ITEMS = [
	{ label: "Realtime Canvas",     desc: "Turn your sketches into art",           icon: ({ s=20 }) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/><path d="M15 6l3 3-3 3"/></svg> },
	{ label: "Realtime Generation", desc: "Generates images as you type",          icon: ({ s=20 }) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="6" cy="6" r="2"/><circle cx="18" cy="6" r="2"/><circle cx="6" cy="18" r="2"/><circle cx="18" cy="18" r="2"/><path d="M8 6h8M6 8v8M18 8v8M8 18h8"/></svg> },
	{ label: "Canvas Editor",       desc: "Edit and refine AI creations",          icon: ({ s=20 }) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 3v18M15 3v18M3 9h18M3 15h18"/></svg> },
	{ label: "Models & Training",   desc: "Customize, train, and discover models", icon: ({ s=20 }) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg> },
];
const MORE_SECONDARY = [
	{ label: "Learn",        desc: "Explore tutorials and walkthroughs", icon: ({ s=20 }) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3.33 2 8.67 2 12 0v-5"/></svg> },
	{ label: "FAQ and Help", desc: "Find answers and get support",       icon: ({ s=20 }) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 015.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg> },
];

// Social icons as SVGs (matching the real ones)
const SOCIAL_ICONS = [
	// Globe
	({ s=16 }) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 010 20M12 2a15.3 15.3 0 000 20"/></svg>,
	// Discord
	({ s=16 }) => <svg width={s} height={s} viewBox="0 0 24 24" fill="currentColor"><path d="M20.317 4.37a19.791 19.791 0 00-4.885-1.515.074.074 0 00-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 00-5.487 0 12.64 12.64 0 00-.617-1.25.077.077 0 00-.079-.037A19.736 19.736 0 003.677 4.37a.07.07 0 00-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 00.031.057 19.9 19.9 0 005.993 3.03.078.078 0 00.084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 00-.041-.106 13.107 13.107 0 01-1.872-.892.077.077 0 01-.008-.128 10.2 10.2 0 00.372-.292.074.074 0 01.077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 01.078.01c.12.098.246.198.373.292a.077.077 0 01-.006.127 12.299 12.299 0 01-1.873.892.077.077 0 00-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 00.084.028 19.839 19.839 0 006.002-3.03.077.077 0 00.032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 00-.031-.03z"/></svg>,
	// Reddit
	({ s=16 }) => <svg width={s} height={s} viewBox="0 0 24 24" fill="currentColor"><path d="M12 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0zm5.01 4.744c.688 0 1.25.561 1.25 1.249a1.25 1.25 0 0 1-2.498.056l-2.597-.547-.8 3.747c1.824.07 3.48.632 4.674 1.488.308-.309.73-.491 1.207-.491.968 0 1.754.786 1.754 1.754 0 .716-.435 1.333-1.01 1.614a3.111 3.111 0 0 1 .042.52c0 2.694-3.13 4.87-7.004 4.87-3.874 0-7.004-2.176-7.004-4.87 0-.183.015-.366.043-.534A1.748 1.748 0 0 1 4.028 12c0-.968.786-1.754 1.754-1.754.463 0 .898.196 1.207.49 1.207-.883 2.878-1.43 4.744-1.487l.885-4.182a.342.342 0 0 1 .14-.197.35.35 0 0 1 .238-.042l2.906.617a1.214 1.214 0 0 1 1.108-.701zM9.25 12C8.561 12 8 12.562 8 13.25c0 .687.561 1.248 1.25 1.248.687 0 1.248-.561 1.248-1.249 0-.688-.561-1.249-1.249-1.249zm5.5 0c-.687 0-1.248.561-1.248 1.25 0 .687.561 1.248 1.249 1.248.688 0 1.249-.561 1.249-1.249 0-.687-.562-1.249-1.25-1.249zm-5.466 3.99a.327.327 0 0 0-.231.094.33.33 0 0 0 0 .463c.842.842 2.484.913 2.961.913.477 0 2.105-.056 2.961-.913a.361.361 0 0 0 .029-.463.33.33 0 0 0-.464 0c-.547.533-1.684.73-2.512.73-.828 0-1.979-.196-2.512-.73a.326.326 0 0 0-.232-.095z"/></svg>,
	// X
	({ s=16 }) => <svg width={s} height={s} viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.734l7.736-8.842L2.25 2.25h6.186l4.258 5.63 5.55-5.63zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77z"/></svg>,
	// Facebook
	({ s=16 }) => <svg width={s} height={s} viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>,
	// Apple
	({ s=16 }) => <svg width={s} height={s} viewBox="0 0 24 24" fill="currentColor"><path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701"/></svg>,
	// Play Store
	({ s=16 }) => <svg width={s} height={s} viewBox="0 0 24 24" fill="currentColor"><path d="M3.18 23.76c.35.2.74.24 1.12.1l12.46-7.2-2.78-2.79zM.5 1.32C.19 1.66 0 2.18 0 2.86v18.28c0 .68.19 1.2.51 1.54l.08.08L10.28 12v-.22L.58 1.24zM20.24 10.09L17.1 8.27 14.1 11.1l3.03 3.03 3.12-1.8c.9-.52.9-1.73-.01-2.24zM4.3.14L16.76 7.34l-2.78 2.78L4.3.14z"/></svg>,
];

// ── More Flyout ────────────────────────────────────────
function MoreFlyout({ onClose }) {
	return (
		<>
			<div onClick={onClose} style={{ position: "fixed", inset: 0, zIndex: 29 }} />
			<div style={{
				position: "fixed",
				left: 80,
				top: 0,
				bottom: 0,
				zIndex: 30,
				width: 280,
				background: "#111216",
				borderRadius: 16,
				border: "1px solid rgba(255,255,255,0.08)",
				boxShadow: "8px 0 40px rgba(0,0,0,0.7)",
				display: "flex", flexDirection: "column",
				animation: "flyoutIn 0.15s ease both",
				overflow: "hidden",
			}}>
				<div style={{ padding: "20px 20px 12px" }}>
					<h2 style={{
						fontFamily: "'Barlow Condensed', sans-serif",
						fontWeight: 800, fontSize: 22, color: "#fff",
						letterSpacing: "0.08em", textTransform: "uppercase",
					}}>LEONARDO.AI</h2>
				</div>

				<div style={{ padding: "0 8px" }}>
					{MORE_ITEMS.map((item, i) => {
						const Icon = item.icon;
						return (
							<div key={i} style={{
								display: "flex", alignItems: "flex-start", gap: 14,
								padding: "10px 12px", borderRadius: 10, cursor: "pointer",
								transition: "background 0.12s",
							}}
								 onMouseEnter={e => e.currentTarget.style.background = "rgba(255,255,255,0.05)"}
								 onMouseLeave={e => e.currentTarget.style.background = "transparent"}
							>
								<div style={{ color: "rgba(255,255,255,0.65)", flexShrink: 0, marginTop: 1 }}><Icon s={20} /></div>
								<div>
									<p style={{ fontSize: 13, fontWeight: 600, color: "#fff", fontFamily: "'DM Sans', sans-serif", marginBottom: 2 }}>{item.label}</p>
									<p style={{ fontSize: 11, color: "rgba(255,255,255,0.4)", fontFamily: "'DM Sans', sans-serif", lineHeight: 1.4 }}>{item.desc}</p>
								</div>
							</div>
						);
					})}
				</div>

				<div style={{ height: 1, background: "rgba(255,255,255,0.07)", margin: "8px 20px" }} />

				<div style={{ padding: "0 8px" }}>
					{MORE_SECONDARY.map((item, i) => {
						const Icon = item.icon;
						return (
							<div key={i} style={{
								display: "flex", alignItems: "flex-start", gap: 14,
								padding: "10px 12px", borderRadius: 10, cursor: "pointer",
								transition: "background 0.12s",
							}}
								 onMouseEnter={e => e.currentTarget.style.background = "rgba(255,255,255,0.05)"}
								 onMouseLeave={e => e.currentTarget.style.background = "transparent"}
							>
								<div style={{ color: "rgba(255,255,255,0.65)", flexShrink: 0, marginTop: 1 }}><Icon s={20} /></div>
								<div>
									<p style={{ fontSize: 13, fontWeight: 600, color: "#fff", fontFamily: "'DM Sans', sans-serif", marginBottom: 2 }}>{item.label}</p>
									<p style={{ fontSize: 11, color: "rgba(255,255,255,0.4)", fontFamily: "'DM Sans', sans-serif", lineHeight: 1.4 }}>{item.desc}</p>
								</div>
							</div>
						);
					})}
				</div>

				{/* Footer pinned to bottom */}
				<div style={{ marginTop: "auto", borderTop: "1px solid rgba(255,255,255,0.07)", padding: "14px 20px" }}>
					<div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12, color: "rgba(255,255,255,0.35)", fontSize: 12, fontFamily: "'DM Sans', sans-serif" }}>
						{["Terms","DMCA","Affiliates"].map((t, i, arr) => (
							<span key={t} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <span style={{ cursor: "pointer", transition: "color 0.12s" }}
					  onMouseEnter={e => e.target.style.color="#fff"}
					  onMouseLeave={e => e.target.style.color="rgba(255,255,255,0.35)"}
				>{t}</span>
								{i < arr.length - 1 && <span style={{ opacity: 0.3 }}>|</span>}
              </span>
						))}
					</div>
					<div style={{ display: "flex", gap: 14, color: "rgba(255,255,255,0.35)", alignItems: "center" }}>
						{SOCIAL_ICONS.map((Icon, i) => (
							<span key={i} style={{ cursor: "pointer", display: "flex", transition: "color 0.12s", color: "rgba(255,255,255,0.35)" }}
								  onMouseEnter={e => e.currentTarget.style.color="#fff"}
								  onMouseLeave={e => e.currentTarget.style.color="rgba(255,255,255,0.35)"}
							>
                <Icon s={15} />
              </span>
						))}
					</div>
				</div>
			</div>
		</>
	);
}

// ── Sidebar item ───────────────────────────────────────
function SidebarItem({ item, active, onClick }) {
	const [hov, setHov] = useState(false);
	const Icon = item.icon;
	return (
		<button
			onClick={onClick}
			onMouseEnter={() => setHov(true)}
			onMouseLeave={() => setHov(false)}
			style={{
				width: "100%",
				display: "flex", flexDirection: "column",
				alignItems: "center", gap: 4,
				padding: "8px 4px",
				background: active ? "rgba(255,255,255,0.1)" : hov ? "rgba(255,255,255,0.05)" : "transparent",
				borderRadius: 10,
				border: "none",
				color: active ? "#fff" : hov ? "rgba(255,255,255,0.8)" : "rgba(255,255,255,0.5)",
				transition: "background 0.15s, color 0.15s",
				position: "relative",
				cursor: "pointer",
				flexShrink: 0,
			}}
		>
			{item.badge && (
				<div style={{
					position: "absolute", top: 2, left: "50%", transform: "translateX(-50%)",
					background: "#3ddc84", color: "#000",
					fontSize: 8, fontWeight: 800, letterSpacing: "0.05em",
					padding: "1px 5px", borderRadius: 4,
					fontFamily: "sans-serif", whiteSpace: "nowrap", lineHeight: 1.6,
				}}>NEW</div>
			)}
			<Icon s={20} />
			<span style={{
				fontSize: 11, fontWeight: active ? 600 : 400,
				lineHeight: 1.2, textAlign: "center",
				fontFamily: "'DM Sans', sans-serif",
			}}>{item.label}</span>
		</button>
	);
}

// ── Tool shortcut ──────────────────────────────────────
function ToolShortcut({ tool, delay }) {
	const [hov, setHov] = useState(false);
	const Icon = tool.icon;
	return (
		<div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8, animation: `fadeUp 0.35s ease ${delay}ms both` }}>
			<button
				onMouseEnter={() => setHov(true)}
				onMouseLeave={() => setHov(false)}
				style={{
					width: 62, height: 62, borderRadius: "50%",
					background: hov ? "rgba(255,255,255,0.14)" : "rgba(28,26,36,0.88)",
					border: "1px solid rgba(255,255,255,0.13)",
					color: hov ? "#fff" : "rgba(255,255,255,0.75)",
					display: "flex", alignItems: "center", justifyContent: "center",
					backdropFilter: "blur(12px)",
					transform: hov ? "translateY(-2px)" : "none",
					boxShadow: hov ? "0 6px 20px rgba(0,0,0,0.5)" : "0 2px 8px rgba(0,0,0,0.35)",
					transition: "all 0.18s",
					position: "relative", cursor: "pointer",
				}}
			>
				{tool.badge && (
					<div style={{
						position: "absolute", top: -6, left: "50%", transform: "translateX(-50%)",
						background: "#3ddc84", color: "#000",
						fontSize: 8, fontWeight: 800, padding: "1px 5px", borderRadius: 4,
						fontFamily: "sans-serif", whiteSpace: "nowrap", lineHeight: 1.6,
					}}>NEW</div>
				)}
				<Icon s={22} />
			</button>
			<span style={{
				fontSize: 12, color: "rgba(255,255,255,0.7)",
				fontFamily: "'DM Sans', sans-serif", fontWeight: 400,
				whiteSpace: "nowrap",
			}}>{tool.label}</span>
		</div>
	);
}

// ── App ────────────────────────────────────────────────
export default function App() {
	const [activeNav, setActiveNav] = useState("home");
	const [prompt, setPrompt] = useState("");
	const [focused, setFocused] = useState(false);
	const [showMore, setShowMore] = useState(false);

	return (
		<div style={{
			display: "flex", height: "100vh", width: "100vw",
			background: "#0a0a0e", overflow: "hidden",
			fontFamily: "'DM Sans', sans-serif",
			position: 'relative',
		}}>
			<style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;1,9..40,400&family=Barlow+Condensed:wght@700;800&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        button { cursor: pointer; }
        ::-webkit-scrollbar { height: 4px; width: 4px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.1); border-radius: 4px; }

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(14px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes flyoutIn {
          from { opacity: 0; transform: translateX(-6px); }
          to   { opacity: 1; transform: translateX(0); }
        }

        /* ── Rotating gradient border on search bar ── */
        @property --a {
          syntax: '<angle>';
          initial-value: 0deg;
          inherits: false;
        }
        @keyframes rotateBorder {
          to { --a: 360deg; }
        }
        .search-wrap {
          position: relative;
          border-radius: 14px;
        }
        .search-wrap::before {
          content: '';
          position: absolute;
          inset: -1.5px;
          border-radius: 15px;
          background: conic-gradient(
            from var(--a),
            transparent 0deg,
            transparent 20deg,
            rgba(92, 61, 232, 0.15) 70deg,
            rgba(100, 180, 255, 0.3) 88deg,
            rgba(100, 180, 255, 0.45) 90deg,
            transparent 95deg,
            transparent 200deg,
            rgba(92, 61, 232, 0.15) 250deg,
            rgba(100, 180, 255, 0.3) 268deg,
            rgba(100, 180, 255, 0.45) 270deg,
            transparent 275deg,
            transparent 360deg
          );
          animation: rotateBorder 10s linear infinite;
          z-index: 0;
        }
        .search-inner {
          position: relative;
          z-index: 1;
          border-radius: 13px;
          overflow: hidden;
        }
      `}</style>

			{/* ── SIDEBAR ───────────────────────────────── */}
			<aside style={{
				position: "absolute",
				top: 12,
				left: 12,
				bottom: 12,
				width: 72,
				background: "rgba(17, 18, 22, 0.95)", // Added slight transparency
				backdropFilter: "blur(8px)",          // Makes it feel "on top" of the image
				borderRadius: 16,
				display: "flex",
				flexDirection: "column",
				alignItems: "center",
				padding: "10px 6px",
				zIndex: 40,
				border: "1px solid rgba(255,255,255,0.08)",
				boxShadow: "4px 0 24px rgba(0,0,0,0.5)",
			}}>
				{/* Logo */}
				<div style={{
					width: 46, height: 46, borderRadius: "50%",
					background: "linear-gradient(145deg, #252530, #18181f)",
					border: "1.5px solid rgba(255,255,255,0.12)",
					display: "flex", alignItems: "center", justifyContent: "center",
					marginBottom: 10, flexShrink: 0,
					boxShadow: "0 2px 10px rgba(0,0,0,0.6)",
					cursor: "pointer",
					color: "#fff"
				}}>
					<DaVinciLogo s={28} />
				</div>

				{/* Nav items */}
				<nav style={{
					display: "flex", flexDirection: "column",
					alignItems: "stretch",
					flex: 1, width: "100%", gap: 2,
					overflowY: "auto", overflowX: "hidden",
				}}>
					{NAV_ITEMS.map(item => (
						<div key={item.id}>
							<SidebarItem
								item={item} active={activeNav === item.id}
								onClick={() => { setActiveNav(item.id); setShowMore(false); }}
							/>
							{item.dividerAfter && (
								<div style={{ height: 1, background: "rgba(255,255,255,0.08)", margin: "6px 8px" }} />
							)}
						</div>
					))}
				</nav>

				{showMore && <MoreFlyout onClose={() => setShowMore(false)} />}

				{/* More button */}
				<button
					onClick={() => setShowMore(v => !v)}
					style={{
						width: "100%", padding: "8px 4px", borderRadius: 10,
						background: showMore ? "rgba(255,255,255,0.1)" : "rgba(255,255,255,0.06)",
						border: "none",
						color: showMore ? "#fff" : "rgba(255,255,255,0.55)",
						display: "flex", flexDirection: "column", alignItems: "center", gap: 4,
						marginBottom: 8, marginTop: 4,
						transition: "background 0.15s, color 0.15s",
						cursor: "pointer",
					}}
					onMouseEnter={e => { if (!showMore) { e.currentTarget.style.background = "rgba(255,255,255,0.08)"; e.currentTarget.style.color = "rgba(255,255,255,0.8)"; }}}
					onMouseLeave={e => { if (!showMore) { e.currentTarget.style.background = "rgba(255,255,255,0.06)"; e.currentTarget.style.color = "rgba(255,255,255,0.55)"; }}}
				>
					<MoreIcon s={18} />
					<span style={{ fontSize: 10, fontFamily: "'DM Sans', sans-serif", fontWeight: 400 }}>More</span>
				</button>

				{/* Auth buttons */}
				<div style={{ display: "flex", flexDirection: "column", gap: 5, width: "100%" }}>
					<button style={{
						width: "100%", padding: "6px 0", borderRadius: 8,
						background: "transparent",
						border: "1px solid rgba(255,255,255,0.22)",
						color: "rgba(255,255,255,0.8)",
						fontSize: 11, fontWeight: 500,
						fontFamily: "'DM Sans', sans-serif",
						transition: "background 0.15s",
					}}
							onMouseEnter={e => e.currentTarget.style.background = "rgba(255,255,255,0.07)"}
							onMouseLeave={e => e.currentTarget.style.background = "transparent"}
					>Sign Up</button>
					<button style={{
						width: "100%", padding: "6px 0", borderRadius: 8,
						background: "#5c3de8",
						border: "none", color: "#fff",
						fontSize: 11, fontWeight: 600,
						fontFamily: "'DM Sans', sans-serif",
						boxShadow: "0 2px 10px rgba(92,61,232,0.4)",
						transition: "opacity 0.15s",
					}}
							onMouseEnter={e => e.currentTarget.style.opacity = "0.85"}
							onMouseLeave={e => e.currentTarget.style.opacity = "1"}
					>Sign In</button>
				</div>
			</aside>

			{/* ── HERO ──────────────────────────────────── */}
			<div style={{ flex: 1, position: "relative", minWidth: 0 }}>
				{/* BG */}
				<div style={{ position: "absolute", inset: 0, background: "linear-gradient(155deg, #3c1800 0%, #6a2600 20%, #251300 46%, #0e0d14 72%)", zIndex: 1, overflow: 'hidden', }} />
				<div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: "40%", background: "linear-gradient(to top, #0e0d14 0%, transparent 100%)", zIndex: 1 }} />
				<div style={{ position: "absolute", top: "-8%", right: "12%", width: 500, height: 500, borderRadius: "50%", background: "radial-gradient(circle, rgba(195,85,10,0.26) 0%, transparent 68%)", zIndex: 1, pointerEvents: "none" }} />

				{/* Content */}
				<div style={{
					position: "relative", zIndex: 2,
					display: "flex", flexDirection: "column",
					alignItems: "center", justifyContent: "center",
					height: "100%",
					animation: "fadeUp 0.45s ease both",
				}}>
					<h1 style={{
						fontFamily: "'Barlow Condensed', sans-serif",
						fontWeight: 800,
						fontSize: "clamp(46px, 5.5vw, 86px)",
						color: "#fff",
						letterSpacing: "0.04em",
						textTransform: "uppercase",
						textAlign: "center",
						marginBottom: 28,
						textShadow: "0 2px 20px rgba(0,0,0,0.4)",
						lineHeight: 1,
					}}>YOURS TO CREATE</h1>

					{/* Search bar with animated border */}
					<div className="search-wrap" style={{ width: "min(800px, 84%)", marginBottom: 28 }}>
						<div className="search-inner" style={{
							background: "rgba(14,12,20,0.88)",
							backdropFilter: "blur(20px)",
							display: "flex", alignItems: "center",
							padding: "6px 8px 6px 14px", gap: 10,
						}}>
							{/* Prompt icon */}
							<div style={{ color: "rgba(255,255,255,0.35)", flexShrink: 0, display: "flex", alignItems: "center" }}>
								<PromptIcon s={19} />
							</div>
							{/* Input */}
							<input
								value={prompt}
								onChange={e => setPrompt(e.target.value)}
								onFocus={() => setFocused(true)}
								onBlur={() => setFocused(false)}
								placeholder="Type a prompt..."
								style={{
									flex: 1, background: "none", border: "none", outline: "none",
									color: "#fff", fontSize: 14.5,
									fontFamily: "'DM Sans', sans-serif",
									caretColor: "#5c3de8",
								}}
							/>
							{/* Generate */}
							<button style={{
								height: 34, padding: "0 18px", borderRadius: 8, border: "none",
								background: "transparent",
								color: "rgba(255,255,255,0.35)",
								fontFamily: "'DM Sans', sans-serif", fontWeight: 500, fontSize: 14,
								flexShrink: 0, transition: "color 0.15s",
								cursor: "pointer",
							}}
									onMouseEnter={e => e.currentTarget.style.color = "rgba(255,255,255,0.7)"}
									onMouseLeave={e => e.currentTarget.style.color = "rgba(255,255,255,0.35)"}
							>Generate</button>
						</div>
					</div>

					{/* Tool shortcuts */}
					<div style={{ display: "flex", alignItems: "flex-start", gap: 20, flexWrap: "wrap", justifyContent: "center" }}>
						{TOOL_SHORTCUTS.map((tool, i) => (
							<ToolShortcut key={tool.label} tool={tool} delay={i * 40} />
						))}
					</div>
				</div>
			</div>
		</div>
	);
}