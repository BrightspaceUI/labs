# AI Switch

A variant of [`d2l-switch-visibility`](https://github.com/BrightspaceUI/core/tree/main/components/switch) used for toggling the visibility of AI-powered features. It uses an AI icon for the "off" state; all other behavior (default "Visible"/"Hidden" text, conditions tooltip, events) is inherited from `d2l-switch-visibility`.

## AI Switch [d2l-labs-switch-visibility-ai]

<!-- docs: demo code -->
```html
<script type="module">
  import '@brightspace-ui/labs/components/switch-visibility-ai.js';
</script>
<d2l-labs-switch-visibility-ai></d2l-labs-switch-visibility-ai>
```

<!-- docs: start hidden content -->

**Properties:**

| Property | Type | Description |
|--|--|--|
| `on` | Boolean, default: `false` | Whether the switch is on |
| `disabled` | Boolean, default: `false` | Disables the switch |
| `text` | String | Overrides the default "Visible"/"Hidden" text |
| `text-position` | String, default: `end` | Position of the text relative to the switch: `start`, `end` or `hidden` |

**Slots:**

* Default slot: optional content displayed in a "conditions" tooltip when the switch is on

**Events:**

* `change`: dispatched when the `on` property is updated
* `d2l-switch-before-change`: dispatched before the `on` state is updated; can be canceled, then call `e.detail.update(on)` to apply the state

<!-- docs: end hidden content -->
