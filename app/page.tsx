"use client"

import { useState, useEffect } from "react"
import { getExercisesByList } from "@/data/exercises"
import ListSection from "@/components/ListSection"
import ThemeToggle from "@/components/ThemeToggle"

export default function Home() {
  const [openList, setOpenList] = useState<string | null>(null)

  function handleToggle(title: string) {
    setOpenList(prev => prev === title ? null : title)
  }

  useEffect(() => {
    if (openList) {
      const el = document.getElementById(`section-${openList.toLowerCase()}`)
      el?.scrollIntoView({ behavior: "smooth", block: "start" })
    }
  }, [openList])

  return (
    <div className="min-h-screen flex flex-col relative">
      <div className="absolute top-4 right-4">
        <ThemeToggle />
      </div>
      <header className="py-8 px-4 text-center">
        <h1 className="text-3xl font-bold">Review: Arrow Functions</h1>
        <p className="text-zinc-500 mt-2">
          30 exercícios interativos sobre Arrow Functions em JavaScript
        </p>
      </header>
      <main className="flex-1 max-w-3xl w-full mx-auto px-4 pb-16 space-y-6">
        <ListSection
          title="Fácil"
          listNumber={1}
          exercises={getExercisesByList(1)}
          isOpen={openList === "Fácil"}
          onToggle={handleToggle}
        />
        <ListSection
          title="Médio"
          listNumber={2}
          exercises={getExercisesByList(2)}
          isOpen={openList === "Médio"}
          onToggle={handleToggle}
        />
        <ListSection
          title="Difícil"
          listNumber={3}
          exercises={getExercisesByList(3)}
          isOpen={openList === "Difícil"}
          onToggle={handleToggle}
        />
      </main>
    </div>
  )
}
