import '@brightspace-ui/core/components/colors/colors.js';
import '@brightspace-ui/core/components/icons/icon.js';
import '@brightspace-ui/core/components/icons/icon-custom.js';
import '@brightspace-ui/core/components/tooltip/tooltip-help.js';
import { css, html, LitElement } from 'lit';
import { classMap } from 'lit/directives/class-map.js';
import { LocalizeCoreElement } from '@brightspace-ui/core/helpers/localize-core-element.js';
import { SwitchMixin } from '@brightspace-ui/core/components/switch/switch-mixin.js';

/**
 * A variant of the visibility switch that uses an AI icon for the "off" state.
 * @slot - Optional content that will be displayed within the "conditions" opener tooltip when the switch is on.
 * @fires d2l-switch-before-change - Dispatched before on-state is updated. Can be canceled to allow the consumer to handle switching the on-state.
 */
class SwitchAi extends LocalizeCoreElement(SwitchMixin(LitElement)) {

	static properties = {
		_hasConditions: { state: true }
	};

	static styles = [super.styles, css`
		.d2l-switch-icon-off > d2l-icon-custom {
			color: var(--d2l-theme-icon-color-standard);
		}
		d2l-tooltip-help {
			display: none;
		}
		d2l-tooltip-help.switch-ai-conditions-show {
			display: inline;
		}
	`];

	constructor() {
		super();
		this._hasConditions = false;
	}

	get text() {
		if (this._text) return this._text;

		if (this.on && this._hasConditions && this.textPosition === 'hidden') {
			return `${this.localize('components.switch.visibleWithPeriod')} ${this.localize('components.switch.conditions')}`;
		} else if (this.on && this._hasConditions) {
			return this.localize('components.switch.visibleWithPeriod');
		} else if (this.on) {
			return this.localize('components.switch.visible');
		} else {
			return this.localize('components.switch.hidden');
		}
	}

	set text(val) {
		const oldVal = this._text;
		if (oldVal !== val) {
			this._text = val;
			this.requestUpdate('text', oldVal);
		}
	}

	get offIcon() {
		return html`
			<d2l-icon-custom size="tier1">
				<svg width="18" height="18" viewBox="0 0 18 18" fill-rule="nonzero" xmlns="http://www.w3.org/2000/svg">
					<path fill="#494C4E" d="M4 0a.615.615 0 0 0-.571.387c-.505 1.261-.7 1.717-1.012 2.03-.313.312-.769.507-2.03 1.012a.615.615 0 0 0 0 1.142c1.261.505 1.717.7 2.03 1.013.312.312.507.768 1.012 2.03a.615.615 0 0 0 1.142 0c.505-1.262.7-1.718 1.013-2.03.312-.313.768-.508 2.03-1.013a.615.615 0 0 0 0-1.142c-1.262-.505-1.718-.7-2.03-1.012-.313-.313-.508-.769-1.013-2.03A.615.615 0 0 0 4 0ZM11.5 0a.385.385 0 0 0-.357.242c-.148.369-.222.658-.28.881-.066.254-.11.423-.213.527-.104.104-.273.147-.527.213a6.73 6.73 0 0 0-.881.28.385.385 0 0 0 0 .714c.369.148.658.222.881.28.254.066.423.11.527.213.104.104.147.273.213.527.058.223.132.512.28.881a.385.385 0 0 0 .714 0c.148-.369.222-.658.28-.881.066-.254.11-.423.213-.527.104-.104.273-.147.527-.213a6.73 6.73 0 0 0 .881-.28.385.385 0 0 0 0-.714 6.73 6.73 0 0 0-.881-.28c-.254-.066-.423-.11-.527-.213-.104-.104-.147-.273-.213-.527-.058-.223-.132-.512-.28-.881A.385.385 0 0 0 11.5 0Z"/>
					<path fill="#494C4E" d="M5.793 17.707a1 1 0 0 1 0-1.414l.645-.645C5.24 14.835 4.5 13.72 4.5 12.492c0-2.48 3.02-4.5 6.74-4.5.894 0 1.747.116 2.527.326l1.526-1.525a1 1 0 1 1 1.414 1.414l-.943.944C17.137 9.975 18 11.168 18 12.492c0 2.48-3.04 4.5-6.76 4.5a9.572 9.572 0 0 1-2.886-.433l-1.148 1.148a1 1 0 0 1-1.414 0Zm2.058-3.472.57-.57a3.9 3.9 0 0 1 .48-3.343c-1.43.43-2.4 1.24-2.4 2.17 0 .679.515 1.293 1.35 1.743Zm6.476-3.648-.39.39a3.929 3.929 0 0 1-.356 3.695c1.45-.43 2.42-1.25 2.42-2.18 0-.759-.647-1.445-1.674-1.905Z"/>
				</svg>
			</d2l-icon-custom>
		`;
	}

	get onIcon() {
		return html`<d2l-icon icon="tier1:visibility-show"></d2l-icon>`;
	}

	get _labelContent() {
		if (this._text) return super._labelContent;

		const tooltipHelpClasses = {
			'switch-ai-conditions-show': this.on && this._hasConditions,
			'd2l-switch-text': true,
			'vdiff-target': true
		};

		const conditions = html`
			<d2l-tooltip-help
				class="${classMap(tooltipHelpClasses)}"
				inherit-font-style
				text="${this.localize('components.switch.conditions')}"
				@click="${this._handleTooltipClick}">
				<slot @slotchange="${this._handleConditionsSlotChange}"></slot>
			</d2l-tooltip-help>
		`;

		return html`${super._labelContent}${conditions}`;
	}

	_handleConditionsSlotChange(e) {
		const nodes = e.target.assignedNodes({ flatten: true });
		this._hasConditions = !!nodes[0]?.textContent?.trim();
	}

	_handleTooltipClick(e) {
		e.stopPropagation();
	}

}

customElements.define('d2l-labs-switch-ai', SwitchAi);
