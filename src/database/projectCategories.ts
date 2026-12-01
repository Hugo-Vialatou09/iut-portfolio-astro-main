export const projectCategories: Record<string, { label: string; color: string; icon: string } | undefined> = {
	webdesign: {
		label: 'WebDesign',
		color: '#ecb6fa',
		icon: 'M6 1h2v3h2v2h3v2h-3v2H8v3H6v-3H4V8H1V6h3V4h2zM11 1h2v2h-2zM1 11h2v2H1z',
	},
	communication: {
		label: 'Communication',
		color: '#a9dbfa',
		icon: 'M11 1h2v4h-2v3H9v2H7v2H4v1H1v-3h2V8h2V6h2V4h2V2h2z',
	},
	graphisme: {
		label: 'Graphisme',
		color: '#f196cf',
		icon: 'M4 1h6v1h2v2h1v6h-1v2h-2v1H4v-1H2v-2H1V4h1V2h2zm0 2v1H3v6h1v1h6v-1h1V4h-1V3zm1 2h4v4H5z',
	},
	'developpement-web': {
		label: 'Développement web',
		color: '#ffda63',
		icon: 'M7 1h5v2h-2v2H8v1h4v2h-2v2H8v2H6v1H4v-2h1V9h1V8H2V6h2V4h2V2h1z',
	},
};
