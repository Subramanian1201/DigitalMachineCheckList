import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../api/api";
import '../assets/Css/checklist-edit.css';
import {FaBackspace, FaBackward, FaPlus, FaTrash} from "react-icons/fa";
import {FaLeftLong} from "react-icons/fa6";

export default function ChecklistEdit() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [technicians, setTechnicians] = useState([]);

    const back = () => {
        navigate("/list");
    }

    const [form, setForm] = useState({
        checklistType: "",
        workOrder: "",
        shift: "",
        machineNo: "",
        mouldNo: "",
        partName: "",
        partNumber: "",
        productionDate: "",
        productionTime: "",
        status: "DRAFT",
        items: []
    });

    useEffect(() => {
        const load = async () => {
            try {
                const token = localStorage.getItem("td_token");

                console.log("Token:", token);

                const res = await fetch(`/api/checklists/get/${id}`, {
                    headers: {
                        "Content-Type": "application/json",
                        "Authorization": `Bearer ${token}`
                    }
                });
                if (!res.ok) throw new Error(res.status);
                const data = await res.json();

                setForm({
                    workOrder: data.workOrder || "",
                    shift: data.shift || "",
                    machineNo: data.machineNo || "",
                    mouldNo: data.mouldNo || "",
                    partName: data.partName || "",
                    partNumber: data.partNumber || "",
                    productionDate: data.productionDate || "",
                    productionTime: data.productionTime || "",
                    status: data.status || "DRAFT",
                    items: data.items || []
                });

                const tRes = await fetch(`/api/checklists/technicians`, {
                    headers: {
                        "Authorization": `Bearer ${token}`
                    }
                });
                const tData = await tRes.json();
                setTechnicians(tData || []);

            } catch (err) {
                console.error("Edit load failed:", err);
            }
        };

        load();
    }, [id]);

    if (!form) return <div>Loading...</div>;


    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleItemChange = (index, field, value) => {
        const updatedItems = [...form.items];
        updatedItems[index] = { ...updatedItems[index], [field]: value };
        setForm({ ...form, items: updatedItems });
    };

    const addRow = () => {
        setForm(prev => ({
            ...prev,
            items: [
                ...prev.items,
                {
                    area: "General",
                    itemNumber: prev.items.length + 1,
                    description: "",
                    technicianName: null,
                    reviewedBy: "",
                    remarks: ""
                }
            ]
        }));
    };

    const removeRow = (index) => {
        const items = [...form.items];
        items.splice(index, 1);
        setForm({ ...form, items });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const token = localStorage.getItem("td_token");
            console.log(token)
            const payload = {
                id: Number(id),
                workOrder: form.workOrder,
                shift: Number(form.shift),
                machineNo: form.machineNo,
                mouldNo: form.mouldNo,
                partName: form.partName,
                partNumber: form.partNumber,
                productionDate: form.productionDate,
                productionTime: form.productionTime,
                status: form.status,
                items: form.items.map(it => ({
                    id: it.id,
                    area: it.area,
                    itemNumber: it.itemNumber,
                    description: it.description,
                    technicianId: it.technicianName?.id || null,
                    reviewedBy: it.reviewedBy,
                    remarks: it.remarks
                }))
            };

            const res = await fetch(`/api/checklists/update/${id}`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`
                },
                body: JSON.stringify(payload)
            });

            if (!res.ok) throw new Error(res.status);

            alert("Checklist updated successfully");
            navigate("/list");

        } catch (err) {
            console.error("Update failed:", err);
            alert("Update failed");
        }
    };


    return (
        <div className="checklist-container" style={{ padding: 16 }}>
            <header>
                <button onClick={back}><FaLeftLong /> Back</button>
            </header>

            <h3 style={{ textAlign: 'center', marginBottom: 16, color: '#333' }}>
                Edit Checklist {form.checklistType?.name || ''}
            </h3>

            <form onSubmit={handleSubmit}>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12, marginBottom: 16 }}>
                    <div>
                        <label>Work Order</label><br />
                        <input name="workOrder" value={form.workOrder} onChange={handleChange} />
                    </div>
                    <div>
                        <label>Shift</label><br />
                        <input name="shift" type="number" value={form.shift} onChange={handleChange} />
                    </div>
                    <div>
                        <label>Machine No</label><br />
                        <input name="machineNo" value={form.machineNo} onChange={handleChange} />
                    </div>
                    <div>
                        <label>Mould No</label><br />
                        <input name="mouldNo" value={form.mouldNo} onChange={handleChange} />
                    </div>
                    <div>
                        <label>Part Name</label><br />
                        <input name="partName" value={form.partName} onChange={handleChange} />
                    </div>
                    <div>
                        <label>Part Number</label><br />
                        <input name="partNumber" value={form.partNumber} onChange={handleChange} />
                    </div>
                    <div>
                        <label>Production Date</label><br />
                        <input type="date" name="productionDate" value={form.productionDate} onChange={handleChange} />
                    </div>
                    <div>
                        <label>Production Time</label><br />
                        <input type="time" name="productionTime" value={form.productionTime} onChange={handleChange} />
                    </div>
                    <div>
                        <label>Status</label><br />
                        <select name="status" value={form.status} onChange={handleChange}>
                            <option value="DRAFT">DRAFT</option>
                            <option value="SUBMITTED">SUBMITTED</option>
                            <option value="APPROVED">APPROVED</option>
                        </select>
                    </div>
                </div>

                <hr style={{ margin: '16px 0' }} />

                {/* Items Section */}
                <h4 style={{ marginBottom: 8 }}>Items</h4>
                <button className="add" type="button" onClick={addRow} style={{ marginBottom: 8 }}><FaPlus/> Add Row</button>

                <table border="1" cellPadding="6" style={{ width: '100%', borderCollapse: 'collapse', marginBottom: 16 }}>
                    <thead style={{ background: '#f0f0f0' }}>
                    <tr>
                        <th>#</th>
                        <th>Area</th>
                        <th>Description</th>
                        <th>Technician</th>
                        <th>Reviewed By</th>
                        <th>Remarks</th>
                        <th>Action</th>
                    </tr>
                    </thead>
                    <tbody>
                    {form.items.length > 0 ? form.items.map((it, idx) => (
                        <tr key={it.id || idx}>
                            <td>{it.itemNumber}</td>
                            <td><input value={it.area} onChange={e => handleItemChange(idx, 'area', e.target.value)} /></td>
                            <td><input value={it.description} onChange={e => handleItemChange(idx, 'description', e.target.value)} style={{ width: '100%' }} /></td>
                            <td>
                                <select
                                    value={it.technicianName?.id || ''}
                                    onChange={e => {
                                        const tech = technicians.find(t => t.id === Number(e.target.value));
                                        handleItemChange(idx, 'technicianName', tech || null);
                                    }}
                                >
                                    <option value="">Select</option>
                                    {technicians.map(t => (
                                        <option key={t.id} value={t.id}>{t.technicianName}</option>
                                    ))}
                                </select>
                            </td>
                            <td><input value={it.reviewedBy || ''} onChange={e => handleItemChange(idx, 'reviewedBy', e.target.value)} style={{ width: '100%' }} /></td>
                            <td><input value={it.remarks || ''} onChange={e => handleItemChange(idx, 'remarks', e.target.value)} /></td>
                            <td><button type="button" onClick={() => removeRow(idx)}>Remove <FaTrash/></button></td>
                        </tr>
                    )) : (
                        <tr>
                            <td colSpan="7" style={{ textAlign: 'center', padding: 8 }}>No items yet. Click "Add Row".</td>
                        </tr>
                    )}
                    </tbody>
                </table>

                <button type="submit">Update Checklist</button>
            </form>
        </div>

    );
}
