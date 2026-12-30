# Keyboard dismissal

For nested disclosures, handle Escape at the innermost open control: close it,
return focus to its trigger, and consume that event so the containing navigation
stays open. When the inner control is already closed, let Escape reach its parent.
Leave native activation and Tab navigation intact.

Regression coverage should exercise focus and visible open state at the rendered
component boundary, including the next Escape that dismisses the parent.

For hover/focus navigation overlays, dismissal must override both inputs while
focus returns inside the group. Reopen only on a fresh pointer or focus entry,
and hide dismissed links from native keyboard navigation. Do not let CSS
hover/focus selectors immediately undo Escape.

Source: fk355, Kalkyler inside desktop and mobile header navigation; fk382,
desktop Tjänster hover/focus submenu.
