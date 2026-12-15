// 조건식이 false이거나 값이 비어 있으면 해당 인자를 건너뛴다.
type ClassValue = string | Record<string, boolean> | false | null | undefined

export function bindClassNames(styles: Record<string, string>) {
    return (...args: ClassValue[]): string => {
        return args
            .flatMap(arg => {
                if (!arg) return []
                if (typeof arg === 'string') return arg.split(/\s+/).filter(Boolean)
                return Object.keys(arg).filter(key => arg[key])
            })
            .map(name => Object.hasOwn(styles, name) ? styles[name] : name)
            .join(' ')
    }
}
