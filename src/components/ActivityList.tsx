import { PencilSquareIcon, XCircleIcon } from '@heroicons/react/24/outline';
import { useActivity } from "../hooks/useActivity";




export default function ActivityList() {

    const { state, dispatch, categoryName, isEmptyActivities } = useActivity()
    const { activities } = state
  return (
    <>
        <h2 className="text-4xl font-bold text-slate-600 text-center uppercase">
            Comida y Actividades
        </h2>

        { isEmptyActivities ? <p className="text-center font-bold my-5">No hay actividades...</p> :
            activities.map(act => (
                <div key={act.id} className="px-5 py-10 bg-white mt-5 flex
                justify-between shadow">
                    <div className="space-y-2 relative">
                        <p className={`absolute -top-8 -left-8 px-10 py-2 text-white uppercase font-bold ${act.category === 1 ? 'bg-lime-500': 'bg-orange-500'}`}>
                            {categoryName(+act.category)}
                        </p>
                        <p className="text-2xl pt-5 font-bold">
                            {act.name}
                        </p>
                        <p className={`font-black text-4xl ${act.category === 1 ? 'text-lime-500' : 'text-orange-500'}`}>
                            {act.calories} {' '}
                            <span>Calorias</span>
                        </p>
                    </div>
                    <div className="flex gap-5 items-center">
                        <button
                            onClick={() => dispatch({type: 'set-activeId', payload: {id: act.id}})}
                        >
                            <PencilSquareIcon className="h-8 w-8 text-gray=800">
                            </PencilSquareIcon>
                        </button>

                        <button
                            onClick={() => dispatch({type: 'delete-activity', payload: {id: act.id}})}
                        >
                            <XCircleIcon className="h-8 w-8 text-red-500">
                            </XCircleIcon>
                        </button>
                    </div>
                </div>  
            ))
        }
    </>
  )
}
