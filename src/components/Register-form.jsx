import { Alert, Button, Form, Input } from "antd";
import { useRegisterMutation } from "../store/auth-store";

export const RegisterForm = () => {
    const { mutate, isPending, error } = useRegisterMutation();

    const register = (values) => {
        mutate(values);
    }

    return (
        <Form layout="vertical" onFinish={register}>
            {error && (
                <Alert
                    showIcon
                    type="error"
                    message="Не удалось зарегистрироваться"
                    className="auth-alert"
                />
            )}

            <Form.Item
                label="Логин"
                name="login"
                rules={[{ required: true, message: "Введите логин" }]}
            >
                <Input placeholder="Login" />
            </Form.Item>

            <Form.Item
                label="Email"
                name="email"
                rules={[
                    { required: true, message: "Введите email" },
                    { type: "email", message: "Введите корректный email" },
                ]}
            >
                <Input placeholder="email@example.com" />
            </Form.Item>

            <Form.Item
                label="Пароль"
                name="password"
                rules={[{ required: true, message: "Введите пароль" }]}
            >
                <Input.Password placeholder="******" />
            </Form.Item>

            <Button block type="primary" htmlType="submit" loading={isPending}>
                Зарегистрироваться
            </Button>
        </Form>
    )
}
