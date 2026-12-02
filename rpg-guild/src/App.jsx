<<<<<<< HEAD
import { Route, bowserRouter as Router, Route, Routes } from 'react-router-dom';

import './App.css'
import { Navbar } from './components/navbar';
import { Home } from './components/home';
import { Members } from './components/members';
import { Guilds } from './components/guilds';
import { GuildForm } from './components/guildForm';
import { MemberForm } from './components/memberForm';
const App = () => (
  <Router>
    <div className="bg-[#ECEAE0] w-screen h-screen">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/members" element={<Members />} />
        <Route path="/guilds" element={<Guilds />} />
         <Route path="/guilds/:guildId" element=
         {<GuildForm />} />
        <Route path="/members/:memberId" element=
        {<MemberForm />} />
      </Routes>
    </div>
  </Router>
);

  
  
=======
import './App.css';

import { BowserRouter as Router, Route, Routes } from 'react-router-dom';
import { Navbar } from './components/navbar';
import { Home } from './components/home';
import { Guilds } from './components/guilds';
import { Members } from './components/members';
import { GuildForm } from './components/guildForm';
import { MemberForm } from './components/memberForm';

const App = () => (
    <Router>
      <div className="bg-[#ECEAE0] w-screen h-screen">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/guilds" element={<Guilds />} />
          <Route path="/members" element={<Members />} />
          <Route path="/guilds/:guildId" element={<GuildForm />} />
          <Route path="/members/:memberId" element={<MemberForm />} />
        </Routes>
      </div>
    </Router>
);
>>>>>>> 8ef7dc06f41096871be65f9485ea24ef40973517

export default App
