export type PreferenceOwner = { kind: 'user'; userId: string } | { kind: 'guest'; guestId: string }

export type DietStyle = 'any' | 'vegetarian' | 'non-vegetarian' | 'vegan' | 'pescatarian'

export type FreeFrom = 'dairy-free' | 'gluten-free'

export type Preferences = {
  dietStyle: DietStyle
  freeFrom: FreeFrom[]
}

export type UserCredentials = {
  email: string
  password: string
}

export type CreateUserInput = UserCredentials & {
  name: string
}
