import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type AnchorHTMLAttributes,
  type FC,
  type MouseEvent,
  type ReactNode,
} from 'react'

interface RouterContextValue {
  pathname: string
  navigate: (to: string) => void
}

const RouterContext = createContext<RouterContextValue>({
  pathname: '/',
  navigate: () => {},
})

function normalizePath(path: string): string {
  const clean = path.split('#')[0].split('?')[0] || '/'
  if (clean.length > 1 && clean.endsWith('/')) {
    return clean.slice(0, -1)
  }
  return clean
}

function scrollToTarget(hash: string) {
  if (!hash) {
    window.scrollTo({ top: 0, behavior: 'auto' })
    return
  }
  const id = hash.replace(/^#/, '')
  const tryScroll = (attempts = 0) => {
    const target = document.getElementById(id)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
      return
    }
    if (attempts < 10) {
      requestAnimationFrame(() => tryScroll(attempts + 1))
    }
  }
  requestAnimationFrame(() => tryScroll(0))
}

export const RouterProvider: FC<{ children: ReactNode }> = ({ children }) => {
  const [pathname, setPathname] = useState<string>(() =>
    normalizePath(window.location.pathname),
  )

  useEffect(() => {
    const onPopState = () => {
      setPathname(normalizePath(window.location.pathname))
      scrollToTarget(window.location.hash)
    }
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  const navigate = useCallback((to: string) => {
    if (
      to.startsWith('http://') ||
      to.startsWith('https://') ||
      to.startsWith('mailto:') ||
      to.startsWith('tel:')
    ) {
      window.open(to, '_blank', 'noopener,noreferrer')
      return
    }

    const [rawPath, hashPart] = to.split('#')
    const nextPath = rawPath ? normalizePath(rawPath) : normalizePath(window.location.pathname)
    const nextHash = hashPart ? `#${hashPart}` : ''
    const currentNormalized = normalizePath(window.location.pathname)

    if (nextPath !== currentNormalized || window.location.hash !== nextHash) {
      window.history.pushState({}, '', `${nextPath}${nextHash}`)
    }

    setPathname(nextPath)
    scrollToTarget(nextHash)
  }, [])

  return (
    <RouterContext.Provider value={{ pathname, navigate }}>
      {children}
    </RouterContext.Provider>
  )
}

export function useRouter() {
  return useContext(RouterContext)
}

export interface LinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  to: string
}

export const Link: FC<LinkProps> = ({ to, onClick, children, ...rest }) => {
  const { navigate } = useRouter()
  const isExternal =
    to.startsWith('http://') ||
    to.startsWith('https://') ||
    to.startsWith('mailto:') ||
    to.startsWith('tel:')

  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (onClick) onClick(e)
    if (e.defaultPrevented) return
    if (isExternal || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    e.preventDefault()
    navigate(to)
  }

  return (
    <a
      href={to}
      onClick={handleClick}
      {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      {...rest}
    >
      {children}
    </a>
  )
}
