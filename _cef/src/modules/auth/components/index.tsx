import { Card, CardContent, CardFooter } from "@/components/ui/card.tsx";
import { useState } from "react";
import { Button } from "@/components/ui/button.tsx";
import { Login } from "@/modules/auth/components/login.tsx";
import { Register } from "@/modules/auth/components/register.tsx";

export const Auth = () => {
    const [flow, setFlow] = useState<'login' | 'register'>("login")

    const isLogin = flow === 'login';

    return (
       <div className="h-screen w-full flex items-center justify-center bg-[url('assets/img/auth-bg.jpg')] bg-no-repeat bg-cover">
           <div className="absolute inset-0 bg-black/50"/>
           <Card className="w-[400px] z-10">
               <CardContent>
                   {isLogin ? <Login/> : <Register onSuccess={() => setFlow("login")}/>}
               </CardContent>
               <CardFooter>
                   <div>{isLogin ? "Нет аккаунта?" : "Уже есть аккаунт?"}</div>
                   <Button variant="link" onClick={() => setFlow(isLogin ? 'register' : "login")}>
                       {isLogin ? "Зарегистрироваться" : "Войти"}
                   </Button>
               </CardFooter>
           </Card>
       </div>
    )
}