import { useState } from "react";
import { useNavigate } from "react-router-dom";
import AuthLayout from "../../layouts/AuthLayout";
import Input from "../../components/Input";
import Button from "../../components/Button";
import { useAuth } from "../../context/AuthContext";
import { Link } from "react-router-dom";
function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [formulario, setFormulario] = useState({
    correo: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormulario({
      ...formulario,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const usuario = await login(formulario);

      if (usuario.rol === "Administrador") {
        navigate("/admin");
      } else {
        navigate("/");
      }
    } catch (error) {
      console.error(error);
      alert("Error al iniciar sesión");
    }
  };

  return (
    <AuthLayout>
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-blue-400">Tapetes Store</h1>
        <p className="text-slate-400 mt-2">Inicia sesión en tu cuenta</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Correo"
          type="email"
          name="correo"
          value={formulario.correo}
          onChange={handleChange}
        />

        <Input
          label="Contraseña"
          type="password"
          name="password"
          value={formulario.password}
          onChange={handleChange}
        />

        <div className="flex gap-3">
          <Button type="submit" className="flex-1">
            Ingresar
          </Button>

          <Link
            to="/registro"
            className="flex-1 flex items-center justify-center border border-blue-500 text-blue-400 rounded-lg hover:bg-blue-500 hover:text-white transition"
          >
            Registrarse
          </Link>
        </div>
      </form>
    </AuthLayout>
  );
}

export default Login;
