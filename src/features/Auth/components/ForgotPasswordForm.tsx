import React, { useState } from "react";
import { forgotPassword } from "../../../api/authService";
import { TextInput } from "../../../components/TextInput";
import Button from "../../../components/Button";
import { Slide, toast, ToastContainer } from "react-toastify";

const ForgotPasswordForm: React.FC = () => {
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const response = await forgotPassword(email);
      setEmail("");
      toast.success(
        response.message || "Password reset link sent to your email.",
        {
          position: "top-center",
          autoClose: 3000,
          hideProgressBar: true,
          closeOnClick: true,
          pauseOnHover: false,
          draggable: true,
          progress: undefined,
          theme: "light",
          closeButton: false,
          transition: Slide,
        }
      );
    } catch (error) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const apiError = error as any;
      console.error(apiError);
      setError(
        apiError.response?.data?.message ||
          "Failed to send reset link. Please try again."
      );
    } finally {
      setIsLoading(false);
    }
  };
  return (
    <>
      <form
        onSubmit={handleSubmit}
        className="bg-white p-5 rounded-xl shadow-lg"
      >
        <h1 className="text-center text-2xl font-bold text-zinc-700 mb-4">
          Recovery Email
        </h1>
        <TextInput
          label="Email"
          id="email"
          error={error}
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <div className="mt-8 space-y-2">
          <Button
            variant="primary"
            isLoading={isLoading}
            disabled={isLoading}
            onSubmit={handleSubmit}
            className="w-full"
          >
            Send
          </Button>
        </div>
      </form>
      <ToastContainer />
    </>
  );
};

export default ForgotPasswordForm;
