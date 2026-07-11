# FE-03: AI-Assisted Workflow Comparison

## Feature

I built the same Portfolio Settings form twice in a separate Vite React project. The form includes display name, professional title, email, website, theme and short bio fields, along with validation, a live preview and a success message.

## Round One: Vague Prompt

The first version was created with the prompt: “Create a portfolio settings form in this React app with validation and make it look good.”

The output looked polished and included more functionality than the prompt explicitly requested. It provided inline validation, minimum-length checks, email and URL validation, theme selection, a live preview and a success message. Manual tests confirmed that empty fields, short values, malformed emails and websites were rejected.

However, the vague prompt left important decisions entirely to the AI. The validation limits were invented by the model rather than based on a written specification. It also created no automated tests. During accessibility review, I caught that the vague version did not reliably move keyboard focus to the first invalid field after submission. This increased review effort because every rule and interaction had to be discovered and checked manually.

## Round Two: Precise Prompt

The second prompt defined exact file references, validation limits, edge cases, accessibility behaviour and verification steps. It required trimmed input, rejection of whitespace-only values, an optional website field, `aria-invalid`, `aria-describedby`, an accessible status message and focus movement to the first invalid field.

This version was easier to review because expected behaviour was written before implementation. Seven automated tests covered empty submission, whitespace values, malformed email and URL values, a blank optional website, successful submission, focus handling and clearing success after editing. I independently ran `npm test` and confirmed that all seven tests passed. I also ran `npm run build` successfully.

## Conclusion

Both branches produced working interfaces, but the precise workflow was more reliable and auditable. The vague version was visually strong but depended heavily on manual interpretation. The precise version reduced ambiguity, covered accessibility and edge cases explicitly, and provided repeatable verification. The main lesson is that AI output should be directed through written constraints and accepted only after testing, manual review and build verification.
