import { useState } from "react"
import ReservationForm from "./ReservationForm"

export default function Footer (){
    return (
        <footer className="flex items-center justify-between p-4 bg-blue-800 font-mono text-gray-300">
            <h1 className="text-2xl font-extrabold">Projeto por João Augusto</h1>
            <ReservationForm></ReservationForm>
        </footer>
    )
}