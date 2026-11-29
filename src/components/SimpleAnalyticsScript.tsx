import { useEffect } from 'react';
import { isLocalHostname } from '../app/simpleAnalytics.ts';

const SCRIPT_SRC = 'https://scripts.simpleanalyticscdn.com/latest.js';

export function SimpleAnalyticsScript(
	props: Readonly<{ hostname?: string }> = {}
) {
	const hostname = props.hostname ?? window.location.hostname;

	useEffect(() => {
		if (isLocalHostname(hostname)) {
			return undefined;
		}

		const script = document.createElement('script');
		script.async = true;
		script.src = SCRIPT_SRC;
		script.dataset.simpleAnalytics = 'true';
		document.body.append(script);

		return () => {
			script.remove();
		};
	}, [hostname]);

	return null;
}
