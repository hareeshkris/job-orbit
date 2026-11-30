import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  signupSchema,
  type SignupFormTypes,
} from "../../../schemas/auth.schemas";
import { signUp } from "../api/authApi";
import { useState } from "react";
const SignupForm = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignupFormTypes>({ resolver: zodResolver(signupSchema) });
  const [successMessage, setSuccessMessage] = useState<string>("");
  const [errorMessage, setErrorMessage] = useState<string>("");

  const onSubmit = async (data: SignupFormTypes) => {
    setSuccessMessage("");
    setErrorMessage("");
    try {
      await signUp({
        name: data.name,
        email: data.email,
        password: data.password,
      });
     setSuccessMessage("Signup successful");
    } catch (error) {
      if (error instanceof Error) {
        setErrorMessage(error.message);
      } else {
        setErrorMessage("Something went wrong");
      }
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="signup-form">
      <label className="signup-field">
        <span>Full name</span>
        <input
          type="text"
          placeholder="Enter your full name"
          autoComplete="name"
          {...register("name")}
        />
        {errors.name && <small>{errors.name.message}</small>}
      </label>

      <label className="signup-field">
        <span>Email address</span>
        <input
          type="email"
          placeholder="you@example.com"
          autoComplete="email"
          {...register("email")}
        />
        {errors.email && <small>{errors.email.message}</small>}
      </label>

      <label className="signup-field">
        <span>Password</span>
        <input
          type="password"
          placeholder="Create a password"
          autoComplete="new-password"
          {...register("password")}
        />
        {errors.password && <small>{errors.password.message}</small>}
      </label>

      <button className="signup-submit-btn" type="submit">
        Create Account
      </button>
      {successMessage && <p className="success-message">{successMessage}</p>}
      {errorMessage && <p className="error-message">{errorMessage}</p>}
    </form>
  );
};

export default SignupForm;
