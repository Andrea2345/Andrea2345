import {
  Children,
  cloneElement,
  forwardRef,
  isValidElement,
  useEffect,
  useMemo,
  useRef,
} from 'react'
import gsap from 'gsap'

const makeSlot = (i, distX, distY, total) => ({
  x: i * distX,
  y: -i * distY,
  z: -i * distX * 1.5,
  zIndex: total - i,
})

const placeNow = (el, slot, skew) =>
  gsap.set(el, {
    x: slot.x,
    y: slot.y,
    z: slot.z,
    xPercent: -50,
    yPercent: -50,
    skewY: skew,
    transformOrigin: 'center center',
    zIndex: slot.zIndex,
    force3D: true,
  })

export const Card = forwardRef(({ customClass, className, ...rest }, ref) => (
  <div
    ref={ref}
    {...rest}
    className={`card-swap-card ${customClass ?? ''} ${className ?? ''}`.trim()}
  />
))
Card.displayName = 'Card'

const CardSwap = ({
  width = 320,
  height = 420,
  cardDistance = 40,
  verticalDistance = 50,
  delay = 3500,
  pauseOnHover = true,
  skewAmount = 5,
  children,
}) => {
  const config = {
    ease: 'elastic.out(0.6,0.9)',
    durDrop: 1.4,
    durMove: 1.4,
    durReturn: 1.4,
    promoteOverlap: 0.85,
    returnDelay: 0.05,
  }

  const childArr = useMemo(() => Children.toArray(children), [children])
  const refs = useMemo(() => childArr.map(() => ({ current: null })), [childArr.length])

  const order = useRef(childArr.map((_, i) => i))
  const tlRef = useRef(null)
  const intervalRef = useRef(null)
  const container = useRef(null)

  useEffect(() => {
    const total = refs.length
    if (total === 0) return

    order.current = childArr.map((_, i) => i)
    refs.forEach((r, i) => {
      if (r.current) placeNow(r.current, makeSlot(i, cardDistance, verticalDistance, total), skewAmount)
    })

    const swap = () => {
      if (order.current.length < 2) return
      const [front, ...rest] = order.current
      const elFront = refs[front].current
      if (!elFront) return
      const tl = gsap.timeline()
      tlRef.current = tl

      tl.to(elFront, {
        y: '+=560',
        duration: config.durDrop,
        ease: config.ease,
      })

      tl.addLabel('promote', `-=${config.durDrop * config.promoteOverlap}`)
      rest.forEach((idx, i) => {
        const el = refs[idx].current
        if (!el) return
        const slot = makeSlot(i, cardDistance, verticalDistance, total)
        tl.set(el, { zIndex: slot.zIndex }, 'promote')
        tl.to(
          el,
          { x: slot.x, y: slot.y, z: slot.z, skewY: skewAmount, duration: config.durMove, ease: config.ease },
          `promote+=${i * 0.15}`
        )
      })

      const backSlot = makeSlot(total - 1, cardDistance, verticalDistance, total)
      tl.addLabel('return', `promote+=${config.durMove * config.returnDelay}`)
      tl.call(() => gsap.set(elFront, { zIndex: backSlot.zIndex }), undefined, 'return')
      tl.set(elFront, { x: backSlot.x, z: backSlot.z }, 'return')
      tl.to(elFront, { y: backSlot.y, duration: config.durReturn, ease: config.ease }, 'return')

      tl.call(() => {
        order.current = [...rest, front]
      })
    }

    intervalRef.current = setInterval(swap, delay)

    let node = null
    let pause, resume
    if (pauseOnHover && container.current) {
      node = container.current
      pause = () => {
        tlRef.current?.pause()
        clearInterval(intervalRef.current)
      }
      resume = () => {
        tlRef.current?.play()
        intervalRef.current = setInterval(swap, delay)
      }
      node.addEventListener('mouseenter', pause)
      node.addEventListener('mouseleave', resume)
    }

    return () => {
      clearInterval(intervalRef.current)
      tlRef.current?.kill()
      if (node) {
        node.removeEventListener('mouseenter', pause)
        node.removeEventListener('mouseleave', resume)
      }
    }
  }, [childArr.length, cardDistance, verticalDistance, delay, pauseOnHover, skewAmount])

  const rendered = childArr.map((child, i) =>
    isValidElement(child)
      ? cloneElement(child, {
          key: i,
          ref: (el) => (refs[i].current = el),
          style: { width, height, ...(child.props.style ?? {}) },
        })
      : child
  )

  return (
    <div ref={container} className="card-swap-container" style={{ width, height }}>
      {rendered}
    </div>
  )
}

export default CardSwap
