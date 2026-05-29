import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    mobile: "",
  });

  const [errors, setErrors] = useState({});

  const timestamp = new Date().toLocaleString();

  const validate = () => {
    const err = {};

    if (!form.name.trim()) {
      err.name = "Name required";
    } else if (!/^[A-Za-z ]+$/.test(form.name)) {
      err.name = "Only alphabets allowed";
    } else if (form.name.length < 3) {
      err.name = "Minimum 3 characters";
    }

    if (!/^\d{10}$/.test(form.mobile)) {
      err.mobile = "Enter valid 10 digit number";
    }

    setErrors(err);

    return Object.keys(err).length === 0;
  };

  const handleSubmit = e => {
    e.preventDefault();

    if (!validate()) return;

    localStorage.setItem("username", form.name);

    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-lg p-8 rounded-lg w-96"
      >
        <h1 className="text-2xl font-bold text-center mb-5">
          Login
        </h1>

        <input
          type="text"
          placeholder="Name"
          className="border w-full p-2 rounded"
          value={form.name}
          onChange={e =>
            setForm({
              ...form,
              name: e.target.value,
            })
          }
        />

        <p className="text-red-500 text-sm">
          {errors.name}
        </p>

        <input
          type="text"
          placeholder="Mobile"
          className="border w-full p-2 rounded mt-4"
          value={form.mobile}
          onChange={e =>
            setForm({
              ...form,
              mobile: e.target.value,
            })
          }
        />

        <p className="text-red-500 text-sm">
          {errors.mobile}
        </p>

        <input
          value={timestamp}
          readOnly
          className="border w-full p-2 rounded mt-4 bg-gray-100"
        />

        <button className="bg-blue-600 text-white w-full mt-5 p-2 rounded">
          Login
        </button>
      </form>
    </div>
  );
}

export default Login;