import type { DocPage } from '../../doc-page'
import { TooltipBasic } from './tooltip-basic.example'
import tooltipBasicCode from './tooltip-basic.example.tsx?raw'
import { TooltipClick } from './tooltip-click.example'
import tooltipClickCode from './tooltip-click.example.tsx?raw'
import { TooltipCustom } from './tooltip-custom.example'
import tooltipCustomCode from './tooltip-custom.example.tsx?raw'
import { TooltipDisabled } from './tooltip-disabled.example'
import tooltipDisabledCode from './tooltip-disabled.example.tsx?raw'

export const tooltipPage: DocPage = {
  slug: 'tooltip',
  name: 'Tooltip',
  group: 'Components',
  description:
    'A floating label that follows the cursor while it hovers its child, rendered in a portal.',
  importCode: "import { Tooltip } from 'secret-lib'",
  examples: [
    { title: 'Basic', Preview: TooltipBasic, code: tooltipBasicCode },
    {
      title: 'Custom content',
      description:
        'content can be a function that receives whether the tooltip is visible. Style it with classNames and move it with offset.',
      Preview: TooltipCustom,
      code: tooltipCustomCode
    },
    {
      title: 'On click',
      description:
        'With onClick, the tooltip animates again on every click so the change is noticed.',
      Preview: TooltipClick,
      code: tooltipClickCode
    },
    {
      title: 'Disabled',
      Preview: TooltipDisabled,
      code: tooltipDisabledCode
    }
  ],
  api: [
    {
      title: 'Tooltip props',
      rows: [
        {
          name: 'children',
          type: 'ReactElement',
          description:
            'The element that triggers the tooltip. It must accept mouse handlers and className.'
        },
        {
          name: 'content',
          type: 'ReactNode | ((isVisible: boolean) => ReactNode)',
          description: 'What the tooltip shows.'
        },
        {
          name: 'offset',
          type: '{ x: number; y: number }',
          defaultValue: '{ x: 10, y: 15 }',
          description: 'Distance from the cursor, in pixels.'
        },
        {
          name: 'isDisabled',
          type: 'boolean',
          defaultValue: 'false',
          description: 'Stops the tooltip from showing.'
        },
        {
          name: 'classNames',
          type: '{ base?: string; content?: string }',
          description: 'Classes for each slot of the tooltip.'
        },
        {
          name: 'portalTooltip',
          type: 'HTMLElement',
          defaultValue: 'document.body',
          description: 'Where the tooltip is rendered.'
        },
        {
          name: 'portalChildren',
          type: 'HTMLElement | null',
          defaultValue: 'null',
          description:
            'Where a copy of the children is rendered while hovered. Nothing is copied when null.'
        },
        {
          name: 'shouldReanimateOnClick',
          type: 'boolean',
          defaultValue: 'true',
          description: 'Whether the tooltip animates again when clicked.'
        },
        {
          name: 'onClick',
          type: 'MouseEventHandler',
          description: 'Called when the children are clicked.'
        },
        {
          name: 'onMouseEnter',
          type: 'MouseEventHandler',
          description: 'Called when the tooltip shows.'
        },
        {
          name: 'onMouseLeave',
          type: 'MouseEventHandler',
          description: 'Called when the tooltip hides.'
        }
      ]
    }
  ]
}
