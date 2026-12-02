import { useNavigate } from "react-router-dom";

export function Guilds() {
<<<<<<< HEAD
    return (
        <div className="flex flex-col gap-4 p-5 text-orange-500">
            <h1> Guildas </h1>
            <button onclick={() => navigate('idAqui')}>Editar</button>
        </div>
    );
=======
    const navigate = useNavigate();

    return (
        <div className="flex flex-col gap-4 p-5 text-orange-500">
            <h1>Guildas</h1>
            <button onClick={() => navigate('idAqui')}>Editar</button>
        </div> 
    )
>>>>>>> 8ef7dc06f41096871be65f9485ea24ef40973517
}