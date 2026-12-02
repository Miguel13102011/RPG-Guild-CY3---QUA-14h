import { Link } from "react-router-dom";

export function Navbar() {
    return (
        <nav className="flex w-full gap-5 h-[65px] items-center bg-[#E9E0D5] P-5">
            <h1 className="text-lg lg:text-xl text-orange-500"> RPG Guild </h1>
            <li className="text-sm lg:text-md"> 
                <Link to="/"> Home </Link>
            </li>
            <li className="text-sm lg:text-md"> 
                <Link to="/members"> Membros </Link>
            </li>
            <li className="text-sm lg:text-md"> 
                <Link to="/guilds"> Guildas </Link>
            </li>
            <li className="text-sm lg:text-md">
                <Link to="/members">Membros</Link>
            </li>
        </nav> 
    );
}

