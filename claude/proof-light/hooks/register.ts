import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Ported from Codex "Proof": surface #f5f3ed, ink #2f312d, accent #3d755d.
const { theme, problems } = makeColors({
  label: 'Proof',
  roles: { accent: '#3d755d', danger: '#ba2623', success: '#527a2f', warning: '#a86f14', pro: '#924ff7' },
  only: 'light',
  light: {
    gray: {
      anchors: {
        'surface-0': '#e9e6dc',
        'surface-1': '#f5f3ed',
        'surface-2': '#faf9f5',
        'text-primary': '#2f312d',
        'text-secondary': '#53564e',
        'text-muted': '#686b62',
      },
    },
    git: { added: '#3d755d', removed: '#ba2623' },
  },
})

const LOOK: ThemeSetArgs = { colors: theme }

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    const unpainted = problems.find(line => line.startsWith("Desktop won't paint"))

    if (unpainted !== undefined) {
      $.ui.toast(unpainted)
    }
    const set = await $.theme.set(LOOK)

    if (!set.isDrawn) {
      $.ui.status(set.reason)
    }

    return next(e)
  })
}
