export type JilTvEmote = {
	id: string;
	name: string;
	width: number;
	height: number;
	host: string;
};

export type JilTvEmoteSet = {
	emotes: JilTvEmote[];
};

export type JilTvResponse = {
	data?: {
		globalEmoteSets?: JilTvEmoteSet[];
		channelByPlatform?: {
			activeSet?: JilTvEmoteSet | null;
		} | null;
	};
};
