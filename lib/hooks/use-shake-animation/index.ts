import { useRef } from 'react'

const SHAKE_OFFSETS_PX = [-1, 2, -4, 4, -4, 4, -4, 2, -1]
const SHAKE_DURATION_MS = 820
const SHAKE_EASING = 'cubic-bezier(0.36, 0.07, 0.19, 0.97)'

const createShakeKeyframes = (restingTransform: string): Keyframe[] =>
  [
    restingTransform,
    ...SHAKE_OFFSETS_PX.map((offset) => `translateX(${offset}px)`),
    restingTransform
  ].map((transform) => ({ transform, easing: SHAKE_EASING }))

type UseShakeAnimationProps<T extends HTMLElement> = {
  ref?: React.RefObject<T | null>
  undoIn?: number
  classList?: string[]
}

export const useShakeAnimation = <T extends HTMLElement>({
  ref,
  undoIn = 900,
  classList = []
}: UseShakeAnimationProps<T>) => {
  const isAnimating = useRef(false)
  const classes = ['text-rose-600', 'placeholder:text-rose-600', ...classList]

  const shake = () => {
    if (isAnimating.current || !ref?.current) return

    const element = ref.current
    const keyframes = createShakeKeyframes(getComputedStyle(element).transform)

    isAnimating.current = true
    element.classList.add(...classes)
    element.animate(keyframes, SHAKE_DURATION_MS)

    setTimeout(() => {
      ref.current?.classList.remove(...classes)
      isAnimating.current = false
    }, undoIn)
  }

  return shake
}
