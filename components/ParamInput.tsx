"use client"

import type { ParamDef } from "@/data/types"

interface ParamInputProps {
  param: ParamDef
  value: unknown
  onChange: (value: unknown) => void
}

export default function ParamInput({ param, value, onChange }: ParamInputProps) {
  const isComplexType =
    param.type === "object" ||
    param.type === "object[]" ||
    param.type === "number[]" ||
    param.type === "string[]"

  if (param.type === "boolean") {
    return (
      <div>
        <label htmlFor={param.name} className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">
          {param.label}
        </label>
        <select
          id={param.name}
          value={value === true ? "true" : "false"}
          onChange={(e) => onChange(e.target.value === "true")}
          className="border rounded-lg p-2 w-full bg-transparent dark:bg-zinc-800 dark:border-zinc-700 dark:text-zinc-100"
        >
          <option value="true">true</option>
          <option value="false">false</option>
        </select>
      </div>
    )
  }

  if (isComplexType) {
    return <ComplexInput param={param} value={value} onChange={onChange} />
  }

  return (
    <div>
      <label htmlFor={param.name} className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">
        {param.label}
      </label>
      {param.type === "number" ? (
        <div>
          <input
            type="number"
            id={param.name}
            value={(value as number | undefined) ?? ""}
            onChange={(e) => onChange(e.target.value === "" ? "" : Number(e.target.value))}
            className={`border rounded-lg p-2 w-full bg-transparent dark:bg-zinc-800 dark:text-zinc-100 ${value !== "" && (typeof value !== "number" || Number.isNaN(value)) ? "border-red-500" : "dark:border-zinc-700"}`}
          />
          {value !== "" && (typeof value !== "number" || Number.isNaN(value)) && (
            <p role="alert" className="text-red-500 text-sm mt-1">Valor inválido</p>
          )}
        </div>
      ) : (
        <input
          type="text"
          id={param.name}
          value={(value as string | undefined) ?? ""}
          onChange={(e) => onChange(e.target.value)}
          className="border rounded-lg p-2 w-full bg-transparent dark:bg-zinc-800 dark:border-zinc-700 dark:text-zinc-100"
        />
      )}
    </div>
  )
}

function ComplexInput({ param, value, onChange }: ParamInputProps) {
  const displayValue =
    value === undefined || value === null || value === ""
      ? ""
      : typeof value === "string"
        ? value
        : JSON.stringify(value, null, 2)

  const isValid = (() => {
    if (displayValue === "") return true
    try {
      JSON.parse(displayValue)
      return true
    } catch {
      return false
    }
  })()

  return (
    <div>
      <label htmlFor={param.name} className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">
        {param.label}
      </label>
      <textarea
        id={param.name}
        value={displayValue}
        onChange={(e) => {
          const raw = e.target.value
          try {
            onChange(JSON.parse(raw))
          } catch {
            onChange(raw)
          }
        }}
        placeholder="Digite JSON válido"
        aria-invalid={!isValid && displayValue !== ""}
        aria-describedby={!isValid && displayValue !== "" ? `${param.name}-error` : undefined}
        className={`border rounded-lg p-2 w-full font-mono text-sm bg-transparent dark:bg-zinc-800 dark:text-zinc-100 ${displayValue === "" ? "" : isValid ? "border-green-500 dark:border-green-400" : "border-red-500 dark:border-red-400"}`}
        rows={3}
      />
      {displayValue !== "" && !isValid && (
        <p id={`${param.name}-error`} role="alert" className="text-red-500 text-sm mt-1">
          JSON inválido
        </p>
      )}
    </div>
  )
}
