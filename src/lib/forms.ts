import type { FieldValues, Path, UseFormSetError } from 'react-hook-form'
import type { ApiError } from '../services/ApiError'
import type { ApiIssue, SaveState } from '../types'

export const issueField = ({ path }: Pick<ApiIssue, 'path'>, prefix = '') =>
  path.replace(/^\//, '').replaceAll('/', '.').replace(prefix, '')

export function setApiErrors<T extends FieldValues>(
  error: ApiError,
  setError: UseFormSetError<T>,
  fields: readonly Path<T>[],
  prefix = '',
) {
  const issues = error.issues.filter((issue) => fields.includes(issueField(issue, prefix) as Path<T>))
  for (const issue of issues) setError(issueField(issue, prefix) as Path<T>, { message: issue.message })
  if (issues.length === 0) setError('root.server', { message: error.message })
}

export const saveState = (isDirty: boolean, saved: boolean): SaveState =>
  isDirty ? 'dirty' : saved ? 'saved' : 'clean'

export const maxLengthMessage = (max: number) => `Use at most ${max} characters.`
