import type { CargoEquipe } from "@/types/database.types";

interface Props {
  cargosPermitidos: readonly CargoEquipe[];
  titulo: string;
  descricao: string;
  textoBotao: string;
}

export function LoginEquipeEscola(_props: Props) {
  return (
    <main>
      <h1>Teste de Isolamento</h1>
      <form>
        <label htmlFor="email">E-mail</label>
        <input id="email" name="email" type="email" />
        <label htmlFor="senha">Senha</label>
        <input id="senha" name="senha" type="password" />
        <button type="submit">Entrar</button>
      </form>
    </main>
  );
}
