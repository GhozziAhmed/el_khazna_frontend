import React, { useState } from "react";
import { TextInput } from "../../../components/TextInput";
import Button from "../../../components/Button";
import { login } from "../../../api/authService";
import { useAuthStore } from "../../../stores/authStore";
import { useNavigate, Link } from "react-router-dom";

const LoginForm: React.FC = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const navigate = useNavigate();
  const { login: authLogin } = useAuthStore();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    try {
      const { token, user } = await login(email, password);
      authLogin(token, user);
      navigate("/dashboard");
    } catch (err) {
      console.log(err);
      setError("Login failed. Please check your credentials.");
    } finally {
      setIsLoading(false);
    }
  };
  return (
    <form onSubmit={handleSubmit} className="bg-white p-5 rounded-xl shadow-lg">
      <h1 className="text-center text-4xl font-bold text-zinc-700 mb-4">
        Log in
      </h1>
      <TextInput
        label="Email"
        id="email"
        error={error}
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <TextInput
        label="Password"
        id="password"
        error={error}
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <div className="mt-8 space-y-2">
        <Button
          variant="primary"
          isLoading={isLoading}
          disabled={isLoading}
          onSubmit={handleSubmit}
          className="w-full"
        >
          Login
        </Button>
        <div className="mt-5">
          <Link to="/forgot-password" className="text-blue-400 block">
            Forgot password ?
          </Link>
          <span>
            Don't have an account?{" "}
            <Link to="/register" className="text-blue-400">
              Sign up
            </Link>
          </span>
        </div>
      </div>
    </form>
  );
};

export default LoginForm;
