import React from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';
function App(){return <main><h1>Clinical &amp; Pharmacy SaaS</h1><p>Phase 1 foundation — authentication, tenant isolation, and catalog modules are scaffolded for implementation.</p></main>}
createRoot(document.getElementById('root')!).render(<React.StrictMode><App/></React.StrictMode>);
