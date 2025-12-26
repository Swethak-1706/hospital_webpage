import React, { useEffect, useState, useCallback } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export default function Dashboard() {
  const [patients, setPatients] = useState([]);
  const [form, setForm] = useState({ id: null, name: '', reason: '', phone: '', age: '' });
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const fetchPatients = useCallback(async (signal) => {
    setLoading(true);
    setError(null);
    try {
      const res = await axios.get('http://localhost:8080/api/patients', signal ? { signal } : undefined);
      setPatients(res.data || []);
    } catch (err) {
      if (err && err.name === 'CanceledError') {
        // request was cancelled; ignore
        return;
      }
      console.error('Failed to fetch patients:', err.response?.data ?? err.message ?? err);
      setError('Failed to load patients. See console for details.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    fetchPatients(controller.signal);
    return () => controller.abort();
  }, [fetchPatients]); 

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const resetForm = () => setForm({ id: null, name: '', reason: '', phone: '', age: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setSaving(true);
    const payload = { name: form.name, reason: form.reason, phone: form.phone, age: Number(form.age || 0) };
    const isAdd = !form.id;
    try {
      let res;
      if (form.id) {
        res = await axios.put(`http://localhost:8080/api/patients/${form.id}`, payload);
      } else {
        res = await axios.post('http://localhost:8080/api/patients', payload);
      }

      if (res && res.status >= 200 && res.status < 300) {
        // Refresh list and clear the form
        await fetchPatients();
        resetForm();

        // Notify user and redirect on adds
        if (isAdd) {
          // Simple alert; replace with Bootstrap Toast if desired
          alert('Patient Added Successfully');
          navigate('/success');
        } else {
          alert('Patient updated successfully');
        }
      } else {
        console.error('Unexpected response when saving patient:', res && res.status, res && res.data);
        setError('Unexpected response from server. See console for details.');
      }
    } catch (err) {
      console.error('Failed to save patient:', err.response?.data ?? err.message ?? err);
      setError('Failed to save patient. See console for details.');
    } finally {
      setSaving(false);
    }
  }; 

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this patient?')) return;
    setError(null);
    try {
      const res = await axios.delete(`http://localhost:8080/api/patients/${id}`);
      if (res && (res.status === 200 || res.status === 204)) {
        await fetchPatients();
      } else {
        console.error('Unexpected delete response:', res && res.status, res && res.data);
        setError('Failed to delete patient. See console for details.');
      }
    } catch (err) {
      console.error('Failed to delete patient:', err.response?.data ?? err.message ?? err);
      setError('Failed to delete patient. See console for details.');
    }
  };

  const handleEdit = (p) => {
    setForm({ id: p.id, name: p.name || '', reason: p.reason || '', phone: p.phone || '', age: p.age || '' });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div>
      <h2 className="mb-4 text-primary">Patient Management</h2>

      <div className="row">
        {/* Form */}
        <div className="col-lg-4 mb-4">
          <div className="card shadow-sm">
            <div className="card-body">
              <h5 className="card-title">{form.id ? 'Edit Patient' : 'Add Patient'}</h5>

              {error && <div className="alert alert-danger small">{error}</div>}

              <form onSubmit={handleSubmit}>
                <div className="mb-2">
                  <label className="form-label small">Name</label>
                  <input name="name" value={form.name} onChange={handleChange} required className="form-control" />
                </div>

                <div className="mb-2">
                  <label className="form-label small">Reason</label>
                  <input name="reason" value={form.reason} onChange={handleChange} className="form-control" />
                </div>

                <div className="mb-2">
                  <label className="form-label small">Phone</label>
                  <input name="phone" value={form.phone} onChange={handleChange} className="form-control" />
                </div>

                <div className="mb-3">
                  <label className="form-label small">Age</label>
                  <input name="age" type="number" value={form.age} onChange={handleChange} className="form-control" />
                </div>

                <div className="d-flex gap-2">
                  <button type="submit" className="btn btn-primary" disabled={saving} aria-busy={saving}>
                    {saving ? (
                      <span>
                        <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                        {form.id ? 'Updating...' : 'Saving...'}
                      </span>
                    ) : (form.id ? 'Update' : 'Add')}
                  </button>
                  <button type="button" onClick={resetForm} className="btn btn-outline-secondary" disabled={saving}>Clear</button>
                </div>
              </form>
            </div>
          </div>
        </div>

        {/* List */}
        <div className="col-lg-8">
          <div className="card shadow-sm">
            <div className="card-body">
              <h5 className="card-title">Patients</h5>

              {loading ? (
                <div className="text-center py-4">Loading...</div>
              ) : (
                <div className="table-responsive">
                  <table className="table table-hover table-striped small">
                    <thead className="table-light">
                      <tr>
                        <th>Name</th>
                        <th>Reason</th>
                        <th>Phone</th>
                        <th>Age</th>
                        <th className="text-end">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {patients.map((p) => (
                        <tr key={p.id}>
                          <td>{p.name}</td>
                          <td>{p.reason}</td>
                          <td>{p.phone}</td>
                          <td>{p.age}</td>
                          <td className="text-end">
                            <button onClick={() => handleEdit(p)} className="btn btn-sm btn-outline-primary me-2">Edit</button>
                            <button onClick={() => handleDelete(p.id)} className="btn btn-sm btn-danger">Delete</button>
                          </td>
                        </tr>
                      ))}
                      {patients.length === 0 && (
                        <tr>
                          <td colSpan={5} className="text-center text-muted">No patients found</td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}