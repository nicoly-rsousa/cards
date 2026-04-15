import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

const schema = z.object({
  email: z.string().min(1, "Email obrigatório").email("Email inválido"),
  senha: z.string().min(6, "Mínimo 6 caracteres"),
});

type FormData = z.infer<typeof schema>;

export default function Login() {
  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  function onSubmit(data: FormData) {
    alert(`Login feito! Email: ${data.email}`);
  }

  return (
    <div className="min-h-screen bg-zinc-950 flex items-center justify-center p-4">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-zinc-900 border border-zinc-800 rounded-lg p-8 w-full max-w-sm"
      >
        <h1 className="text-white text-2xl font-bold mb-6">Login</h1>

        <div className="mb-4">
          <label className="text-zinc-400 text-sm">Email</label>
          <input {...register("email")} placeholder="seu@email.com"
            className="w-full mt-1 p-2 rounded bg-zinc-950 border border-zinc-800 text-white outline-none"
          />
          {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email.message}</p>}
        </div>

        <div className="mb-6">
          <label className="text-zinc-400 text-sm">Senha</label>
          <input {...register("senha")} type="password" placeholder="••••••"
            className="w-full mt-1 p-2 rounded bg-zinc-950 border border-zinc-800 text-white outline-none"
          />
          {errors.senha && <p className="text-red-400 text-xs mt-1">{errors.senha.message}</p>}
        </div>

        <button type="submit" className="w-full p-2 bg-white text-zinc-950 font-bold rounded cursor-pointer">
          Entrar
        </button>

      </form>
    </div>
  );
}