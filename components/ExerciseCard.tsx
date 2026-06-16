"use client"

import { useState, useCallback } from "react"
import type { Exercise } from "@/data/types"
import ParamInput from "./ParamInput"

interface ExerciseCardProps {
  exercise: Exercise
}

export default function ExerciseCard({ exercise }: ExerciseCardProps) {
  const [params, setParams] = useState<Record<string, unknown>>({})
  const [result, setResult] = useState<unknown>(null)
  const [error, setError] = useState<string | null>(null)

  const handleParamChange = useCallback((name: string, value: unknown) => {
    setParams((prev) => ({ ...prev, [name]: value }))
  }, [])

  function getParamValue(value: unknown, type: string): unknown {
    if (typeof value === "string") {
      if (
        type === "object" ||
        type === "object[]" ||
        type === "number[]" ||
        type === "string[]"
      ) {
        try {
          return JSON.parse(value)
        } catch {
          return value
        }
      }
    }
    return value
  }

  function handleExecute() {
    setError(null)

    for (const p of exercise.params) {
      if (p.type === "number") {
        const val = params[p.name]
        if (val === "" || val === undefined || Number.isNaN(Number(val))) {
          setError("Preencha todos os campos corretamente")
          setResult(null)
          return
        }
      }
    }

    try {
      const fn = new Function("return " + exercise.solutionFn)()
      const paramValues = exercise.params.map((p) =>
        getParamValue(params[p.name], p.type)
      )
      const res = fn(...paramValues)
      setResult(res)
    } catch (e) {
      setError(e instanceof Error ? e.message : "Erro ao executar")
      setResult(null)
    }
  }

  function handleExample(exampleParams: unknown[]) {
    const newParams: Record<string, unknown> = {}
    exercise.params.forEach((p, i) => {
      newParams[p.name] = exampleParams[i]
    })
    setParams(newParams)
    setResult(null)
    setError(null)
  }

  const isObject = result !== null && typeof result === "object"

  return (
    <article className="bg-white dark:bg-zinc-900 border rounded-xl shadow-sm p-4 space-y-4">
      <h3 className="text-lg font-semibold dark:text-zinc-100">{exercise.title}</h3>
      <p className="text-zinc-600 dark:text-zinc-400">{exercise.question}</p>

      {exercise.params.length > 0 && (
        <div className="space-y-3">
          {exercise.params.map((p) => (
            <ParamInput
              key={p.name}
              param={p}
              value={params[p.name] ?? ""}
              onChange={(v) => handleParamChange(p.name, v)}
            />
          ))}
        </div>
      )}

      {exercise.examples.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {exercise.examples.map((ex, i) => (
            <button
              key={i}
              onClick={() => handleExample(ex.params)}
              className="border rounded-lg px-3 py-1 text-sm hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800 transition-colors"
            >
              {ex.label}
            </button>
          ))}
        </div>
      )}

      <button
        onClick={handleExecute}
        className="bg-zinc-900 text-white rounded-lg px-4 py-2 hover:bg-zinc-700 transition-colors"
      >
        Executar
      </button>

      {error && (
        <div
          role="alert"
          className="text-red-600 text-sm bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-3"
        >
          {error}
        </div>
      )}

      {result !== null && result !== undefined && !error && (
        <div role="status" className="bg-zinc-50 dark:bg-zinc-800 border dark:border-zinc-700 rounded-lg p-3 overflow-x-auto">
          <span className="text-sm font-medium text-zinc-500 dark:text-zinc-400">Resultado:</span>
          {isObject ? (
            <pre className="mt-1 text-sm font-mono whitespace-pre-wrap break-all">
              {JSON.stringify(result, null, 2)}
            </pre>
          ) : (
            <p className="mt-1 text-sm font-mono">{String(result)}</p>
          )}
        </div>
      )}
    </article>
  )
}
