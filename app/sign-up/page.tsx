"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import  Link  from "next/link"
import { useState } from "react"
import { signUp } from "@/lib/auth/auth-client"
import { useRouter } from "next/navigation"


export default function SignUp() {
    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("");

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    async function handleSubmit(e: React.SubmitEvent) {
        e.preventDefault();
        setError("");
        setLoading(true);
        
        try{
           const result = await signUp.email({
                email,
                password,
                name,
            });
            if(result.error) {
                console.log("dentro do if")
                setError(result.error.message ?? "Falha ao criar conta. Tente novamente.");
            }else{
                console.log("dentro do else")
                router.push("/dashboard");
            }
            console.log("Sign up result:", result);
        } catch (err) {
            setError("Falha ao criar conta. Tente novamente.");
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="flex min-h-[calc(100vh-4rem)] flex-col bg-white items-center justify-center p-4">
            <Card className="w-full max-w-md border-gray-200 shadow-lg">
               <CardHeader className="space-y-1">
                <CardTitle className="text-2xl font-bold text-black align-center mx-auto">Sign Up</CardTitle>
                <CardDescription className="text-gray-600 mx-auto">Preencha os campos para criar sua conta</CardDescription>

                </CardHeader>
                <form className="space-y-4" onSubmit={handleSubmit}>
                    <CardContent className="space-y-4">
                       {error && (<div className= "rounded-md bg-destructive/15 p-3 text-sm text-destructive">{error}</div>)} 
                        <div className="space-y-2">
                            <Label htmlFor="name">Nome: </Label>
                            <Input id="name" type="text" placeholder="Nome" required value={name} onChange={(e) => setName(e.target.value)} autoComplete="name"
                            className="border-gray-300 focus:border-primary focus:ring-primary"/>
                        </div>
                        <div  className="space-y-2">
                            <Label htmlFor="email">Email: </Label>
                            <Input id="email" type="email" placeholder="Email" required value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email"
                            className="border-gray-300 focus:border-primary focus:ring-primary"/>
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="password">Senha: </Label>
                            <Input id="password" type="password" placeholder="Senha"  value={password} onChange={(e) => setPassword(e.target.value)}
              required minLength={8} autoComplete="new-password" className="border-gray-300 focus:border-primary focus:ring-primary"/>
                        </div>
                    </CardContent>
                    <CardFooter className="flex flex-col space-y-4"> 
                        <Button type="submit" disabled={loading}>{loading ? "Criando conta..." : "Sign Up"}</Button>
                        <p className="text-center text-sm text-gray-600">
                            Já tem uma conta? {" "}
                            <Link href="/sign-in"  className="font-medium text-primary hover:underline" > Login </Link>
                        </p>

                    </CardFooter>               
                     </form>
            </Card>
        </div>

    )
}