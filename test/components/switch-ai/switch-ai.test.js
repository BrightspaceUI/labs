import '../../../src/components/switch-ai/switch-ai.js';
import { clickElem, expect, fixture, html, oneEvent, runConstructor, sendKeysElem, waitUntil } from '@brightspace-ui/testing';

describe('d2l-labs-switch-ai', () => {

	describe('constructor', () => {
		it('should construct', () => {
			runConstructor('d2l-labs-switch-ai');
		});
	});

	describe('text', () => {
		it('should default to "Hidden" when off', async() => {
			const elem = await fixture(html`<d2l-labs-switch-ai></d2l-labs-switch-ai>`);
			expect(elem.text).to.equal('Hidden');
		});

		it('should default to "Visible" when on', async() => {
			const elem = await fixture(html`<d2l-labs-switch-ai on></d2l-labs-switch-ai>`);
			expect(elem.text).to.equal('Visible');
		});

		it('should use custom text when provided', async() => {
			const elem = await fixture(html`<d2l-labs-switch-ai text="AI Feedback" on></d2l-labs-switch-ai>`);
			expect(elem.text).to.equal('AI Feedback');
		});

		it('should indicate conditions when on with slotted content', async() => {
			const elem = await fixture(html`<d2l-labs-switch-ai on>Some conditions</d2l-labs-switch-ai>`);
			await waitUntil(() => elem._hasConditions, 'conditions never detected');
			expect(elem.text).to.equal('Visible.');
		});

		it('should include conditions in text when text is hidden', async() => {
			const elem = await fixture(html`<d2l-labs-switch-ai on text-position="hidden">Some conditions</d2l-labs-switch-ai>`);
			await waitUntil(() => elem._hasConditions, 'conditions never detected');
			expect(elem.text).to.equal('Visible. Conditions must be met');
		});
	});

	describe('toggling', () => {
		it('should toggle on and fire change when clicked', async() => {
			const elem = await fixture(html`<d2l-labs-switch-ai></d2l-labs-switch-ai>`);
			const container = elem.shadowRoot.querySelector('.d2l-switch-container');
			clickElem(container);
			await oneEvent(elem, 'change');
			expect(elem.on).to.be.true;
		});

		it('should toggle when space is pressed', async() => {
			const elem = await fixture(html`<d2l-labs-switch-ai on></d2l-labs-switch-ai>`);
			sendKeysElem(elem, 'press', 'Space');
			await oneEvent(elem, 'change');
			expect(elem.on).to.be.false;
		});

		it('should not toggle when d2l-switch-before-change is canceled', async() => {
			const elem = await fixture(html`<d2l-labs-switch-ai></d2l-labs-switch-ai>`);
			elem.addEventListener('d2l-switch-before-change', e => e.preventDefault());
			const container = elem.shadowRoot.querySelector('.d2l-switch-container');
			clickElem(container);
			await oneEvent(elem, 'd2l-switch-before-change');
			expect(elem.on).to.be.false;
		});

		it('should not toggle when disabled', async() => {
			const elem = await fixture(html`<d2l-labs-switch-ai disabled></d2l-labs-switch-ai>`);
			let fired = false;
			elem.addEventListener('d2l-switch-before-change', () => fired = true);
			await clickElem(elem.shadowRoot.querySelector('.d2l-switch-container'));
			expect(fired).to.be.false;
			expect(elem.on).to.be.false;
		});
	});

});
