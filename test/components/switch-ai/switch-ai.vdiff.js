import '../../../src/components/switch-ai/switch-ai.js';
import { expect, fixture, focusElem, hoverElem, html } from '@brightspace-ui/testing';

describe('switch-ai', () => {
	[
		{ name: 'off', template: html`<d2l-labs-switch-ai></d2l-labs-switch-ai>` },
		{ name: 'on', template: html`<d2l-labs-switch-ai on></d2l-labs-switch-ai>` },
		{ name: 'off-focus', template: html`<d2l-labs-switch-ai></d2l-labs-switch-ai>`, action: elem => focusElem(elem) },
		{ name: 'on-focus', template: html`<d2l-labs-switch-ai on></d2l-labs-switch-ai>`, action: elem => focusElem(elem) },
		{ name: 'off-hover', template: html`<d2l-labs-switch-ai></d2l-labs-switch-ai>`, action: elem => hoverElem(elem) },
		{ name: 'on-hover', template: html`<d2l-labs-switch-ai on></d2l-labs-switch-ai>`, action: elem => hoverElem(elem) },
		{ name: 'disabled-off', template: html`<d2l-labs-switch-ai disabled></d2l-labs-switch-ai>` },
		{ name: 'disabled-on', template: html`<d2l-labs-switch-ai disabled on></d2l-labs-switch-ai>` },
		{ name: 'text-start', template: html`<d2l-labs-switch-ai text-position="start"></d2l-labs-switch-ai>` },
		{ name: 'text-hidden', template: html`<d2l-labs-switch-ai text-position="hidden"></d2l-labs-switch-ai>` },
		{ name: 'custom-text', template: html`<d2l-labs-switch-ai text="AI Feedback"></d2l-labs-switch-ai>` },
		{ name: 'conditions', template: html`<d2l-labs-switch-ai on>Some conditions</d2l-labs-switch-ai>` },
		{ name: 'off-rtl', template: html`<d2l-labs-switch-ai></d2l-labs-switch-ai>`, rtl: true },
		{ name: 'on-rtl', template: html`<d2l-labs-switch-ai on></d2l-labs-switch-ai>`, rtl: true }
	].forEach(({ name, template, action, rtl }) => {
		it(name, async() => {
			const elem = await fixture(template, { rtl });
			if (action) await action(elem);
			await expect(elem).to.be.golden();
		});
	});
});
