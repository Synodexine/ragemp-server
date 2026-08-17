import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { type RegisterData, register } from "@/modules/auth/api";
import { RpcResponseTypes } from "@/modules/types";
import { useForm } from "react-hook-form";

type RegisterProps = {
    onSuccess: () => void;
}

export const Register = ({onSuccess}: RegisterProps) => {
    const form = useForm<RegisterData>({
        defaultValues: {
            email: "",
            password: "",
            repeatPassword: "",
        },
    });

    const onSubmit = async (data: RegisterData) => {
        const rpcResponseData = await register(data);
        switch (rpcResponseData.responseType) {
            case RpcResponseTypes.SUCCESS:
                onSuccess();
                break;
            case RpcResponseTypes.DATA_VALIDATION_ERROR: {
                let message: string = rpcResponseData.payload;
                if (rpcResponseData.payload.errors instanceof Array) {
                    message = rpcResponseData.payload.errors.join("\n");
                }
                form.setError("root", {
                    type: "server",
                    message: message,
                });
                return;
            }
            case RpcResponseTypes.BUSINESS_ERROR: {
                form.setError("root", {
                    type: "server",
                    message: rpcResponseData.payload.errorMessage,
                });
            }
        }
    };

    return (
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className={"flex flex-col gap-4"}>
                <h3 className={"pb-4 text-2xl"}>Регистрация</h3>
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

                <FormField
                    control={form.control}
                    name="repeatPassword"
                    rules={{
                        required: "Введите пароль ещё раз",
                        validate: (value) => value === form.getValues("password") || "Пароли должны совпадать",
                    }}
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Подтвердите пароль</FormLabel>
                            <FormControl>
                                <Input type="password" disabled={form.formState.isSubmitting} {...field} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />

                <Button type="submit" disabled={form.formState.isSubmitting}>
                    Зарегистрироваться
                </Button>
                {form.formState.errors.root && <p className="whitespace-pre-line text-sm text-destructive">{form.formState.errors.root.message}</p>}
            </form>
        </Form>
    );
};
