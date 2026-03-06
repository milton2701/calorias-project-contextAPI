import { useMemo , useReducer, createContext, type ReactNode, type Dispatch} from "react";
import { activityReducer, initialState, type ActivityActions, type ActivityState } from "../reducers/activityReducer";
import type { Activity } from "../types";
import { categories } from "../data/categories";

type ActivityProviderProps = {
    children: ReactNode
}

type ActivityContextProps = {
    state : ActivityState,
    dispatch : Dispatch<ActivityActions>
    calorieConsumed: number,
    calorieBurned: number,
    calorieNet: number,
    categoryName : (category: number) => string[],
    isEmptyActivities: boolean
}


export const ActivityContext = createContext<ActivityContextProps>({} as ActivityContextProps)

export const ActivityProvider = ({children } : ActivityProviderProps) => {

    const [state, dispatch] = useReducer(activityReducer, initialState)
     //CONTADORES

    //Cada  vez que la lista de actividades cambie, se vuelve a calcular el total de calorias consumidas
    const calorieConsumed = useMemo(() => state.activities.reduce((total, act) => act.category === 1 ? total + act.calories : total, 0), [state.activities])
    const calorieBurned = useMemo(() => state.activities.reduce((total, act) => act.category === 2 ? total + act.calories : total, 0), [state.activities])
    const  calorieNet = useMemo(() => calorieConsumed - calorieBurned,  [state.activities])
    const categoryName = useMemo(() => 
    (category: Activity['category']) => categories.map(cat => cat.id === category ? cat.name : '')  , [state.activities])
    const isEmptyActivities = useMemo(() => state.activities.length === 0, [state.activities])

    return (
        <ActivityContext.Provider value={{
            state,
            dispatch,
            calorieConsumed,
            calorieBurned,
            calorieNet,
            categoryName,
            isEmptyActivities
        }}>
            {children}
        </ActivityContext.Provider>
    )
}