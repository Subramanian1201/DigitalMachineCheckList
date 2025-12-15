import React, { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import '../assets/Css/checklist-list.css';
import { FaPencil } from "react-icons/fa6";
import { FaEye, FaPlus, FaTrash } from "react-icons/fa";
import { MdLogout } from "react-icons/md";

export default function ChecklistList() {
    const [list, setList] = useState([]);
    const navigate = useNavigate();

    const load = async () => {
        try {
            const token = localStorage.getItem('td_token');

            const res = await fetch('/api/checklists/get', {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                }
            });

            if (!res.ok) {
                throw new Error(`HTTP error! status: ${res.status}`);
            }

            const data = await res.json();
            setList(data);
        } catch (err) {
            console.error('Fetch error:', err);
        }
    };

    useEffect(() => {
        load();
    }, []);

    const logout = () => {
        localStorage.removeItem('td_token');
        window.location.href = '/';
    };

    const del = async (id) => {
        if (!window.confirm("Are you sure?")) return;

        try {
            const token = localStorage.getItem('td_token');

            const res = await fetch(`/api/checklists/delete/${id}`, {
                method: 'DELETE',
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });

            if (!res.ok) {
                throw new Error(`Delete failed: ${res.status}`);
            }

            load();
        } catch (err) {
            console.error(err);
        }
    };

    const view = (id) => {
        navigate(`/view/${id}`);
    };

    const edit = (id) => {
        navigate(`/edit/${id}`);
    };

    return (
        <div className="checklist-container">

            <header className="checklist-header">
                <Link to="/form"><FaPlus /> Create Checklist</Link>
                <button onClick={logout}>Logout <MdLogout /></button>
            </header>

            <h3 className="checklist-title">Digital Checklist</h3>

            <table className="checklist-table">
                <thead>
                <tr>
                    <th>ID</th>
                    <th>Type</th>
                    <th>Machine No</th>
                    <th>Mould No</th>
                    <th>Part Name</th>
                    <th>Work Order</th>
                    <th>Shift</th>
                    <th>Prod Date</th>
                    <th>Prod Time</th>
                    <th>Status</th>
                    <th>Checked By</th>
                    <th>Reviewed By</th>
                    <th>Action</th>
                </tr>
                </thead>

                <tbody>
                {list.map(l => (
                    <tr key={l.id}>
                        <td>{l.id}</td>
                        <td>{l.checklistTypeName}</td>
                        <td>{l.machineNo}</td>
                        <td>{l.mouldNo}</td>
                        <td>{l.partName}</td>
                        <td>{l.workOrder}</td>
                        <td>{l.shift}</td>
                        <td>{l.productionDate}</td>
                        <td>{l.productionTime}</td>
                        <td>{l.status}</td>

                        <td>
                            {l.items?.map((i, idx) => (
                                <span key={idx}>{i.technicianName}</span>
                            ))}
                        </td>

                        <td>
                            {l.items?.map((i, idx) => (
                                <span key={idx}>{i.reviewedBy}</span>
                            ))}
                        </td>

                        <td className="action-links">
                            <button className="view" onClick={() => view(l.id)}><FaEye /></button>
                            <button className="edit" onClick={() => edit(l.id)}><FaPencil /></button>
                            <button className="trash" onClick={() => del(l.id)}><FaTrash /></button>
                        </td>
                    </tr>
                ))}
                </tbody>
            </table>
        </div>
    );
}
