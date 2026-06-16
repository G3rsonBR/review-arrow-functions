"use client"

import type { Exercise } from "@/data/types"
import ExerciseCard from "./ExerciseCard"

interface ListSectionProps {
  title: string
  listNumber: 1 | 2 | 3
  exercises: Exercise[]
  isOpen: boolean
  onToggle: (title: string) => void
}

export default function ListSection({ title, exercises, isOpen, onToggle }: ListSectionProps) {
  const sectionId = `accordion-${title.toLowerCase()}`

  return (
    <section
      id={`section-${title.toLowerCase()}`}
      className="border-b dark:border-zinc-700"
    >
      <button
        onClick={() => onToggle(title)}
        aria-expanded={isOpen}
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
          className={`w-5 h-5 transition-transform ${isOpen ? "rotate-180" : ""}`}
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
      <div
        id={sectionId}
        role="region"
        aria-label={`${title} - ${exercises.length} exercícios`}
        className={isOpen ? "pb-4" : ""}
      >
        {isOpen && (
          <div className="space-y-4">
            {exercises.map((exercise) => (
              <ExerciseCard key={exercise.id} exercise={exercise} />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
