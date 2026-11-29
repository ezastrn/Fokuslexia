<!-- antislop:start -->
## antislop

In every new session in this workspace, always read and follow all four local `antislop` rule files stored in `.antislop/` before generating, editing, or reviewing UI, accessibility/ergonomics, or code comments:

- Core rules: `.antislop/antislop.md`
- UI / visual rules: `.antislop/ui.md`
- Human / accessibility rules: `.antislop/human.md`
- Code comments rules: `.antislop/code.md`

### Default Mode
- Default usage mode for this project: **`during`** (unless explicitly overridden by the user in a given session).
- Because this pointer block is installed in `AGENTS.md`, skip the First-Run Install Wizard in `.antislop/antislop.md`.
- Announce `antislop active: during (project default).` (or the active session override mode if overridden) once before making edits or presenting findings, following the notice rules in `.antislop/antislop.md`.
<!-- antislop:end -->
