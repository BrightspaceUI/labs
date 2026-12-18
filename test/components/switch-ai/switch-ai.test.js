import '../../../src/components/switch-ai/switch-ai.js';
import { clickElem, expect, fixture, html, oneEvent, runConstructor, sendKeysElem } from '@brightspace-ui/testing';
import { VisibilitySwitch } from '@brightspace-ui/core/components/switch/switch-visibility.js';

describe('d2l-labs-switch-ai', () => {

	describe('constructor', () => {
		it('should construct', () => {
			runConstructor('d2l-labs-switch-ai');
		});

		it('should extend d2l-switch-visibility', () => {
			expect(document.createElement('d2l-labs-switch-ai')).to.be.instanceOf(VisibilitySwitch);
		});
	});

	describe('icons', () => {
		it('should render the custom AI off icon', async() => {
			const elem = await fixture(html`<d2l-labs-switch-ai></d2l-labs-switch-ai>`);
			expect(elem.shadowRoot.querySelector('.d2l-switch-icon-off > d2l-icon-custom svg')).to.exist;
		});

		it('should render the visibility-show on icon', async() => {
			const elem = await fixture(html`<d2l-labs-switch-ai on></d2l-labs-switch-ai>`);
			const icon = elem.shadowRoot.querySelector('.d2l-switch-icon-on > d2l-icon');
			expect(icon.getAttribute('icon')).to.equal('tier1:visibility-show');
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
