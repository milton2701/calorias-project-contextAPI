import CalorieDisplay from "./CalorieDisplay"
import { useActivity } from "../hooks/useActivity"



export default function CalorieTracker() {

    const {calorieConsumed, calorieBurned, calorieNet} = useActivity()
  return (
    <>
        <h2 className="text-4xl font-black text-white text-center">
            Resumen Total de Calorias
        </h2>
        <div className="flex flex-col items-center md:flex-row md:justify-between gap-5 mt-10">
            <CalorieDisplay contCalorie={calorieConsumed} text="Consumidas"/>
            <CalorieDisplay contCalorie={calorieBurned} text="Quemadas"/>
            <CalorieDisplay contCalorie={calorieNet} text="Netas"/>
        </div>
        

    </>
  )
}
