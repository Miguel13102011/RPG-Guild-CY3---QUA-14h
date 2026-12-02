import { useParams } from "react-router-dom";

export function GuildForm(props) {
    const { guildId } = useParams();

    return (
<<<<<<< HEAD
        <form className="flex flex-col gap-4 p-5 text-orange-500">
=======
        <form className="flex flex-col gap-4 text-orange-500">
>>>>>>> 8ef7dc06f41096871be65f9485ea24ef40973517
            Guilda {guildId}
        </form>
    );
}