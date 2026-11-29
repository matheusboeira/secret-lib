import type { DocPage } from './doc-page'
import { autocompletePage } from './pages/autocomplete'
import { chipPage } from './pages/chip'
import { tooltipPage } from './pages/tooltip'
import { useCallbackRefsPage } from './pages/use-callback-refs'
import { useClickOutsidePage } from './pages/use-click-outside'
import { useControllableStatePage } from './pages/use-controllable-state'
import { useDebouncePage } from './pages/use-debounce'
import { useDisclosurePage } from './pages/use-disclosure'
import { useMultistepPage } from './pages/use-multistep'
import { usePressPage } from './pages/use-press'
import { useShakeAnimationPage } from './pages/use-shake-animation'
import { useStateDebouncePage } from './pages/use-state-debounce'
import { useTransitionVisibilityPage } from './pages/use-transition-visibility'

export const DOC_PAGES: DocPage[] = [
  autocompletePage,
  chipPage,
  tooltipPage,
  useCallbackRefsPage,
  useClickOutsidePage,
  useControllableStatePage,
  useDebouncePage,
  useDisclosurePage,
  useMultistepPage,
  usePressPage,
  useShakeAnimationPage,
  useStateDebouncePage,
  useTransitionVisibilityPage
]
