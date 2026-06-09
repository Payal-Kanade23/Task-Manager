// Login.js
import { useState } from "react";
import { Link , useNavigate } from "react-router-dom";
import API from "./api";
import Card from "./Card.jsx";
import FormInput from "./FormInput.jsx";

export default function Login() {



const navigate = useNavigate();

  const [form, setForm] = useState({ email: "", password: "" });
  const [error , setError] =useState("");
  const [submitting , setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try{

      const res = await API.post("auth/login", form);

    localStorage.setItem("token", res.data.accessToken);
    navigate("/dashboard")
    }catch(err){
      setError(err.response?.data?.message || "Unable to Login")

    }finally{
      setSubmitting(false);
    }

    
  };

  return (
   <main className="flex min-h-screen items-center bg-black justify-center p-6">
  <Card title="Login" subtitile="Access dashboard securly">
    <form className="space-y-4"  onSubmit={handleSubmit}>
      <FormInput 
       label="Email"
            type="email"
            required
            autoComplete="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
      <FormInput 
           label="Password"
            type="password"
            required
            autoComplete="current-password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
          />

      {error && <p className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}

       <button type="submit" disabled={submitting} className="w-full rounded-lg bg-yellow-400 px-4 py-2 font-semibold text-white transition hover:bg-yellow-700 disabled:cursor-not-allowed disabled:bg-blue-300">{submitting ? "Signing in ..." :"Sign in"}</button>
       <p className="mt-5 text-sm text-slate-600">
        New User? {" "}
        <Link className="font-semibold text-yellow-600 hover:underline" to="/register">
        Create Account
        </Link>
       </p>
    </form>
    
    </Card>
   </main>



  );
}