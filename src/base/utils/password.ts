/** UI criteria for setting or changing a password; never trim the entered value. */
export const getPasswordCriteria = (password: string) => [
  { id: 'uppercase', met: /\p{Lu}/u.test(password) },
  { id: 'lowercase', met: /\p{Ll}/u.test(password) },
  { id: 'special', met: /[^\p{L}\p{N}\s]/u.test(password) },
  { id: 'number', met: /[0-9]/.test(password) },
  { id: 'minLength', met: password.length >= 8 },
] as const;
