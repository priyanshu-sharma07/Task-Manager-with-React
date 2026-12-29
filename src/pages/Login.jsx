import { Link, useNavigate } from "react-router-dom";
import Button from "../components/ui/Button";
import { useForm } from "react-hook-form";
import { useContext } from "react";
import Input from "../components/ui/Input";
import { AuthContext } from "../context/AuthContext";

function Login() {
  const navigate = useNavigate();
  const { register, handleSubmit } = useForm();
  const { setUser } = useContext(AuthContext);

  function handleData(data) {
    console.log(data);
    setUser(data);
    navigate("/");
  }

  return (
    <div className="mt-20 max-w-lg mx-auto flex flex-col justify-center">
      <h1 className="font-bold text-xl">Login to your account</h1>
      <p className="text-sm">
        Manage your tasks with us.
      </p>
      <form onSubmit={handleSubmit(handleData)}>
        <Input
          register={register}
          label="email"
          type="email"
          placeholder="Enter your email"
        />
        <Input
          register={register}
          label="password"
          type="password"
          placeholder="Enter your "
        />
        <Button type="submit" text="Login" className="bg-green-500"/>
      </form>
      <Link to="/" className="text text-blue-500 my-3">
        Go to Home
      </Link>
    </div>
  );
}

export default Login;
