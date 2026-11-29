import type { DocPage } from '../../doc-page'
import { UseTransitionVisibilityBasic } from './use-transition-visibility-basic.example'
import useTransitionVisibilityBasicCode from './use-transition-visibility-basic.example.tsx?raw'

export const useTransitionVisibilityPage: DocPage = {
  slug: 'use-transition-visibility',
  name: 'useTransitionVisibility',
  group: 'Hooks',
  description:
    'Mounts an element, then makes it visible, and unmounts it only after the exit transition ends.',
  importCode: "import { useTransitionVisibility } from 'secret-lib'",
  examples: [
    {
      title: 'Basic',
      description:
        'isMounted controls the render and isVisible the transition classes.',
      Preview: UseTransitionVisibilityBasic,
      code: useTransitionVisibilityBasicCode
    }
  ],
  api: [
    {
      title: 'Parameters',
      rows: [
        {
          name: 'enterDelay',
          type: 'number',
          defaultValue: '100',
          description: 'Milliseconds between mounting and becoming visible.'
        },
        {
          name: 'exitDelay',
          type: 'number',
          defaultValue: '200',
          description:
            'Milliseconds between hiding and unmounting. Match it to the exit transition.'
        },
        {
          name: 'isDisabled',
          type: 'boolean',
          defaultValue: 'false',
          description: 'Ignores every show and hide call.'
        },
        {
          name: 'onEnter',
          type: '() => void',
          description: 'Called when it becomes visible.'
        },
        {
          name: 'onExit',
          type: '() => void',
          description: 'Called when it starts hiding.'
        }
      ]
    },
    {
      title: 'Returns',
      rows: [
        {
          name: 'isMounted',
          type: 'boolean',
          description: 'Whether the element should be rendered.'
        },
        {
          name: 'isVisible',
          type: 'boolean',
          description: 'Whether the element should look visible.'
        },
        { name: 'onShow', type: '() => void', description: 'Shows it.' },
        { name: 'onHide', type: '() => void', description: 'Hides it.' },
        {
          name: 'onClickAnimation',
          type: '(callback?: () => void, enterDelay?: number) => void',
          description: 'Hides it, runs the callback and shows it again.'
        }
      ]
    }
  ]
}
