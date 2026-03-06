import type { Activity } from '../types/';

export type ActivityActions = 
{
    type: 'save-activity',
    payload: {newActivity : Activity}
} | 
{
    type: 'set-activeId',
    payload: {id : Activity['id']}
} |
{
    type: 'delete-activity',
    payload: {id : Activity['id']}
} |
{
    type: 'restart-activities'
}
export type ActivityState = {
    activities: Activity[]
    activeId: Activity['id']
}

let localStorageActivities = () : Activity[] => {
    const activities = localStorage.getItem('activities')
    return activities ? JSON.parse(activities) : []
}

export const initialState: ActivityState = {
    activities: localStorageActivities(),
    activeId: ''
    
}

export const activityReducer = (
    state: ActivityState = initialState,
    action: ActivityActions 
) => {
    if(action.type === 'save-activity') {
        //MANEJA LA LOGICA PARA ACTUALIZAR EL STATE

        let updatedActivities : Activity[] = []
        if (state.activeId) {
            updatedActivities = state.activities.map(activity => activity.id === state.activeId ? action.payload.newActivity : activity)
        }else{
            updatedActivities = [...state.activities, action.payload.newActivity]
        }
        return {
            ...state,
            activities: updatedActivities,
            activeId: ''
        }
        
    }
    if(action.type === 'set-activeId'){
        return{
            ...state,
            activeId: action.payload.id
        }
    }
    if (action.type === 'delete-activity'){
        return {
            ...state,
            activities: state.activities.filter(act => act.id !== action.payload.id),
        }
    }
    if (action.type === 'restart-activities'){
        return {
            activities: [],
            activeId: ''
        }
    }
    return state
}