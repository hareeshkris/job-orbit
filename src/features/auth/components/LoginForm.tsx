import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  loginSchema,
  type LoginFormTypes,
} from "../../../schemas/auth.schemas";
import { signIn } from "../api/authApi";
import { useLocation, useNavigate } from "react-router-dom";

const LoginForm = () => {
  const [errorMessage, setErrorMessage] = useState<string>("");
  const location = useLocation();
  const navigate = useNavigate();
  const redirectTo = location.state?.from?.pathname || '/';
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormTypes>({ resolver: zodResolver(loginSchema) });

  const onSubmit = async (data: LoginFormTypes) => {
    setErrorMessage("");
    try {
      await signIn({ email: data.email, password: data.password });
      navigate(redirectTo, { replace: true });
    } catch (error) {
      if (error instanceof Error) {
        setErrorMessage(error.message);
      } else {
        setErrorMessage("Something went wrong");
      }
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="login-form">
      <label className="login-field">
        <span>Email address</span>
        <input
          type="email"
          placeholder="you@example.com"
          autoComplete="email"
          {...register("email")}
        />
        {errors.email && <small>{errors.email.message}</small>}
      </label>

      <label className="login-field">
        <span>Password</span>
        <input
          type="password"
          placeholder="Enter your password"
          autoComplete="current-password"
          {...register("password")}
        />
        {errors.password && <small>{errors.password.message}</small>}
      </label>

      <button className="login-submit-btn" type="submit">
        Log In
      </button>
      {errorMessage && <p className="error-message">{errorMessage}</p>}
    </form>
  );
};

export default LoginForm;
