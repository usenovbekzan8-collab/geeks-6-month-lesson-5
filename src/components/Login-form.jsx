import { Alert, Button, Form, Input } from "antd";
import { useLoginMutation } from "../store/auth-store";

export const LoginForm = () => {
    const { mutate, isPending, error } = useLoginMutation();

    const login = (values) => {
        mutate(values);
    }

    return (
        <Form layout="vertical" onFinish={login}>
            {error && (
                <Alert
                    showIcon
                    type="error"
                    message="Не удалось войти"
                    className="auth-alert"
                />
            )}

            <Form.Item
                label="Логин или email"
                name="loginOrEmail"
                rules={[{ required: true, message: "Введите логин или email" }]}
            >
                <Input placeholder="Login or email" />
            </Form.Item>

            <Form.Item
                label="Пароль"
                name="password"
                rules={[{ required: true, message: "Введите пароль" }]}
            >
                <Input.Password placeholder="******" />
            </Form.Item>

            <Button block type="primary" htmlType="submit" loading={isPending}>
                Войти
            </Button>
        </Form>
    )
}
