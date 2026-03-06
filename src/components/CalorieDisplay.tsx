type CarolieDisplayProps = {
    contCalorie: number
    text : string
}
export default function CalorieDisplay({contCalorie, text}: CarolieDisplayProps) {
  return (
    <p className="text-white font-bold rounded-full grid grid-cols-1 gap-3 text-center">
        <span className="font-black text-6xl text-orange">
            {contCalorie} Kcal
        </span>
        {text}
    </p>
  )
}

