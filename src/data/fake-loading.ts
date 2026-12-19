import { useEffect, useState } from 'react'

/**
 * 서버에서 불러오는 것처럼 보이게 하는 지연(ms). 지금은 API 가 없어 화면이 이 시간만큼 스켈레톤을 보여 준다.
 */
const fakeLoadingMs = 700

/**
 * 가짜 로딩. requestKey 로 요청 하나를 가리키고, 그 요청이 "도착"하기 전까지 true 를 돌려준다.
 * 화면에 처음 들어왔을 때와 requestKey 가 바뀔 때마다 fakeLoadingMs 동안 true 다.
 * API 가 생기면 이 파일을 지우고 실제 요청의 대기 상태를 쓴다. 화면은 받은 값이 true 인 동안 스켈레톤을 그리면 된다.
 */
export function useFakeLoading(requestKey: string) {
  const [loadedKey, setLoadedKey] = useState<string | null>(null)

  useEffect(() => {
    const timer = window.setTimeout(() => setLoadedKey(requestKey), fakeLoadingMs)
    return () => window.clearTimeout(timer)
  }, [requestKey])

  return loadedKey !== requestKey
}
