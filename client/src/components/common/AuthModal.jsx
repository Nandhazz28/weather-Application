import { useState } from "react";
import Modal from "./Modal.jsx";
import Input from "./Input.jsx";
import Button from "./Button.jsx";
import { useAuth } from "../../hooks/useAuth.js";

const AuthModal = ({ open, onClose, initialMode = "login" }) => {
  const { login, register } = useAuth();
  const [mode, setMode] = useState(initialMode);
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const isLogin = mode === "login";

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      if (isLogin) {
        await login({ email: form.email, password: form.password });
      } else {
        await register(form);
      }
      setForm({ name: "", email: "", password: "" });
      onClose?.();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal open={open} onClose={onClose} title={isLogin ? "Sign in" : "Create an account"}>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4 ">
        {!isLogin && (
          
          <Input id="name" name="name" label="Name" value={form.name} onChange={handleChange} required />
        )}
        <Input
          id="email"
          name="email"
          type="email"
          label="Email"
          value={form.email}
          onChange={handleChange}
          required
        />
        <Input
          id="password"
          name="password"
          type="password"
          label="Password"
          value={form.password}
          onChange={handleChange}
          minLength={6}
          required
        />

        {error && <p className="text-sm text-storm-500">{error}</p>}

        <Button type="submit" loading={loading} className="mt-1 w-full">
          {isLogin ? "Sign in" : "Create account"}
        </Button>

        <button
          type="button"
          onClick={() => setMode(isLogin ? "register" : "login")}
          className="font-mono text-xs text-mist-400 hover:text-brass-500"
        >
          {isLogin ? "Need an account? Sign up" : "Already have an account? Sign in"}
        </button>
      </form>
    </Modal>
  );
};

export default AuthModal;
