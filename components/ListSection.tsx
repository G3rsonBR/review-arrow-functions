"use client"

import { useState } from "react"
import type { Exercise } from "@/data/types"
import ExerciseCard from "./ExerciseCard"

interface ListSectionProps {
  title: string
  exercises: Exercise[]
}

export default function ListSection({ title, exercises }: ListSectionProps) {
  const [open, setOpen] = useState(false)
  const sectionId = `accordion-${title.toLowerCase()}`

  return (
    <section className="border-b dark:border-zinc-700">
      <button
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-controls={sectionId}
        className="flex items-center justify-between w-full py-4 cursor-pointer text-left"
      >
        <span className="text-xl font-semibold dark:text-zinc-100">
          {title}{" "}
          <span className="text-zinc-400 dark:text-zinc-500 text-base font-normal">
            ({exercises.length})
          </span>
        </span>
        <svg
          className={`w-5 h-5 transition-transform ${open ? "rotate-180" : ""}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </button>
      {open && (
        <div
          id={sectionId}
          role="region"
          aria-label={`${title} - ${exercises.length} exercícios`}
          className="pb-4 space-y-4"
        >
          {exercises.map((exercise) => (
            <ExerciseCard key={exercise.id} exercise={exercise} />
          ))}
        </div>
      )}
    </section>
  )
}
