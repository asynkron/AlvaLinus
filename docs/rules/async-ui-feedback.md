# Asynchronous UI feedback

Scope action feedback to the inputs and action attempt that produced it. Clear
obsolete links and status when inputs change or become invalid, and ignore late
completions from older attempts. Returning to previous inputs must not resurrect
discarded feedback. Keep URL and clipboard writes behind explicit user actions.

For quote sharing, the shared controls reset through React identity when the
validity or share URL changes; only the latest attempt can update its status.
Protect shared attempt ownership with rendered component assertions and
controlled promises, without sleeps or duplicate race cases at each calculator
page (fk276). Use actual page interactions for the distinct event-wiring
boundary: share before each field edit, assert feedback removal without URL or
clipboard publication, then explicitly share independently expected current
values. Include reset from changed values and invalid-to-valid recovery (fk292).

For inquiry email drafts, clear the prepared confirmation and recovery link on
every field edit, including optional fields and the separate momsstatus select.
Clear the selectable plain-text recovery draft in the same prepared state;
derive it and the mailto handoff from one composition (fk304).
Keep form values intact and open a new draft only on explicit valid submission.
Cover each control through rendered form interactions and inspect the actual
mail output against independently expected details (fk298).
Contain synchronous email-opening errors in the same prepared state. Show an
accessible error with the complete selectable draft and unchanged inputs;
route explicit retries through the same guarded launcher. Manual preparation
clears the error without launching email or writing the clipboard. A successful
launch request confirms neither sending nor delivery (fk403).

For the shared project Contact form, keep manual preparation separate from the
native email submit path. Gate it on current native validity, expose complete
addressed selectable text, and discard it on every input/select edit. Restoring
values must require explicit fresh preparation (fk311).

For meeting requests, invalidate the prepared email, manual recovery text and
opening-error feedback on every field edit, including optional phone. Retain
input on opening errors, suppress repeated form submissions after preparation,
and keep retry an explicit separate action. A mailto handoff cannot observe
sending or delivery; never turn opening a draft into a receipt (fk339).
Share meeting validation and composition between explicit email submission and
copy-only preparation. Manual preparation must not launch email or access the
clipboard. Once prepared, require a separate explicit email-opening action;
clear either preparation path on every edit, including edit-and-restore (fk359).
