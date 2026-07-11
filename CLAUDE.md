# Project Rules

1. Trim text values before validation; whitespace-only required values must be treated as empty.
2. The website field is optional, but a provided value must begin with http:// or https://.
3. Every validation error must be connected to its field with aria-describedby and aria-invalid.
4. Invalid submission must focus the first invalid field.
5. Editing any field after a successful save must clear the previous success message.
6. Run npm test and npm run build before accepting or committing AI-generated changes.
