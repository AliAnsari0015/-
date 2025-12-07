import React from 'react';
import { createRoot } from 'react-dom/client';
import DriversPage from './pages/DriversPage';
import AdminMapPage from './pages/AdminMapPage';
function App(){ return (<div><h1>سَطحة Admin</h1><DriversPage/><AdminMapPage/></div>); }
const root = createRoot(document.getElementById('root'));
root.render(<App/>);
