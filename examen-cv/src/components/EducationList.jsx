import { studies } from "../data.js";

export default function Estudios({ hidden, setHidden }){

    return(
        <div className="p-8 max-w-xl mx-auto bg-white rounded-2xl shadow-lg">
            <div className="mb-6">
                <h2 className="bg-purple-800 text-white p-3 rounded-xl text-center text-2xl font-bold shadow">
                    Educación
                </h2>
            </div>
            <section>
                <div className="flex justify-between items-center mb-4">
                    <span className="text-green-800 font-semibold">Total: {studies.length}</span>
                    <button
                        className="bg-green-200 text-green-900 px-4 py-2 rounded-xl font-semibold shadow hover:bg-green-300 transition-colors"
                        onClick={() => setHidden(!hidden)}
                    >
                        {hidden ? "Mostrar" : "Ocultar"}
                    </button>
                </div>
                {hidden ? (
                    <div className="mt-6 bg-yellow-100 text-yellow-900 px-6 py-4 rounded-xl text-center shadow">
                        Estudios ocultos
                    </div>
                ) : (
                    <ul>
                        {studies.map((s) => (
                            <li
                                key={s.id}
                                className="mb-4 rounded-xl bg-gradient-to-r from-green-100 to-green-50 p-4 shadow flex flex-col"
                            >
                                <h3 className="text-lg font-semibold text-green-900">{s.name}</h3>
                                <p className="text-sm text-gray-700">{s.tiempo}</p>
                                <span className="mt-2 bg-green-200 text-green-900 px-2 py-1 rounded-xl text-xs font-medium w-fit">Formación</span>
                            </li>
                        ))}
                    </ul>
                )}
            </section>
        </div>
    )
}