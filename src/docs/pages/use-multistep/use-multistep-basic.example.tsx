import { useMultistep } from 'secret-lib'

const STEP_COUNT = 4

export const UseMultistepBasic = () => {
  const [
    step,
    {
      goToNextStep,
      goToPreviousStep,
      reset,
      canGoToNextStep,
      canGoToPreviousStep
    }
  ] = useMultistep(STEP_COUNT)

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="flex gap-2">
        {Array.from({ length: STEP_COUNT }, (_, index) => (
          <span
            key={index}
            className={`h-1.5 w-10 rounded-full transition ${
              index <= step ? 'bg-blue-500' : 'bg-zinc-200 dark:bg-zinc-800'
            }`}
          />
        ))}
      </div>
      <span className="text-sm">
        Step {step + 1} of {STEP_COUNT}
      </span>
      <div className="flex gap-2">
        <button
          type="button"
          disabled={!canGoToPreviousStep}
          onClick={goToPreviousStep}
        >
          Back
        </button>
        <button
          type="button"
          disabled={!canGoToNextStep}
          onClick={goToNextStep}
        >
          Next
        </button>
        <button type="button" onClick={reset}>
          Reset
        </button>
      </div>
    </div>
  )
}
