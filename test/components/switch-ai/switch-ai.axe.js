import '../../../src/components/switch-ai/switch-visibility-ai.js';
import { expect, fixture, html } from '@brightspace-ui/testing';

describe('d2l-labs-switch-visibility-ai', () => {
	describe('accessibility', () => {
		[
			{ name: 'off', template: html`<d2l-labs-switch-visibility-ai></d2l-labs-switch-visibility-ai>` },
			{ name: 'on', template: html`<d2l-labs-switch-visibility-ai on></d2l-labs-switch-visibility-ai>` },
			{ name: 'disabled', template: html`<d2l-labs-switch-visibility-ai disabled></d2l-labs-switch-visibility-ai>` },
			{ name: 'text hidden', template: html`<d2l-labs-switch-visibility-ai text-position="hidden"></d2l-labs-switch-visibility-ai>` },
			{ name: 'with conditions', template: html`<d2l-labs-switch-visibility-ai on>Some conditions</d2l-labs-switch-visibility-ai>` }
		].forEach(({ name, template }) => {
			it(`should pass all aXe tests (${name})`, async() => {
				const elem = await fixture(template);
				await expect(elem).to.be.accessible();
			});
		});
	});
});
