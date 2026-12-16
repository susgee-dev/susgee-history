import BaseApi from './base';

import { JilTvEmote, JilTvResponse } from '@/types/api/jiltv';
import { Emotes } from '@/types/emotes';

const QUERY = `query ($id: String!) {
	globalEmoteSets {
		emotes { id name width height host }
	}
	channelByPlatform(platform: TWITCH, platformId: $id) {
		activeSet {
			emotes { id name width height host }
		}
	}
}`;

class JilTV extends BaseApi {
	constructor() {
		super('https://api.jiltv.app/v1/graphql');
	}

	async getEmotes(twitchId: string): Promise<Emotes> {
		const response = await super.fetch<JilTvResponse>('', {
			method: 'POST',
			body: JSON.stringify({ query: QUERY, variables: { id: twitchId } })
		});

		const data = response?.data;
		const emotes: Emotes = new Map();

		const add = (emote: JilTvEmote) => {
			emotes.set(emote.name, {
				id: emote.id,
				name: emote.name,
				aspectRatio: emote.width / emote.height || 1,
				url: `${emote.host}/2x.webp`
			});
		};

		for (const set of data?.globalEmoteSets || []) {
			set.emotes.forEach(add);
		}

		data?.channelByPlatform?.activeSet?.emotes.forEach(add);

		return emotes;
	}
}

const jilTV = new JilTV();

export default jilTV;
