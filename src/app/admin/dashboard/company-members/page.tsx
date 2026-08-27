"use client";

import { useEffect, useState } from 'react';
import { Plus, Trash2, Building, RefreshCw, X, ExternalLink } from 'lucide-react';

export default function AdminCompanyMembers() {
  const [companies, setCompanies] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    industry: 'Advertising Agency',
    location: 'Chennai, TN',
    website: '',
    description: '',
    email: '',
    phone: '',
  });

  const fetchCompanies = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/admin/company-members');
      const data = await res.json();
      if (Array.isArray(data)) setCompanies(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCompanies();
  }, []);

  const handleDelete = async (id: number) => {
    if (!confirm('Are you sure you want to delete this company profile?')) return;
    try {
      await fetch(`/api/admin/company-members?id=${id}`, { method: 'DELETE' });
      fetchCompanies();
    } catch (e) {
      alert('Failed to delete company');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/admin/company-members', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        setIsModalOpen(false);
        setFormData({ name: '', industry: 'Advertising Agency', location: 'Chennai, TN', website: '', description: '', email: '', phone: '' });
        fetchCompanies();
      } else {
        alert('Error adding company');
      }
    } catch (e) {
      alert('Failed to save company');
    }
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <div>
          <h1 style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--primary)' }}>Company Members Management</h1>
          <p style={{ color: 'var(--card-foreground)', fontSize: '0.9rem' }}>Manage corporate member & agency profiles</p>
        </div>
        <div style={{ display: 'flex', gap: '10px' }}>
          <button onClick={fetchCompanies} className="secondaryBtn" style={{ padding: '8px 16px' }}>
            <RefreshCw size={16} /> Refresh
          </button>
          <button onClick={() => setIsModalOpen(true)} className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Plus size={18} /> Add Company
          </button>
        </div>
      </div>

      {loading ? (
        <p>Loading companies...</p>
      ) : companies.length === 0 ? (
        <div className="glass-card" style={{ padding: '40px', textAlign: 'center' }}>
          <p style={{ color: 'var(--card-foreground)' }}>No companies found. Click "Add Company" to add one.</p>
        </div>
      ) : (
        <div className="glass-card" style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ background: 'var(--accent)', borderBottom: '1px solid var(--border)' }}>
                <th style={{ padding: '14px 16px' }}>Company Name</th>
                <th style={{ padding: '14px 16px' }}>Industry</th>
                <th style={{ padding: '14px 16px' }}>Location</th>
                <th style={{ padding: '14px 16px' }}>Website</th>
                <th style={{ padding: '14px 16px', textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {companies.map((c) => (
                <tr key={c.id} style={{ borderBottom: '1px solid var(--border)' }}>
                  <td style={{ padding: '14px 16px', fontWeight: 700 }}>{c.name}</td>
                  <td style={{ padding: '14px 16px' }}>
                    <span style={{ padding: '4px 10px', borderRadius: '12px', background: 'var(--accent)', fontSize: '0.8rem', fontWeight: 600, color: 'var(--primary)' }}>
                      {c.industry}
                    </span>
                  </td>
                  <td style={{ padding: '14px 16px' }}>{c.location}</td>
                  <td style={{ padding: '14px 16px' }}>
                    {c.website ? (
                      <a href={c.website} target="_blank" rel="noreferrer" style={{ color: 'var(--primary)', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                        Link <ExternalLink size={14} />
                      </a>
                    ) : '-'}
                  </td>
                  <td style={{ padding: '14px 16px', textAlign: 'right' }}>
                    <button onClick={() => handleDelete(c.id)} style={{ color: 'var(--error)', padding: '6px' }} title="Delete">
                      <Trash2 size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Add Modal */}
      {isModalOpen && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100 }}>
          <div style={{ background: 'var(--card)', padding: '30px', borderRadius: '16px', width: '100%', maxWidth: '500px', boxShadow: 'var(--shadow-lg)', position: 'relative' }}>
            <button onClick={() => setIsModalOpen(false)} style={{ position: 'absolute', top: '16px', right: '16px' }}>
              <X size={20} />
            </button>
            <h2 style={{ fontSize: '1.4rem', fontWeight: 700, marginBottom: '20px' }}>Add Company Member</h2>
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div>
                <label style={{ fontSize: '0.85rem', fontWeight: 600 }}>Company Name *</label>
                <input required type="text" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid var(--border)' }} />
              </div>
              <div>
                <label style={{ fontSize: '0.85rem', fontWeight: 600 }}>Industry</label>
                <select value={formData.industry} onChange={(e) => setFormData({ ...formData, industry: e.target.value })} style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid var(--border)' }}>
                  <option value="Advertising Agency">Advertising Agency</option>
                  <option value="Creative & Branding">Creative & Branding</option>
                  <option value="Print & OOH">Print & OOH</option>
                  <option value="Digital Media">Digital Media</option>
                  <option value="PR & Communications">PR & Communications</option>
                </select>
              </div>
              <div>
                <label style={{ fontSize: '0.85rem', fontWeight: 600 }}>Location</label>
                <input type="text" value={formData.location} onChange={(e) => setFormData({ ...formData, location: e.target.value })} style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid var(--border)' }} />
              </div>
              <div>
                <label style={{ fontSize: '0.85rem', fontWeight: 600 }}>Website URL</label>
                <input type="url" placeholder="https://..." value={formData.website} onChange={(e) => setFormData({ ...formData, website: e.target.value })} style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid var(--border)' }} />
              </div>
              <div>
                <label style={{ fontSize: '0.85rem', fontWeight: 600 }}>Description</label>
                <textarea rows={3} value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid var(--border)' }}></textarea>
              </div>
              <button type="submit" className="btn-primary" style={{ marginTop: '10px', padding: '12px' }}>Save Company</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
