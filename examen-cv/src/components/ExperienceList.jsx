import { experiencies } from "../data.js";

export default function ExperienciesListas ({selected, setSelected}){

    return (
        <div className="p-8 max-w-xl mx-auto bg-white rounded-2xl shadow-lg">
            <div className="mb-6">
                <h2 className="bg-purple-800 text-white p-3 rounded-xl text-center text-2xl font-bold shadow">
                    Experiencias
                </h2>
            </div>
            <section>
                <ul>
                    {experiencies.map((e) => (
                        <li
                            className="flex flex-row justify-between items-center mb-4 rounded-xl bg-gradient-to-r from-red-100 to-red-80 p-4 shadow transition-transform hover:scale-105"
                            key={e.id}
                        >
                            <div>
                                <h3 className="text-lg font-semibold text-purple-900">{e.name}</h3>
                                <p className="text-sm text-gray-700">{e.tiempo}</p>
                            </div>
                            <button
                                className={`ml-4 px-4 py-2 rounded-xl font-semibold transition-colors duration-200 shadow ${
                                    selected && selected.id === e.id
                                        ? "bg-yellow-300 text-black border-2 border-yellow-400"
                                        : "bg-gray-100 text-purple-900 hover:bg-yellow-200 hover:text-black"
                                }`}
                                onClick={() => setSelected(selected && selected.id === e.id ? null : e)}
                            >
                                Seleccionar
                            </button>
                        </li>
                    ))}
                </ul>
                {selected ? (
                    <div className="bg-yellow-300 text-black px-6 py-4 rounded-xl mt-6 flex flex-col items-start shadow border border-yellow-400">
                        <span className="text-lg font-bold">{selected.name}</span>
                        <span className="text-sm text-gray-800">{selected.tiempo}</span>
                    </div>
                ) : (
                    <span className="block mt-6 bg-yellow-200 text-black px-6 py-4 rounded-xl text-center shadow">
                        No hay experiencias seleccionadas
                    </span>
                )}
            </section>
        </div>
    )
}