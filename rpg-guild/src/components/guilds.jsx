import { useNavigate } from "react-router-dom";

export function Guilds() {
    return (
        <div className="flex flex-col gap-4 p-5 text-orange-500">
            <h1> Guildas </h1>
            <button onclick={() => navigate('idAqui')}>Editar</button>
        </div>
    );
}