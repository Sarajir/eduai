import { useI18n } from '../i18n/context'

import { chapters, type Week } from './catalog'
export type { Week } from './catalog'
export type Words = (en: string, zh: string) => string
export function useWords(): Words {
  const { lang } = useI18n()
  return (en, zh) => (lang === 'zh' ? zh : en)
}
export function title(week: Week, w: Words) {
  return w(...chapters[week].name)
}
export const weekName = (week: Week, w: Words) => w('Week ' + week, '第 ' + week + ' 周')
export function art(name: string) {
  return import.meta.env.BASE_URL + 'town/' + name + '.webp'
}
export function storedWeek() {
  const week = Number(
    new URLSearchParams(
      location.protocol === 'file:' ? location.hash.split('?')[1] : location.search,
    ).get('week'),
  )
  return Number.isInteger(week) && week >= 1 && week <= 8 ? week : 1
}
export function shareUrl(path: string) {
  return new URL(import.meta.env.BASE_URL + path, window.location.origin).href
}
