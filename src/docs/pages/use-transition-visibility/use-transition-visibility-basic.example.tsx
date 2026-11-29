import { useTransitionVisibility } from 'secret-lib'

export const UseTransitionVisibilityBasic = () => {
  const { isMounted, isVisible, onShow, onHide } = useTransitionVisibility({
    enterDelay: 0,
    exitDelay: 200
  })

  return (
    <div className="flex flex-col items-center gap-4">
      <button type="button" onClick={isVisible ? onHide : onShow}>
        {isVisible ? 'Hide' : 'Show'}
      </button>
      <div className="h-16">
        {isMounted && (
          <div
            className={`rounded-xl bg-blue-500 px-6 py-4 text-sm text-white transition duration-200 ${
              isVisible ? 'scale-100 opacity-100' : 'scale-95 opacity-0'
            }`}
          >
            Mounted only while needed
          </div>
        )}
      </div>
    </div>
  )
}
