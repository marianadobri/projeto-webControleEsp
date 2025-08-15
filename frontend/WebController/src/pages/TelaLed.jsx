import React, { useState } from "react";
import { enderecoServidor } from "../../utils";
import { useEffect } from "react";

export default function TelaLed() {
  const [statusLed, setStatusLed] = useState('Desconhecido')

  const buscarStatus = async() =>{
    try{
      const resposta = await fetch (`${enderecoServidor}/api/status`)
      const dados = await resposta.json()
      setStatusLed(dados.status)
    }catch(error){
      console.log('Erro ao buscar status', error)
    }
  }

  const enviarComando = async(comando) => {
    try{
      const resposta = await fetch(`${enderecoServidor}/api/comando`,{
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({comando})
      });
      const dados = await resposta.json();
      console.log(dados.message)
    }catch(error){
      console.log('Erro ao enviar comando', error)
    }
  }

  useEffect(() => {
    buscarStatus();
    const intervalo = setInterval(buscarStatus, 5000)
    return () => clearInterval(intervalo)
  })

  return (
    <div className="max-w-sm mx-auto mt-20 p-6 bg-gray-100 rounded-lg shadow-md text-center font-sans">
      <h1 className="text-2xl font-bold mb-4">Controle do LED</h1>
      <p className="mb-6 text-lg">Status Atual: <span className="font-semibold"></span></p>
      <div className="space-x-4">
        <button onClick={() => enviarComando('LIGADO')}
          className="px-6 py-2 bg-green-500 text-white font-bold rounded hover:bg-green-600 transition">Ligar</button>
        <button onClick={() => enviarComando('DESLIGADO')}
          className="px-6 py-2 bg-red-500 text-white font-bold rounded hover:bg-red-600 transition">Desligar</button>
      </div>
    </div>
  )
}
