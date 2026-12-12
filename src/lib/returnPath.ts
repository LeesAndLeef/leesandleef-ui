const isInternalPath = (value: string) => value.startsWith('/') && !value.startsWith('//') && !value.startsWith('/\\')

export const safeReturnPath = (value: string | null) => (value && isInternalPath(value) ? value : null)
