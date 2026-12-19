/** GNB 탭 구성. 순서가 곧 탭 순서다. 컴포넌트·아이콘 import 를 섞지 않는다. */
export const tabRoutes = [
  { name: 'home', label: '홈', href: '/' },
  { name: 'chat', label: '채팅', href: '/chat' },
  { name: 'my', label: '내정보', href: '/my' },
] as const

export type TabName = (typeof tabRoutes)[number]['name']

/** '/chat/123' 같은 하위 경로도 해당 탭을 활성으로 본다. */
export function getActiveTab(pathname: string): TabName | null {
  return tabRoutes.find(tab => pathname === tab.href || pathname.startsWith(`${tab.href}/`))?.name ?? null
}
