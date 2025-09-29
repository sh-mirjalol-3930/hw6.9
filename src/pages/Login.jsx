import { useState } from "react";
import { useDispatch } from "react-redux";
import { login } from "../authSlice";
import { Link, useNavigate } from "react-router-dom";

export default function Login() {
  const [form, setForm] = useState({ username: "", password: "" });
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(login(form));
    navigate("/dashboard");
  };

  return (
    <div className="container">
    <form className="py-[10px]" onSubmit={handleSubmit}>
      <h2 className="text-[30px] font-mono">Login</h2>
      <div className="flex mt-[10px] gap-[10px] items-center">
      <div className="flex shadow items-center justify-between">
      <input className="px-[10px] py-[5px]"
        placeholder="Username"
        value={form.username}
        onChange={(e) => setForm({ ...form, username: e.target.value })}
      />
      <input className="px-[10px] py-[5px]"
        type="password"
        placeholder="Password"
        value={form.password}
        onChange={(e) => setForm({ ...form, password: e.target.value })}
      />
      <button className="px-[20px] py-[5px] border-l-1 border-[#bebebe]" type="submit">Login</button>
      </div>
      <Link className="shadow  py-[5px] px-[10px]" to={'/register'}>register</Link>
      </div>
      <p className="mt-[10px] text-[gray] px-[10px]">username va parolni kiriting</p>

    </form>
    </div>
  );
}
