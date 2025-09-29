import { useState } from "react";
import { useDispatch } from "react-redux";
import { register } from "../authSlice";
import { Link, useNavigate } from "react-router-dom";

export default function Register() {
  const [form, setForm] = useState({ username: "", password: "" });
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(register(form));
    navigate("/login");
  };

  return (
    <div className="container">
    <form className="py-[10px]" onSubmit={handleSubmit}>
      <h2 className="text-[30px] font-mono">Register</h2>
      <div className="flex items-center mt-[10px] gap-[10px]">
      <div className="flex shadow items-center">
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
      <button className="px-[20px] py-[5px] border-l-1 border-[#bebebe]" type="submit">Register</button>
      </div>
      <Link className="shadow  py-[5px] px-[10px]" to={'/login'}>login</Link>
      </div>
      <p className="mt-[10px] text-[gray] px-[10px]">yangi username va parolni kiriting</p>
    </form>
    </div>
  );
}
