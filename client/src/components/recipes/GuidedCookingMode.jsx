import { useEffect, useState } from 'react'

function GuidedCookingMode({
  recipe,
  adjustedIngredients,
  checkedIngredients,
  completedSteps,
  activeStep,
  onToggleIngredient,
  onCompleteStep,
  onPreviousStep,
  onSelectStep,
  onExit,
}) {
  const [remainingSeconds, setRemainingSeconds] = useState(300)
  const [isTimerRunning, setIsTimerRunning] = useState(false)
  const [timerMinutes, setTimerMinutes] = useState(5)

  const totalSteps = recipe.instructions.length
  const currentInstruction = recipe.instructions[activeStep]
  const currentStepComplete = completedSteps.includes(activeStep)
  const progress = Math.round(
    (completedSteps.length / totalSteps) * 100
  )

  const stepImage =
    recipe.stepImages?.[activeStep] || recipe.image

  useEffect(() => {
    if (!isTimerRunning) return

    const interval = setInterval(() => {
      setRemainingSeconds((previous) => {
        if (previous <= 1) {
          setIsTimerRunning(false)
          return 0
        }

        return previous - 1
      })
    }, 1000)

    return () => clearInterval(interval)
  }, [isTimerRunning])

  function formatTime(seconds) {
    const minutes = Math.floor(seconds / 60)
    const remaining = seconds % 60

    return `${String(minutes).padStart(2, '0')}:${String(remaining).padStart(2, '0')}`
  }

  function resetTimer() {
    setIsTimerRunning(false)
    setRemainingSeconds(timerMinutes * 60)
  }

  function changeTimerMinutes(value) {
    const minutes = Math.min(180, Math.max(1, Number(value) || 1))

    setTimerMinutes(minutes)
    setRemainingSeconds(minutes * 60)
    setIsTimerRunning(false)
  }

  function handleNextStep() {
    onCompleteStep()

    if (activeStep === totalSteps - 1) {
      setIsTimerRunning(false)
    }
  }

  return (
    <main className="min-h-screen bg-[#F5EBDD]">
      <header className="sticky top-0 z-30 border-b border-[#84592B]/20 bg-[#F5EBDD]/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 md:px-10">
          <div>
            <p className="font-display text-2xl text-[#442D1C]">
              ZaikaAI
            </p>
            <p className="text-[10px] uppercase tracking-[0.2em] text-[#84592B]">
              Guided cooking
            </p>
          </div>

          <button
            onClick={onExit}
            className="rounded-full border border-[#84592B]/30 px-4 py-2 text-sm text-[#442D1C] transition hover:bg-[#84592B]/10"
          >
            Exit cooking
          </button>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-5 py-8 md:px-10 md:py-12">
        <div className="mb-8">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <p className="text-xs uppercase tracking-[0.2em] text-[#84592B]">
              {recipe.name}
            </p>

            <p className="text-sm text-[#84592B]">
              Step {activeStep + 1} of {totalSteps}
            </p>
          </div>

          <div className="h-2 overflow-hidden rounded-full bg-[#84592B]/15">
            <div
              className="h-full rounded-full bg-[#9D9167] transition-all duration-300"
              style={{
                width: `${((activeStep + 1) / totalSteps) * 100}%`,
              }}
            />
          </div>

          <p className="mt-2 text-right text-xs text-[#84592B]">
            {progress}% completed
          </p>
        </div>

        <div className="grid items-start gap-10 lg:grid-cols-[1.5fr_0.8fr]">
          <section>
            <div className="mb-8 overflow-hidden rounded-2xl">
              <img
                src={stepImage}
                alt={`${recipe.name} cooking step ${activeStep + 1}`}
                className="aspect-[16/9] w-full object-cover"
              />
            </div>

            <p className="mb-3 text-xs uppercase tracking-[0.25em] text-[#84592B]">
              Step {String(activeStep + 1).padStart(2, '0')}
            </p>

            <h1 className="mb-6 font-display text-4xl leading-tight text-[#442D1C] md:text-5xl">
              {currentInstruction}
            </h1>

            {currentStepComplete && (
              <p className="mb-6 text-sm font-medium text-[#6D7951]">
                ✓ This step is completed.
              </p>
            )}

            <div className="flex flex-col gap-3 sm:flex-row">
              <button
                onClick={onPreviousStep}
                disabled={activeStep === 0}
                className="rounded-full border border-[#84592B]/30 px-7 py-3 text-sm text-[#442D1C] transition hover:bg-[#84592B]/10 disabled:cursor-not-allowed disabled:opacity-30"
              >
                ← Previous
              </button>

              <button
                onClick={handleNextStep}
                className="rounded-full bg-[#442D1C] px-8 py-3 text-sm font-medium text-[#F5EBDD] transition hover:bg-[#743014]"
              >
                {activeStep === totalSteps - 1
                  ? 'Finish cooking ✓'
                  : currentStepComplete
                    ? 'Next step →'
                    : 'Complete & continue →'}
              </button>
            </div>

            <div className="mt-12">
              <p className="mb-5 text-xs uppercase tracking-[0.2em] text-[#84592B]">
                Your cooking journey
              </p>

              <div className="space-y-2">
                {recipe.instructions.map((instruction, index) => {
                  const isComplete = completedSteps.includes(index)
                  const isActive = activeStep === index

                  return (
                    <button
                      key={index}
                      onClick={() => onSelectStep(index)}
                      className={`flex w-full items-start gap-4 rounded-xl p-4 text-left transition ${
                        isActive
                          ? 'bg-[#84592B]/15'
                          : 'hover:bg-[#84592B]/5'
                      }`}
                    >
                      <span className="font-display text-xl italic text-[#84592B]">
                        {isComplete
                          ? '✓'
                          : String(index + 1).padStart(2, '0')}
                      </span>

                      <span
                        className={`text-sm leading-relaxed ${
                          isComplete
                            ? 'text-[#84592B]/60 line-through'
                            : 'text-[#442D1C]'
                        }`}
                      >
                        {instruction}
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>
          </section>

          <aside className="space-y-6 lg:sticky lg:top-28">
            <div className="rounded-2xl border border-[#84592B]/20 bg-white/50 p-6">
              <p className="mb-5 text-xs uppercase tracking-[0.2em] text-[#84592B]">
                Cooking timer
              </p>

              <div className="text-center">
                <p className="font-display text-5xl tabular-nums text-[#442D1C]">
                  {formatTime(remainingSeconds)}
                </p>

                <p className="mt-2 text-xs text-[#84592B]">
                  {remainingSeconds === 0
                    ? "Time's up!"
                    : isTimerRunning
                      ? 'Timer is running'
                      : 'Ready when you are'}
                </p>
              </div>

              <label className="mt-6 block text-xs text-[#84592B]">
                Set timer duration (minutes)
                <input
                  type="number"
                  min="1"
                  max="180"
                  value={timerMinutes}
                  disabled={isTimerRunning}
                  onChange={(event) =>
                    changeTimerMinutes(event.target.value)
                  }
                  className="mt-2 w-full rounded-lg border border-[#84592B]/25 bg-[#F5EBDD] px-4 py-3 text-[#442D1C] outline-none focus:border-[#84592B] disabled:opacity-50"
                />
              </label>

              <div className="mt-4 flex gap-3">
                <button
                  onClick={() => setIsTimerRunning((previous) => !previous)}
                  disabled={remainingSeconds === 0}
                  className="flex-1 rounded-full bg-[#442D1C] px-4 py-3 text-sm font-medium text-[#F5EBDD] transition hover:bg-[#743014] disabled:opacity-40"
                >
                  {isTimerRunning ? 'Pause' : 'Start'}
                </button>

                <button
                  onClick={resetTimer}
                  className="rounded-full border border-[#84592B]/30 px-5 py-3 text-sm text-[#442D1C] transition hover:bg-[#84592B]/10"
                >
                  Reset
                </button>
              </div>
            </div>

            <div className="rounded-2xl border border-[#84592B]/20 bg-white/50 p-6">
              <div className="mb-5 flex items-center justify-between gap-2">
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-[#84592B]">
                    Your ingredients
                  </p>
                  <p className="mt-1 text-sm text-[#442D1C]">
                    Tick as you prepare
                  </p>
                </div>

                <span className="font-display text-xl text-[#84592B]">
                  {checkedIngredients.length}/{recipe.ingredients.length}
                </span>
              </div>

              <div className="space-y-4">
                {adjustedIngredients.map((ingredient, index) => {
                  const isChecked = checkedIngredients.includes(index)

                  return (
                    <label
                      key={`${ingredient.name}-${index}`}
                      className="flex cursor-pointer items-center gap-3"
                    >
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => onToggleIngredient(index)}
                        className="h-5 w-5 accent-[#84592B]"
                      />

                      <span
                        className={`flex-1 text-sm ${
                          isChecked
                            ? 'text-[#84592B]/50 line-through'
                            : 'text-[#442D1C]'
                        }`}
                      >
                        {ingredient.name}
                      </span>

                      <span className="text-xs text-[#84592B]">
                        {ingredient.quantity}
                      </span>
                    </label>
                  )
                })}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </main>
  )
}

export default GuidedCookingMode
