import { useEffect, useState } from 'react'

/**
 * 서버에서 불러오는 것처럼 보이게 하는 지연(ms). 지금은 API 가 없어 화면이 이 시간만큼 스켈레톤을 보여 준다.
 */
const fakeLoadingMs = 700

/** 이미 "도착"한 요청들. 앱을 새로 열기 전까지 남아서, 같은 요청은 다시 기다리지 않는다. */
const loadedKeys = new Set<string>()

/**
 * 가짜 로딩. requestKey 로 요청 하나를 가리키고, 그 요청이 "도착"하기 전까지 true 를 돌려준다.
 * 요청마다 앱을 연 뒤 처음 한 번만 fakeLoadingMs 동안 true 다. 화면에 다시 들어와도 다시 걸리지 않는다.
 * API 가 생기면 이 파일을 지우고 실제 요청의 대기 상태를 쓴다. 화면은 받은 값이 true 인 동안 스켈레톤을 그리면 된다.
 */
export function useFakeLoading(requestKey: string) {
  // loadedKeys 는 React 밖에 있으므로, 도착했을 때 다시 그리게만 한다.
  const [, setArrivals] = useState(0)

  useEffect(() => {
    if (loadedKeys.has(requestKey)) return
    const timer = window.setTimeout(() => {
      loadedKeys.add(requestKey)
      setArrivals(count => count + 1)
    }, fakeLoadingMs)
    return () => window.clearTimeout(timer)
  }, [requestKey])

  return !loadedKeys.has(requestKey)
}
