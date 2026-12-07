import type { Member } from '../data/types'

export function filterMembers(list: readonly Member[], onlyAvailable: boolean) {
  return onlyAvailable ? list.filter((member) => member.available) : list
}
