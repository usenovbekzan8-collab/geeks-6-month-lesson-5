import { useSearchParams } from "react-router-dom";
import { LoginForm } from "../components/Login-form";
import { RegisterForm } from "../components/Register-form";

export const Auth = () => {
    const [params, setParams] = useSearchParams();

    const loginPage = params.get("page") === "login";

    return (
        <div>
            <h1>{loginPage ? "Login" : "Register"}</h1>

            {loginPage ? <LoginForm /> : <RegisterForm />}

            <p
                onClick={() =>
                    setParams({ page: loginPage ? "register" : "login" })
                }
            >
                {loginPage ? "нету акк? Зарегаться" : "уже есть акк? Войти"}
            </p>
        </div>
    )
}
