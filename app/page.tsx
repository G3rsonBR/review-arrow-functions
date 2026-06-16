"use client"

import { useState } from "react"
import { getExercisesByList } from "@/data/exercises"
import ListSection from "@/components/ListSection"
import ThemeToggle from "@/components/ThemeToggle"

export default function Home() {
  const [openList, setOpenList] = useState<string | null>(null)

  function handleToggle(title: string) {
    if (openList === title) {
      setOpenList(null)
    } else {
      setOpenList(null)
      setTimeout(() => {
        setOpenList(title)
        setTimeout(() => {
          const el = document.getElementById(`section-${title.toLowerCase()}`)
          el?.scrollIntoView({ block: "start" })
        }, 0)
      }, 330)
    }
  }

  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-50 w-full border-b bg-white/80 dark:bg-zinc-950/80 backdrop-blur-sm">
        <div className="max-w-3xl mx-auto flex items-center justify-between px-4 py-3">
          <span className="text-md font-medium text-zinc-700 dark:text-zinc-200">
            G3rsonBR
          </span>
          <ThemeToggle />
        </div>
      </header>
      <header className="py-8 px-4 text-center">
        <h1 className="text-3xl font-bold">Review: Arrow Functions</h1>
        <p className="text-zinc-500 mt-2">30 exercícios interativos sobre Arrow Functions em JavaScript</p>
      </header>
      <main className="flex-1 max-w-3xl w-full mx-auto px-4 pb-16 space-y-6">
        <ListSection
          title="Fácil"
          exercises={getExercisesByList(1)}
          isOpen={openList === "Fácil"}
          onToggle={handleToggle}
        />
        <ListSection
          title="Médio"
          exercises={getExercisesByList(2)}
          isOpen={openList === "Médio"}
          onToggle={handleToggle}
        />
        <ListSection
          title="Difícil"
          exercises={getExercisesByList(3)}
          isOpen={openList === "Difícil"}
          onToggle={handleToggle}
        />
      </main>
    </div>
  )
}
