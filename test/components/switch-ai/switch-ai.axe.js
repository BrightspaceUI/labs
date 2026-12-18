import '../../../src/components/switch-ai/switch-ai.js';
import { expect, fixture, html } from '@brightspace-ui/testing';

describe('d2l-labs-switch-ai', () => {
	describe('accessibility', () => {
		[
			{ name: 'off', template: html`<d2l-labs-switch-ai></d2l-labs-switch-ai>` },
			{ name: 'on', template: html`<d2l-labs-switch-ai on></d2l-labs-switch-ai>` },
			{ name: 'disabled', template: html`<d2l-labs-switch-ai disabled></d2l-labs-switch-ai>` },
			{ name: 'text hidden', template: html`<d2l-labs-switch-ai text-position="hidden"></d2l-labs-switch-ai>` },
			{ name: 'with conditions', template: html`<d2l-labs-switch-ai on>Some conditions</d2l-labs-switch-ai>` }
		].forEach(({ name, template }) => {
			it(`should pass all aXe tests (${name})`, async() => {
				const elem = await fixture(template);
				await expect(elem).to.be.accessible();
			});
		});
	});
});
