import { profile } from "../data.js"

export default function ProfileJose() {
    return (
        <div className="p-8 max-w-xl mx-auto bg-white rounded-2xl shadow-lg">
            <div className="mb-6">
                <h2 className="bg-purple-800 text-white p-3 rounded-xl text-center text-2xl font-bold shadow">
                    Perfil
                </h2>
            </div>
            <main>
                <div className="flex flex-col items-center gap-4 bg-gradient-to-r from-gray-200 to-gray-100 p-6 rounded-xl shadow">
                    <img
                        className="h-32 w-32 object-cover rounded-full border-4 border-purple-300 shadow"
                        src={profile.image}
                        alt="Imagen de un ingeniero"
                    />
                    <h3 className="text-xl font-semibold text-purple-900">Nombre: <span className="font-normal text-black">{profile.nombre}</span></h3>
                    <h3 className="text-lg font-medium text-green-700">
                        Profesión: <span className="bg-green-100 rounded-2xl px-2 py-1">
                            {profile.profesion ? profile.profesion : "Sin profesión registrada"}
                        </span>
                    </h3>
                    <p className="text-base text-gray-700 text-center">{profile.descripcion}</p>
                </div>
            </main>
        </div>
    )
}