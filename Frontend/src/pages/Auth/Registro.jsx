import { useState } from "react";
import AuthLayout from "../../layouts/AuthLayout";
import Input from "../../components/Input";
import Button from "../../components/Button";
import { useNavigate } from "react-router-dom";
import * as AuthService from "../../services/auth.service";
function Registro() {
  const navigate = useNavigate();
  const [formulario, setFormulario] = useState({
    correo: "",
    password: "",
    confirmarPassword: "",
    nombres: "",
    apellidos: "",
    telefono: "",
  });

  const handleChange = (e) => {
    setFormulario({
      ...formulario,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formulario.password !== formulario.confirmarPassword) {
      alert("Las contraseñas no coinciden");
      return;
    }

    const errorPassword = validarPassword(formulario.password);

    if (errorPassword) {
      alert(errorPassword);
      return;
    }

    try {
      const { confirmarPassword, ...datosRegistro } = formulario;

      const respuesta = await AuthService.registrar(datosRegistro);

      console.log(respuesta);

      alert("Usuario registrado correctamente");
    } catch (error) {
      console.error(error);

      alert(
        error.response?.data?.mensaje ||
          error.message ||
          "Error al registrar usuario",
      );
    }
  };
  const validarPassword = (password) => {
    if (password.length < 8) {
      return "La contraseña debe tener al menos 8 caracteres";
    }

    if (!/[A-Z]/.test(password)) {
      return "La contraseña debe contener una mayúscula";
    }

    if (!/[a-z]/.test(password)) {
      return "La contraseña debe contener una minúscula";
    }

    if (!/\d/.test(password)) {
      return "La contraseña debe contener un número";
    }

    return null;
  };
  return (
    <AuthLayout>
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-blue-400">Tapetes Store</h1>

        <p className="text-slate-400 mt-2">Crea una cuenta nueva</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Nombres"
          name="nombres"
          value={formulario.nombres}
          onChange={handleChange}
          placeholder="Juan"
        />

        <Input
          label="Apellidos"
          name="apellidos"
          value={formulario.apellidos}
          onChange={handleChange}
          placeholder="Pérez"
        />

        <Input
          label="Correo"
          type="email"
          name="correo"
          value={formulario.correo}
          onChange={handleChange}
          placeholder="correo@gmail.com"
        />

        <Input
          label="Teléfono"
          name="telefono"
          value={formulario.telefono}
          onChange={handleChange}
          placeholder="76543210"
        />

        <Input
          label="Contraseña"
          type="password"
          name="password"
          value={formulario.password}
          onChange={handleChange}
          placeholder="********"
        />

        <Input
          label="Confirmar contraseña"
          type="password"
          name="confirmarPassword"
          value={formulario.confirmarPassword}
          onChange={handleChange}
          placeholder="********"
        />

        <Button type="submit" className="w-full">
          Registrarse
        </Button>
      </form>

      <div className="text-center mt-6">
        <p className="text-slate-400">¿Ya tienes cuenta?</p>

        <button
          type="button"
          onClick={() => navigate("/login")}
          className="text-blue-400 hover:underline mt-1"
        >
          Iniciar sesión
        </button>
      </div>
    </AuthLayout>
  );
}

export default Registro;
