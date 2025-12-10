import React, { useState } from "react";
import { TextInput } from "../../../components/TextInput";
import Button from "../../../components/Button";
import { register } from "../../../api/authService";
import { useAuthStore } from "../../../stores/authStore";
import { useNavigate, Link } from "react-router-dom";

const RegisterForm: React.FC = () => {
  const [username, setUsername] = useState("");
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
      const { token, user } = await register(username, email, password);
      authLogin(token, user);
      navigate("/dashboard");
    } catch (err) {
      console.log(err);
      setError("Registration failed. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };
  return (
    <form onSubmit={handleSubmit} className="bg-white p-5 rounded-xl shadow-lg">
      <h1 className="text-center text-4xl font-bold text-zinc-700 mb-4">
        Sign Up
      </h1>
      <TextInput
        label="Username"
        id="username"
        error={error}
        type="text"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />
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
        <div className="flex items-center mt-4 space-x-1">
          <input type="checkbox" name="" id="tc" required />
          <label className="text-zinc-600" htmlFor="tc">
            Agree to{" "}
            <a href="" className="text-blue-400">
              terms and policy
            </a>
          </label>
        </div>
        <Button
          variant="primary"
          isLoading={isLoading}
          disabled={isLoading}
          onSubmit={handleSubmit}
          className="w-full"
        >
          Sign up
        </Button>
        <div className="mt-5">
          <span>
            Already have an account?{" "}
            <Link to="/login" className="text-blue-400">
              Log in
            </Link>
          </span>
        </div>
      </div>
    </form>
  );
};

export default RegisterForm;
