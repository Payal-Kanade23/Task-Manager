// Register.js
import { useState } from "react";
import API from "./api";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import AuthCard from "./Card";
import FormInput from "./FormInput";

export default function Register() {

  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
 const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);


  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try{
 await API.post("auth/register", form);
    navigate("/login")
    }catch{

    }finally{
      setSubmitting(false);
    }
    
  };

  return (
  <main className="flex min-h-screen items-center  justify-center p-6 bg-black">
    <AuthCard title="Register">
      <form  className="space-y-4" onSubmit={handleSubmit}>
        <FormInput label="name" type="name"
            required
            
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
           />
        <FormInput label="email" type="email"
            required
            autoComplete="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
           />
        <FormInput label="password" type="password"
            required
            autoComplete="current-password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
         />
        {error && <p className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}

        <button type="submit"
            disabled={submitting}
            className="w-full rounded-lg bg-yellow-400 px-4 py-2 font-semibold text-white transition hover:bg-yellow-700 disabled:cursor-not-allowed disabled:bg-blue-300"
           >
                    {submitting ? "Signing Up..." : "Sign Up"}

        </button>
      </form>
       <p className="mt-5 text-sm text-slate-600">
          Already have account?{" "}
          <Link className="font-semibold text-yellow-600 hover:underline" to="/login">
            Login
          </Link>
        </p>

    </AuthCard>
  </main>

    // <form onSubmit={handleSubmit}>
    //   <input placeholder="Name" onChange={e => setData({...data, name: e.target.value})}/>
    //   <input placeholder="Email" onChange={e => setData({...data, email: e.target.value})}/>
    //   <input type="password" placeholder="Password" onChange={e => setData({...data, password: e.target.value})}/>
    //   <button>Register</button>
    // </form>
  );
}