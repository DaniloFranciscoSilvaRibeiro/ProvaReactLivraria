import logoDark from "./logo-dark.svg";
import logoLight from "./logo-light.svg";

export function Welcome() {
  return (
    <main className="">
      <div className="bg-blue-800 text-white p-30 absolute inset-y-0  ">
        <h1 className="absolute top-3 left-5 size-16 font-bold text-2xl">StudyHub</h1>
        <h1 className="absolute bottom-0 left-2 size-16 text-xs flex items-end py-2 ">React+Tailwind </h1>
        <button className="absolute bottom-160 left-7 size-20 inset-14 cursor-pointer text-xl transition delay-300 duration-300 ease-in-out ">Painel Matérias Tarefas Desempenho</button>
      </div>
      <div className="bg-blue-300 m-20 p-5 px-8 absolute inset-x-60 bottom-180 h-16 ">
        <h1>Painel do Aluno</h1>
      </div>
      <div className=" bg-blue-300 m-20 p-5 px-8 absolute inset-x-60 bottom-90 h-56 ">
        <h1>Atividades Recentes</h1>
      </div>
      <div className="bg-blue-300 m-20 p-5 px-8 absolute inset-x-60 bottom-150 h-25  ">
        <h1>Tarefas</h1>
      </div>
      <div className="absolute right-10 bottom-110 size-56 bg-blue-900 text-white">
        <h1>Progresso Semanal</h1>
      </div>
    </main>
  )
}

