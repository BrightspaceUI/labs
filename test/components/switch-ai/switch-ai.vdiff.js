import '../../../src/components/switch-ai/switch-visibility-ai.js';
import { expect, fixture, html } from '@brightspace-ui/testing';

// Only the custom off icon differs from d2l-switch-visibility; core covers the rest.
describe('switch-visibility-ai', () => {
	[
		{ name: 'off', template: html`<d2l-labs-switch-visibility-ai></d2l-labs-switch-visibility-ai>` },
		{ name: 'on', template: html`<d2l-labs-switch-visibility-ai on></d2l-labs-switch-visibility-ai>` }
	].forEach(({ name, template }) => {
		it(name, async() => {
			const elem = await fixture(template);
			await expect(elem).to.be.golden();
		});
	});
});
