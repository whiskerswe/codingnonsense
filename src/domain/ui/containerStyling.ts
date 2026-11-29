
export const containerStyling = {
	verse: "verse pl-8",
	note: "note italic text-sm",
	details: "details-section",
	message: "font-serif py-8 text-6xl text-center \"w-full max-w-3/4"
} as const;
export type ContainerName = keyof typeof containerStyling;
