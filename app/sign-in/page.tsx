"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { signIn, signUp } from "@/lib/auth/auth-client";
import  Link  from "next/link"
import { useRouter } from "next/navigation"
import { useState } from "react"


export default function SignIn() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const router = useRouter();

  async function handleSubmit(e: React.SubmitEvent) {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      const result = await signIn.email({
        email,
        password,
      });

      if (result.error) {
        setError(result.error.message ?? "Erro ao logar. Tente novamente.");
      } else {
        router.push("/dashboard");
      }
    } catch (err) {
      setError("Um erro ocorreu ao tentar logar. Tente novamente.");
    } finally {
      setLoading(false);
    }
  }

    return (
        <div className="flex min-h-[calc(100vh-4rem)] flex-col bg-white items-center justify-center p-4">
            <Card className="w-full max-w-md border-gray-200 shadow-lg">
               <CardHeader className="space-y-1">
                <CardTitle className="text-2xl font-bold text-black mx-auto">Entrar</CardTitle>
                <CardDescription className="text-gray-600 mx-auto">Preencha os campos para entrar na sua conta</CardDescription>

                </CardHeader>
                <form className="space-y-4" onSubmit={handleSubmit}>
                    <CardContent className="space-y-4">
                        {
                            error && (<div className= "rounded-md bg-destructive/15 p-3 text-sm text-destructive">{error}</div>)
                        }                        
                        <div  className="space-y-2">
                            <Label htmlFor="email">Email: </Label>
                            <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" required  className="border-gray-300 focus:border-primary focus:ring-primary"/>
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="password">Senha: </Label>
                            <Input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Senha" required  minLength={8}
                className="border-gray-300 focus:border-primary focus:ring-primary"/>
                        </div>
                    </CardContent>
                    <CardFooter className="flex flex-col space-y-4"> 
                        <Button type="submit">Entrar</Button>
                        <p className="text-center text-sm text-gray-600">
                            Não tem uma conta? {" "}
                            <Link href="/sign-up"  className="font-medium text-primary hover:underline" > Criar Conta </Link>
                        </p>

                    </CardFooter>               
                     </form>
            </Card>
        </div>

    )
}