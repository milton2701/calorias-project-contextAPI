import { useContext } from "react";
import { ActivityContext } from "../context/ActivityContext";

export const  useActivity = () => {
    const context = useContext(ActivityContext)
    if (!context) {
        throw new Error("useActivity debe ser utilizado dentro de un ActivityProvider")
    }
    return context
}