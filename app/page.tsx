import { getExercisesByList } from "@/data/exercises"
import ListSection from "@/components/ListSection"

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="py-8 px-4 text-center">
        <h1 className="text-3xl font-bold">Review: Arrow Functions</h1>
        <p className="text-zinc-500 mt-2">
          30 exercícios interativos sobre Arrow Functions em JavaScript
        </p>
      </header>
      <main className="flex-1 max-w-3xl w-full mx-auto px-4 md:px-0 pb-16 space-y-6">
        <ListSection title="Fácil" exercises={getExercisesByList(1)} />
        <ListSection title="Médio" exercises={getExercisesByList(2)} />
        <ListSection title="Difícil" exercises={getExercisesByList(3)} />
      </main>
    </div>
  )
}
