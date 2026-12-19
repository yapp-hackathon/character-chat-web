import { useEffect, useRef, useState } from 'react'

function cameraError(error: unknown): string {
  const name = error instanceof DOMException ? error.name : ''
  if (name === 'NotAllowedError' || name === 'SecurityError') return '카메라 권한이 허용되지 않았어요. 브라우저의 사이트 설정에서 권한을 허용한 뒤 다시 시도해 주세요.'
  if (name === 'NotFoundError') return '사용할 수 있는 카메라가 없어요. 카메라 연결을 확인해 주세요.'
  if (name === 'NotReadableError' || name === 'AbortError') return '카메라를 켤 수 없어요. 다른 앱에서 사용 중인지 확인한 뒤 다시 시도해 주세요.'
  return '카메라를 시작하지 못했어요. 잠시 후 다시 시도해 주세요.'
}

export function useCamera() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const streamRef = useRef<MediaStream | null>(null)
  const requestRef = useRef(0)
  const [status, setStatus] = useState<'idle' | 'loading' | 'ready' | 'error'>('idle')
  const [error, setError] = useState('')
  const [mirrored, setMirrored] = useState(true)

  function release() {
    requestRef.current += 1
    streamRef.current?.getTracks().forEach(track => {
      track.onended = null
      track.stop()
    })
    streamRef.current = null
    if (videoRef.current) videoRef.current.srcObject = null
  }

  function stop() {
    release()
    setStatus('idle')
  }

  async function start() {
    release()
    setError('')
    if (!window.isSecureContext || !navigator.mediaDevices?.getUserMedia) {
      setError(!window.isSecureContext ? '카메라는 보안 연결에서 사용할 수 있어요. HTTPS 주소 또는 localhost로 접속해 주세요.' : '이 브라우저에서는 카메라를 사용할 수 없어요. 카메라를 지원하는 브라우저로 접속해 주세요.')
      setStatus('error')
      return
    }
    const request = requestRef.current
    setStatus('loading')
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: 'user' } }, audio: false })
      if (request !== requestRef.current) {
        stream.getTracks().forEach(track => track.stop())
        return
      }
      streamRef.current = stream
      const video = videoRef.current
      if (!video) { release(); return }
      const track = stream.getVideoTracks()[0]
      setMirrored(track?.getSettings().facingMode !== 'environment')
      if (track) track.onended = () => {
        release()
        setError('카메라 연결이 끊어졌어요. 다시 켜 주세요.')
        setStatus('error')
      }
      video.srcObject = stream
      await video.play()
      if (request === requestRef.current) setStatus('ready')
    } catch (cause) {
      if (request !== requestRef.current) return
      release()
      setError(cameraError(cause))
      setStatus('error')
    }
  }

  useEffect(() => {
    const initialRequest = requestRef.current
    if (window.isSecureContext && typeof navigator.mediaDevices?.getUserMedia === 'function' && typeof navigator.permissions?.query === 'function') {
      navigator.permissions.query({ name: 'camera' as PermissionName }).then(permission => {
        if (permission.state === 'granted' && requestRef.current === initialRequest && !document.hidden) {
          void start()
        }
      }).catch(() => {
        // 카메라 권한 조회를 지원하지 않는 브라우저는 버튼으로 시작한다.
      })
    }
    function suspend() {
      release()
      setStatus('idle')
    }
    function onVisibility() {
      if (document.hidden) suspend()
    }
    document.addEventListener('visibilitychange', onVisibility)
    window.addEventListener('pagehide', suspend)
    return () => {
      document.removeEventListener('visibilitychange', onVisibility)
      window.removeEventListener('pagehide', suspend)
      release()
    }
  }, [])

  return { videoRef, status, error, mirrored, start, stop }
}
