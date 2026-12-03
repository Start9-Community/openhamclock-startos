import { Keys, storeJson } from '../fileModels/store.json'
import { i18n } from '../i18n'
import { sdk } from '../sdk'

const { InputSpec, Value, Variants } = sdk

const account = (name: string, description: string) =>
  Value.union({
    name,
    description,
    default: 'disabled',
    variants: Variants.of({
      disabled: { name: i18n('Disabled'), spec: InputSpec.of({}) },
      enabled: {
        name: i18n('Enabled'),
        spec: InputSpec.of({
          username: Value.text({
            name: i18n('Username'),
            required: true,
            default: null,
            maxLength: 256,
          }),
          password: Value.text({
            name: i18n('Password'),
            required: true,
            default: null,
            masked: true,
            maxLength: 256,
          }),
        }),
      },
    }),
  })

const inputSpec = InputSpec.of({
  qrz: account(
    i18n('QRZ.com'),
    i18n(
      'Callbook login for richer callsign lookups (name, location and more).',
    ),
  ),
  hamqth: account(
    i18n('HamQTH'),
    i18n('A free alternative callbook for callsign lookups.'),
  ),
  spaceTrack: account(
    i18n('Space-Track'),
    i18n(
      'An account at space-track.org. When enabled, Space-Track becomes the main source of satellite orbit data.',
    ),
  ),
})

const toUnion = (username: string | null, password: string | null) =>
  username && password
    ? { selection: 'enabled' as const, value: { username, password } }
    : { selection: 'disabled' as const, value: {} }

type AccountInput = typeof inputSpec._TYPE.qrz

const fromUnion = (a: AccountInput) => {
  if (a.selection === 'disabled') return [null, null]
  const username = a.value.username.trim()
  const password = a.value.password.trim()
  if (!username || !password) {
    throw new Error(
      i18n('Enabled accounts require a non-blank username and password.'),
    )
  }
  return [username, password]
}

export const onlineAccounts = sdk.Action.withInput(
  'online-accounts',
  {
    name: i18n('Online Accounts'),
    description: i18n(
      'Optional logins for callsign lookups (QRZ.com, HamQTH) and satellite data (Space-Track). Saving restarts OpenHamClock if it is running.',
    ),
    warning: null,
    allowedStatuses: 'any',
    group: null,
    visibility: 'enabled',
  },
  inputSpec,

  async ({ effects }) => {
    const keys = await storeJson.read((s) => s.keys).once()
    if (!keys) return null
    return {
      qrz: toUnion(keys.qrzUsername, keys.qrzPassword),
      hamqth: toUnion(keys.hamqthUsername, keys.hamqthPassword),
      spaceTrack: toUnion(keys.spaceTrackUsername, keys.spaceTrackPassword),
    }
  },

  async ({ effects, input }) => {
    const [qrzUsername, qrzPassword] = fromUnion(input.qrz)
    const [hamqthUsername, hamqthPassword] = fromUnion(input.hamqth)
    const [spaceTrackUsername, spaceTrackPassword] = fromUnion(input.spaceTrack)
    await storeJson.merge(effects, {
      keys: {
        qrzUsername,
        qrzPassword,
        hamqthUsername,
        hamqthPassword,
        spaceTrackUsername,
        spaceTrackPassword,
      } satisfies Keys,
    })
    return null
  },
)
