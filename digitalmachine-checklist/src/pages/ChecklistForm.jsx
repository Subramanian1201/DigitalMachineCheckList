import React, { useEffect, useState, useRef } from 'react';
import API from '../api/api';
import { useNavigate } from 'react-router-dom';
import '../assets/Css/checklist-form.css';
import {FaPlus, FaTrash} from "react-icons/fa";
import {FaLeftLong} from "react-icons/fa6";

export default function ChecklistForm() {
    const navigate = useNavigate();
    const mountedRef = useRef(true); // true while mounted

    const [types, setTypes] = useState([]);
    const [loadingTypes, setLoadingTypes] = useState(false);
    const [technicians, setTechnicians] = useState([]);
    const [loadingTechnicians, setLoadingTechnicians] = useState(false);

    const back = () => { window.location.href='/list'; };

    const [entry, setEntry] = useState({
        checklistType: null,
        workOrder: '',
        shift: 1,
        productionDate: '',
        productionTime: '',
        machineNo: '',
        mouldNo: '',
        partName: '',
        partNumber: '',
        status: 'DRAFT',
        technicianName: null,
        reviewedBy: '',
        items: []
    });

    useEffect(() => {
        // ensure mount flag is true
        mountedRef.current = true;

        // load types; if you want default rows, uncomment initRows below
        loadTypes();
        initRows(1);
        loadTechnicians();

        return () => {
            mountedRef.current = false;
        };
    }, []);

    async function loadTypes() {
        setLoadingTypes(true);
        try {
            const token = localStorage.getItem("td_token");

            const res = await fetch('/api/checklists/types', {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });

            if (!res.ok) throw new Error(res.status);

            const data = await res.json();
            if (mountedRef.current) setTypes(data || []);
        } catch (err) {
            console.error('Error loading checklist types:', err);
            if (mountedRef.current) setTypes([]);
        } finally {
            if (mountedRef.current) setLoadingTypes(false);
        }
    }


    async function loadTechnicians() {
        setLoadingTechnicians(true);
        try {
            const token = localStorage.getItem("td_token");

            const res = await fetch('/api/checklists/technicians', {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });

            if (!res.ok) throw new Error(res.status);

            const data = await res.json();
            if (mountedRef.current) setTechnicians(data || []);
        } catch (err) {
            console.error('Error loading technicians:', err);
            if (mountedRef.current) setTechnicians([]);
        } finally {
            if (mountedRef.current) setLoadingTechnicians(false);
        }
    }


    function initRows(count = 1) {
        const n = Math.max(0, parseInt(count, 10) || 0);
        if (n === 0) {
            setEntry(prev => ({ ...prev, items: [] }));
            return;
        }
        const defaultRows = [];
        for (let i = 1; i <= n; i++) {
            defaultRows.push({
                area: 'General',
                itemNumber: i,
                description: '',
                technician: null,
                reviewedBy: '',
                remarks: ''
            });
        }
        setEntry(prev => ({ ...prev, items: defaultRows }));
    }

    function handleHeaderChange(e) {
        const { name, value } = e.target;
        setEntry(prev => ({ ...prev, [name]: value }));
    }

    function handleItemChange(index, field, value) {
        setEntry(prev => {
            const items = Array.isArray(prev.items) ? [...prev.items] : [];
            items[index] = { ...items[index], [field]: value };
            return { ...prev, items };
        });
    }


    function addRow() {
        setEntry(prev => {
            const items = Array.isArray(prev.items) ? [...prev.items] : [];
            const nextNo = items.length ? (items[items.length - 1].itemNumber || items.length) + 1 : 1;
            items.push({ area: 'General', itemNumber: nextNo, description: '', technician: null, reviewedBy: '', remarks: '' });
            return { ...prev, items };
        });
    }

    function removeRow(index) {
        setEntry(prev => {
            const items = [...prev.items];
            items.splice(index, 1);
            return { ...prev, items };
        });
    }

    async function handleSave() {
        try {
            const token = localStorage.getItem("td_token");

            if (!entry.checklistType) {
                alert('Checklist type required');
                return;
            }

            const derivedTechnician =
                entry.items.find(it => it.technician)?.technician || null;

            if (!derivedTechnician) {
                alert('Please select technician in at least one row');
                return;
            }

            const payload = {
                checklistTypeId: Number(entry.checklistType.id),
                workOrder: entry.workOrder,
                shift: Number(entry.shift),
                productionDate: entry.productionDate,
                productionTime: entry.productionTime?.length === 5
                    ? entry.productionTime + ':00'
                    : entry.productionTime,
                machineNo: entry.machineNo,
                mouldNo: entry.mouldNo,
                partName: entry.partName,
                partNumber: entry.partNumber,
                status: entry.status,
                techniciansName: [derivedTechnician.id],
                items: entry.items.map(it => ({
                    area: it.area,
                    itemNumber: it.itemNumber,
                    description: it.description,
                    technicianId: it.technician?.id || null,
                    reviewedBy: it.reviewedBy,
                    remarks: it.remarks
                }))
            };

            console.log("FINAL PAYLOAD : ", payload);

            const res = await fetch('/api/checklists/add', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify(payload)
            });

            if (!res.ok) {
                const text = await res.text();
                console.error(text);
                throw new Error(text);
            }

            alert('Checklist saved successfully');
            navigate('/list');

        } catch (err) {
            console.error('Save failed:', err);
            alert('Save failed. Check console.');
        }
    }





    return (
        <div className="checklist-container" style={{ padding: 16 }}>
            <header style={{padding:10, borderBottom:'1px solid #ccc'}}>
                <button onClick={back}><FaLeftLong/> Back</button>
            </header>
            <h3>Create Checklist</h3>

            {loadingTypes ? (
                <div className="loading" style={{ padding: 12, background: '#fff8e1', border: '1px solid #ffe082', borderRadius: 6 }}>
                    Loading checklist types...
                </div>
            ) : null}

            {loadingTechnicians ? (
            <div style={{ padding: 12, background: '#fff8e1', border: '1px solid #ffe082', borderRadius: 6, marginTop: 12 }}>
                Loading technicians...
            </div>
            ) : null}

            <div className="form-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12, marginTop: 12 }}>
                <div>
                    <label>Checklist Type</label><br />
                    <select
                        name="checklistType"
                        value={entry.checklistType ? (entry.checklistType.id || entry.checklistType) : ''}
                        onChange={e => setEntry(prev => ({ ...prev, checklistType: { id: Number(e.target.value) } }))}
                    >
                        <option value="">-- Select Type --</option>
                        {types.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
                    </select>
                </div>

                <div>
                    <label>Work Order</label><br />
                    <input name="workOrder" value={entry.workOrder} onChange={handleHeaderChange} />
                </div>

                <div>
                    <label>Shift</label><br />
                    <input name="shift" type="number" value={entry.shift} onChange={handleHeaderChange} />
                </div>

                <div>
                    <label>Production Date</label><br />
                    <input name="productionDate" type="date" value={entry.productionDate} onChange={handleHeaderChange} />
                </div>

                <div>
                    <label>Production Time</label><br />
                    <input name="productionTime" type="time" value={entry.productionTime} onChange={handleHeaderChange} />
                </div>

                <div>
                    <label>Machine No</label><br />
                    <input name="machineNo" value={entry.machineNo} onChange={handleHeaderChange} />
                </div>

                <div>
                    <label>Mould No</label><br />
                    <input name="mouldNo" value={entry.mouldNo} onChange={handleHeaderChange} />
                </div>

                <div>
                    <label>Part Name</label><br />
                    <input name="partName" value={entry.partName} onChange={handleHeaderChange} />
                </div>

                <div>
                    <label>Part Number</label><br />
                    <input name="partNumber" value={entry.partNumber} onChange={handleHeaderChange} />
                </div>
            </div>

            <hr style={{ margin: '16px 0' }} />

            <h4>Items</h4>
            <button className="add" type="button" onClick={addRow} style={{ marginBottom: 8 }}><FaPlus/> Add Row</button>
            <table border="1" cellPadding="6" style={{ width: '100%', marginTop: 8, borderCollapse: 'collapse' }}>
                <thead>
                <tr>
                    <th>#</th><th>Area</th><th>Description</th><th>Check by Technician</th><th>Review by</th><th>Remarks</th><th>Action</th>
                </tr>
                </thead>
                <tbody>
                {Array.isArray(entry.items) && entry.items.length > 0 ? entry.items.map((it, idx) => (
                    <tr key={idx}>
                        <td>{it.itemNumber}</td>
                        <td><input value={it.area} onChange={e => handleItemChange(idx, 'area', e.target.value)} /></td>
                        <td><input value={it.description} onChange={e => handleItemChange(idx, 'description', e.target.value)} style={{ width: '100%' }} /></td>
                        <td>
                            <select
                                value={it.technician ? it.technician.id : ''}
                                onChange={e => {
                                    const techId = Number(e.target.value);
                                    const techObj = technicians.find(t => t.id === techId) || null;
                                    handleItemChange(idx, 'technician', techObj);
                                }}
                            >
                                <option value="">Select</option>
                                {technicians.map(t => (
                                    <option key={t.id} value={t.id}>
                                        {t.technicianName}
                                    </option>
                                ))}
                            </select>
                        </td>


                        <td><input value={it.reviewedBy} onChange={e => handleItemChange(idx, 'reviewedBy', e.target.value)} style={{ width: '100%' }} /></td>
                        <td><input value={it.remarks} onChange={e => handleItemChange(idx, 'remarks', e.target.value)} /></td>
                        <td><button type="button" onClick={() => removeRow(idx)}>Remove <FaTrash/></button></td>
                    </tr>
                )) : (
                    <tr><td colSpan="7" style={{ textAlign: 'center' }}>No rows. Click "Add Row" to add items.</td></tr>
                )}
                </tbody>
            </table>

            <div style={{ marginTop: 12 }}>
                <button type="submit" onClick={handleSave}>Save Checklist</button>
            </div>
        </div>
    );
}
