export const isValidEmail = (value: string) => /.+@.+\..+/.test(value);

export const isStrongPassword = (value: string) => value.length >= 8 && /[A-Z]/.test(value) && /\d/.test(value);
