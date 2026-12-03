# tools-themes

Personal themes for different apps. One folder per app.

## claude

Themes for Claude Code desktop, each a plugin in `claude/<theme>`.

| Theme | Description |
| --- | --- |
| `proof-light` | Light. Warm paper, green accent. Ported from the Codex "Proof" theme. |
| `daobeam` | Light, low contrast. Beige ground, navy and burgundy. Palette from the [Daobeam](https://github.com/76784/Daobeam) VS Code theme (GPL-3.0). |

Install (terminal), choosing the user scope so it applies to every session:

```bash
claude plugin install proof-light --marketplace <owner>/tools-themes
```

Keep one theme plugin enabled at a time: a later theme replaces an earlier one. In the desktop app: customize-> `+` Add marketplace, then Add plugin.
