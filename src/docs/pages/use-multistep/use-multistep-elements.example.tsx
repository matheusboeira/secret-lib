import { useMultistep } from 'secret-lib'

export const UseMultistepElements = () => {
  const [step, { goToNextStep, goToPreviousStep, isFirstStep, isLastStep }] =
    useMultistep([
      <p key="account">1. Create your account</p>,
      <p key="profile">2. Fill in your profile</p>,
      <p key="done">3. You are all set!</p>
    ])

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="text-sm">{step}</div>
      <div className="flex gap-2">
        <button type="button" disabled={isFirstStep} onClick={goToPreviousStep}>
          Back
        </button>
        <button type="button" disabled={isLastStep} onClick={goToNextStep}>
          Next
        </button>
      </div>
    </div>
  )
}
