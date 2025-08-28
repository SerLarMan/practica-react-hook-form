import { useForm } from "react-hook-form";
import "./App.css";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i;
const passwordPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^\w\s]).{8,}$/;

function App() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    defaultValues: {
      username: "",
      email: "",
      password: "",
    },
  });

  const onSubmit = (data) => {
    console.log(
      "Registro completado!\n\n" + JSON.stringify({ ...data }, null, 2)
    );
    reset();
  };

  return (
    <div>
      <h2>Formulario de Registro</h2>
      <form noValidate onSubmit={handleSubmit(onSubmit)}>
        {/* Nombre de usuario */}
        <div className="field">
          <label htmlFor="username">Nombre de usuario</label>
          <input
            id="username"
            type="text"
            placeholder="tu nombre"
            aria-invalid={errors.username ? "true" : "false"}
            {...register("username", {
              required: "El nombre de usuario es obligatorio",
              minLength: { value: 3, message: "Mínimo 3 caracteres" },
              maxLength: { value: 30, message: "Máximo 30 caracteres" },
            })}
          />
          {errors.username && (
            <span className="error">{errors.username.message}</span>
          )}
        </div>

        {/* Email */}
        <div className="field">
          <label htmlFor="email">Correo electrónico</label>
          <input
            id="email"
            type="email"
            placeholder="ejemplo@email.com"
            aria-invalid={errors.email ? "true" : "false"}
            {...register("email", {
              required: "El email es obligatorio",
              pattern: {
                value: emailPattern,
                message: "Formato de email inválido",
              },
            })}
          />
          {errors.email && (
            <span className="error">{errors.email.message}</span>
          )}
        </div>

        {/* Contraseña */}
        <div className="field">
          <label htmlFor="password">Contraseña</label>
          <input
            id="password"
            type="password"
            placeholder="••••••••"
            aria-invalid={errors.password ? "true" : "false"}
            {...register("password", {
              required: "La contraseña es obligatoria",
              pattern: {
                value: passwordPattern,
                message:
                  "Mín. 8 caracteres, con mayúscula, minúscula, número y símbolo",
              },
            })}
          />
          {errors.password && (
            <span className="error">{errors.password.message}</span>
          )}
        </div>

        <button className="btn" type="submit">
          Crear cuenta
        </button>
      </form>
    </div>
  );
}

export default App;
