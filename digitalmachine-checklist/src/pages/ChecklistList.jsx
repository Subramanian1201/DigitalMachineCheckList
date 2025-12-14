import React, { useEffect, useState } from 'react';
import API from '../api/api';
import { useNavigate, Link } from 'react-router-dom';
import '../assets/Css/checklist-list.css';
import { FaPencil} from "react-icons/fa6";
import {FaDoorClosed, FaEye, FaPlus, FaTrash} from "react-icons/fa";
import {MdLogout} from "react-icons/md";

export default function ChecklistList() {
    const [list, setList] = useState([]);
    const navigate = useNavigate();
    const load = async () => {
        try {
            const res = await API.get('/api/checklists/get');
            setList(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    useEffect(() => {
        load();
    }, []);

    const logout = () => {
        localStorage.removeItem('td_token');
        window.location.href = '/';
    };

    function del(id) {
        if (!window.confirm("Are you sure?")) return;

        API.delete(`/api/checklists/delete/${id}`)
            .then(() => load())
            .catch(err => console.error(err));
    }

    function view(id) {
        navigate(`/view/${id}`);
    }

    function edit(id) {
        navigate(`/edit/${id}`);
    }

    return (
        <div className="checklist-container">

            <header className="checklist-header">
                <Link to="/form"><FaPlus/> Create Checklist</Link>
                <button onClick={logout}>Logout <MdLogout/></button>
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

                        <td className="">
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
                            <button className="view" onClick={() => view(l.id)}><FaEye/></button>
                            <button className="edit" onClick={() => edit(l.id)}><FaPencil/></button>
                            <button className="trash" onClick={() => del(l.id)}><FaTrash/></button>
                        </td>
                    </tr>
                ))}
                </tbody>
            </table>
        </div>
    );
}
