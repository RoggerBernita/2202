'use client'

import { useState } from 'react'
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

export default function SignUpForm() {
  const [userType, setUserType] = useState('normal')

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    // Aquí iría la lógica para enviar los datos al servidor
    console.log('Formulario enviado')
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <Label htmlFor="username">Nombre de usuario</Label>
        <Input id="username" required />
      </div>
      <div>
        <Label htmlFor="email">Correo electrónico</Label>
        <Input id="email" type="email" required />
      </div>
      <div>
        <Label htmlFor="password">Contraseña</Label>
        <Input id="password" type="password" required />
      </div>
      <RadioGroup value={userType} onValueChange={setUserType}>
        <div className="flex items-center space-x-2">
          <RadioGroupItem value="normal" id="normal" />
          <Label htmlFor="normal">Usuario Normal</Label>
        </div>
        <div className="flex items-center space-x-2">
          <RadioGroupItem value="provider" id="provider" />
          <Label htmlFor="provider">Proveedor de Empresas</Label>
        </div>
      </RadioGroup>
      <Button type="submit">Registrarse</Button>
    </form>
  )
}