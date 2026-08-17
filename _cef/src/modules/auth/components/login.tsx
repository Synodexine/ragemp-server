import { Button } from "@/components/ui/button.tsx";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input.tsx";
import { useForm } from "react-hook-form";
import { type LoginData, login } from "@/modules/auth/api"
import { RpcResponseTypes } from "@/modules/types"

export const Login = () => {
    const form = useForm<LoginData>({
        defaultValues: {
            email: "",
            password: "",
        }
    });

    const onSubmit = async (data: LoginData) => {
        const rpcResponseData = await login(data);
        if (rpcResponseData.responseType !== RpcResponseTypes.SUCCESS) {
            form.setError("root", {
                type: "server",
                message: "Неверный логин или пароль",
            });
        }
    }

    return (
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className={"flex flex-col gap-4"}>
                <h3 className={"pb-4 text-2xl"}>Авторизация</h3>
                <FormField
                    control={form.control}
                    name="email"
                    rules={{ required: "Введите email" }}
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Email</FormLabel>
                            <FormControl>
                                <Input type="email" disabled={form.formState.isSubmitting} {...field} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />

                <FormField
                    control={form.control}
                    name="password"
                    rules={{ required: "Введите пароль" }}
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Пароль</FormLabel>
                            <FormControl>
                                <Input type="password" disabled={form.formState.isSubmitting} {...field} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />

                <Button type="submit" disabled={form.formState.isSubmitting}>
                    Войти
                </Button>
                {form.formState.errors.root && <p>{form.formState.errors.root.message}</p>}
            </form>
        </Form>
    );
}