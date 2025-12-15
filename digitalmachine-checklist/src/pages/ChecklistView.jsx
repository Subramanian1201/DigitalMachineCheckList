import React, {useEffect, useState} from 'react';
import API from '../api/api';
import { useParams } from 'react-router-dom';
import {FaLeftLong} from "react-icons/fa6";
import '../assets/Css/checklist-view.css';

export default function ChecklistView(){
    const { id } = useParams();
    const [entry, setEntry] = useState(null);
    const back = () => { window.history.back(); }

    useEffect(()=>{
        const load = async () => {
            try{
                const token = localStorage.getItem('td_token');

                const res = await fetch(`/api/checklists/get/${id}`, {
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}`
                    }
                });

                if(!res.ok){
                    throw new Error(`HTTP error! status: ${res.status}`);
                }

                const data = await res.json();
                setEntry(data);
            }
            catch(err){
                console.error('View Fetch Error:', err);
            }
        }

        load();
    },[id]);

    if(!entry) return <div>Loading...</div>;

    return (
        <div className="checklist-view-container">
            <header>
                <button onClick={back}><FaLeftLong/> Back</button>
            </header>

            <h3>Checklist #{entry.id} - {entry.checklistType?.name}</h3>

            <div className="info">
                <div><b>Work Order:</b> {entry.workOrder}</div>
                <div><b>Machine:</b> {entry.machineNo}</div>
                <div><b>Status:</b> {entry.status}</div>
                <div><b>Production Date:</b> {entry.productionDate}</div>
                <div><b>Production Time:</b> {entry.productionTime}</div>
            </div>

            <hr/>
            <h4>Items</h4>
            <table>
                <thead>
                <tr>
                    <th>#</th>
                    <th>Area</th>
                    <th>Description</th>
                    <th>Technician</th>
                    <th>Reviewed By</th>
                    <th>Remarks</th>
                </tr>
                </thead>
                <tbody>
                {entry.items?.map(it=>(
                    <tr key={it.id}>
                        <td>{it.itemNumber}</td>
                        <td>{it.area}</td>
                        <td>{it.description}</td>
                        <td>{it.technicianName?.technicianName}</td>
                        <td>{it.reviewedBy}</td>
                        <td>{it.remarks}</td>
                    </tr>
                ))}
                </tbody>
            </table>
        </div>
    );
}
