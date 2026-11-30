# Forms / contact overrides

Applies to `registration/`, `payments/*/`, `contact/`.

## Structure
Payment note first, then fieldsets in logical order, consent, submit, status message.

## Validation
- Native HTML5 validation stays enabled; no `novalidate`.
- On failed submit: focus a role="alert" summary at the top of the form; each error links to its field.
- Invalid fields get `aria-invalid="true"` and a red border; colour is never the only signal.
- Summary clears once the form becomes valid or on successful submit.

## Appearance
- Fieldset legends: uppercase Inter 12px, 1.6px tracking, navy.
- Inputs: 1px `#dcd8cd` border, 3px radius, 14.5px Inter; gold focus ring.
- Success message: green tinted panel with `role="status"`.
- Consent checkbox uses gold accent colour.
