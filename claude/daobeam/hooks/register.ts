import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Palette from the Daobeam VS Code theme (GPL-3.0): beige ground, burgundy, navy, purple.
const { theme, problems } = makeColors({
  label: 'Daobeam',
  roles: { accent: '#000088', danger: '#880000', success: '#005800', warning: '#8a5a00', pro: '#880088' },
  only: 'light',
  codeTheme: { light: 'solarized-light' },
  light: {
    gray: {
      anchors: {
        'surface-0': '#e0dbc7',
        'surface-1': '#e9e5d4',
        'surface-2': '#edebde',
        'text-primary': '#171717',
        'text-secondary': '#3e3c33',
        'text-muted': '#5a574a',
      },
    },
    git: { added: '#005800', removed: '#880000', modified: '#0074c1' },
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
