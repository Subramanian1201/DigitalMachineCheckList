import React from 'react';
import {Routes, Route, Navigate, BrowserRouter} from 'react-router-dom';
import "bootstrap/dist/css/bootstrap-grid.min.css"
import Login from './pages/Login.jsx';
import ChecklistView from "./pages/ChecklistView.jsx";
import ChecklistForm from "./pages/ChecklistForm.jsx";
import ChecklistList from "./pages/ChecklistList.jsx";
import ChecklistEdit from "./pages/ChecklistEdit.jsx";

export default function App() {
    return (
        <BrowserRouter>
        <Routes>
            <Route path="/" element={<Login />} />
            <Route path="/view/:id" element={<ChecklistView />} />
            <Route path="/form" element={<ChecklistForm />} />
            <Route path="/list/" element={<ChecklistList />} />
            <Route path="/edit/:id" element={<ChecklistEdit />} />
            <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        </BrowserRouter>
    );
}