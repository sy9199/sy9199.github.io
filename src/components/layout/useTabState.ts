import { useLayoutEffect, useState } from 'react'
import { useOutletContext } from 'react-router-dom'

// 각 탭은 서로 다른 타입의 입력값을 보관한다. 같은 탭에서는 상태마다 고유한 키를 쓴다.
export type TabMemory = Map<string, unknown>

export function useTabState<T>(key: string, initial: T) {
    const memory = useOutletContext<TabMemory>()
    const [value, setValue] = useState<T>(() => memory.has(key) ? memory.get(key) as T : initial)

    useLayoutEffect(() => {
        memory.set(key, value)
    }, [memory, key, value])

    return [value, setValue] as const
}
