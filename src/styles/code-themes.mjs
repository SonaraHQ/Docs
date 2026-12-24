/* The colors of the code blocks: names in the accent, values in pink, the rest close to the text */
const theme = (type, background, text, accent, value, comment) => ({
	name: `sonara-${type}`,
	type,
	colors: { "editor.background": background, "editor.foreground": text },
	tokenColors: [
		{ scope: ["comment", "punctuation.definition.comment"], settings: { foreground: comment } },
		{ scope: ["entity.name.tag", "support.type.property-name", "keyword", "storage", "entity.name.function", "support.function"], settings: { foreground: accent } },
		{ scope: ["constant", "variable.other.placeholder", "variable.language"], settings: { foreground: value } },
		{ scope: ["keyword.operator", "punctuation"], settings: { foreground: text } }
	]
});

export const dark = theme("dark", "#18181b", "#dcdce1", "#c9a7ff", "#f2b8dc", "#8a8a94");
export const light = theme("light", "#fafafb", "#2a2a30", "#6635ea", "#a3267f", "#6b6b75");
