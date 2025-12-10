import React, { useState } from "react";
import { resetPassword } from "../../../api/authService";
import { Slide, toast } from "react-toastify";
import { TextInput } from "../../../components/TextInput";
import Button from "../../../components/Button";
import { useNavigate, useSearchParams } from "react-router-dom";

const ResetPasswordForm = () => {
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const token = searchParams.get("token") || "";
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }
    setIsLoading(true);
    setError(null);
    try {
      const response = await resetPassword(token, newPassword);
      toast.success(
        response.message || "Password has been reset successfully.",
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
      navigate("/login");
    } catch (error) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const apiError = error as any;
      console.error(apiError);
      setError(
        apiError.response?.data?.message ||
          "Failed to reset password. Please try again."
      );
    } finally {
      setIsLoading(false);
    }
  };
  return (
    <form onSubmit={handleSubmit} className="bg-white p-5 rounded-xl shadow-lg">
      <h1 className="text-center text-2xl font-bold text-zinc-700 mb-4">
        Recovery Email
      </h1>
      <TextInput
        label="Password"
        id="password"
        error={error}
        type="password"
        value={newPassword}
        onChange={(e) => setNewPassword(e.target.value)}
      />
      <TextInput
        label="Confirm Password"
        id="confirm_password"
        error={error}
        type="password"
        value={confirmPassword}
        onChange={(e) => setConfirmPassword(e.target.value)}
      />

      <div className="mt-8 space-y-2">
        <Button
          variant="primary"
          isLoading={isLoading}
          disabled={isLoading}
          onSubmit={handleSubmit}
          className="w-full"
        >
          Reset
        </Button>
      </div>
    </form>
  );
};

export default ResetPasswordForm;
