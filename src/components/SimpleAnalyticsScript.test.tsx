import { cleanup, render } from '@testing-library/react';
import { SimpleAnalyticsScript } from './SimpleAnalyticsScript.tsx';

describe('SimpleAnalyticsScript', () => {
	afterEach(() => {
		cleanup();
		document
			.querySelectorAll('script[data-simple-analytics="true"]')
			.forEach((script) => script.remove());
	});

	it('does not load the analytics script on localhost', () => {
		render(<SimpleAnalyticsScript hostname="localhost" />);

		expect(
			document.querySelector('script[data-simple-analytics="true"]')
		).toBeNull();
	});

	it('loads the analytics script for non-local hosts', () => {
		render(<SimpleAnalyticsScript hostname="www.codingnonsense.art" />);

		expect(
			document.querySelector(
				'script[data-simple-analytics="true"][src="https://scripts.simpleanalyticscdn.com/latest.js"]'
			)
		).not.toBeNull();
	});
});
