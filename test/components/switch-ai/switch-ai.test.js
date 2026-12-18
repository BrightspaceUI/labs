import '../../../src/components/switch-ai/switch-visibility-ai.js';
import { expect, runConstructor } from '@brightspace-ui/testing';
import { VisibilitySwitch } from '@brightspace-ui/core/components/switch/switch-visibility.js';

describe('d2l-labs-switch-visibility-ai', () => {

	describe('constructor', () => {
		it('should construct', () => {
			runConstructor('d2l-labs-switch-visibility-ai');
		});

		it('should extend d2l-switch-visibility', () => {
			expect(document.createElement('d2l-labs-switch-visibility-ai')).to.be.instanceOf(VisibilitySwitch);
		});
	});

});
