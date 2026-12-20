export const site = {
	name: 'Everflame Core',
	title: 'Everflame Core Docs',
	description: "The docs for Everflame Core, a NeoForge 1.21.1 mod with extra fixes and features for the Everflame server: Stellara skies under shaders, configurable mace and spears, Overgeared smithing for the whole pack, Texas Hold'em on MineVegas poker tables, real and fake Rick's Stuff acid kept alike, permission nodes for every command, Alex's Caves biomes with Regions Unexplored, Mob Effects VFX fixes, and staff tools (vanish, social spy, inventory viewing and extra commands).",
	/** This site's repository and where its Markdown lives, for "Edit this page" links. */
	docsRepo: 'https://github.com/AlphaSuckss/EverflameCore-Docs',
	modPage: 'https://www.curseforge.com/minecraft/mc-mods/everflame-core',
	contentPath: 'src/content'
};

/** Sidebar sections, in order. `dir` is the folder under src/content ('' is the top level). */
export const sections = [
	{ dir: '', label: 'Start here', icon: '' },
	{ dir: 'features', label: 'Features', icon: '' },
	{ dir: 'staff', label: 'Staff tools', icon: '' }
];
