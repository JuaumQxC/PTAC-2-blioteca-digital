

import { useState } from "react"

export default function ReservationForm (){
    const [email, setEmail] = useState('')
    const [check, setCheck] = useState('')
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    
    function envioEmail(event){
        event.preventDefault()

       if (email.trim() === '' || !regex.test(email)) {
            setCheck('erro')
            return
       }else{
        setCheck('valido')
        setEmail('')
        return
       }
    }

    function correcao(event){
        setEmail(event.target.value)
        if (check !== ''){
            setCheck('')
        }
    }

    return (
        <div className="flex flex-col gap-5 p-4">
            <h1 className="text-center">receba ofertas e novidades da nossa biblioteca!</h1>
            <form onSubmit={envioEmail} noValidate className="flex flex-col items-center gap-3">
                <div className="flex flex-row justify-center gap-5">
                    <input 
                    type="email"
                    value={email}
                    onChange={correcao}
                    placeholder="Digite seu Email."
                    className="bg-gray-700 rounded p-2" 
                />
                <button className="bg-green-500 p-1 rounded text-black">
                    enviar
                </button>
                </div>
                <p className="text-sm">
                    {check === 'erro' && <span className="text-red-600">Insira um email válido!</span>}
                    {check === 'valido' && <span className="text-green-500">Enviado com sucesso!</span>}
                </p>
            </form>
        </div>
    )
}