import type { Member } from '../data/types'

export function validateMemberFilters(
  search: Record<string, unknown>,
): { available?: true } {
  return { available: search.available === true ? true : undefined }
}

export function filterMembers(list: readonly Member[], onlyAvailable: boolean) {
  return onlyAvailable ? list.filter((member) => member.available) : list
}
