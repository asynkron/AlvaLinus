# Keyboard dismissal

For nested disclosures, handle Escape at the innermost open control: close it,
return focus to its trigger, and consume that event so the containing navigation
stays open. When the inner control is already closed, let Escape reach its parent.
Leave native activation and Tab navigation intact.

Regression coverage should exercise focus and visible open state at the rendered
component boundary, including the next Escape that dismisses the parent.

Source: fk355, Kalkyler inside desktop and mobile header navigation.
