"use client";

import { useEffect, useState } from 'react';
import { Plus, Trash2, UserPlus, RefreshCw, X } from 'lucide-react';

export default function AdminClubMembers() {
  const [members, setMembers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    designation: '',
    company_name: '',
    category: 'Executive Board',
    phone: '',
    email: '',
    linkedin: '',
  });

  const fetchMembers = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/admin/club-members');
      const data = await res.json();
      if (Array.isArray(data)) setMembers(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMembers();
  }, []);

  const handleDelete = async (id: number) => {
    if (!confirm('Are you sure you want to delete this club member?')) return;
    try {
      await fetch(`/api/admin/club-members?id=${id}`, { method: 'DELETE' });
      fetchMembers();
    } catch (e) {
      alert('Failed to delete member');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/admin/club-members', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        setIsModalOpen(false);
        setFormData({ name: '', designation: '', company_name: '', category: 'Executive Board', phone: '', email: '', linkedin: '' });
        fetchMembers();
      } else {
        alert('Error adding member');
      }
    } catch (e) {
      alert('Failed to save member');
    }
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <div>
          <h1 style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--primary)' }}>Club Members Management</h1>
          <p style={{ color: 'var(--card-foreground)', fontSize: '0.9rem' }}>Manage individual club member profiles</p>
        </div>
        <div style={{ display: 'flex', gap: '10px' }}>
          <button onClick={fetchMembers} className="secondaryBtn" style={{ padding: '8px 16px' }}>
            <RefreshCw size={16} /> Refresh
          </button>
          <button onClick={() => setIsModalOpen(true)} className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Plus size={18} /> Add Club Member
          </button>
        </div>
      </div>

      {loading ? (
        <p>Loading members...</p>
      ) : members.length === 0 ? (
        <div className="glass-card" style={{ padding: '40px', textAlign: 'center' }}>
          <p style={{ textAlign: 'center', color: 'var(--card-foreground)' }}>No members found. Click "Add Club Member" to create one.</p>
        </div>
      ) : (
        <div className="glass-card" style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ background: 'var(--accent)', borderBottom: '1px solid var(--border)' }}>
                <th style={{ padding: '14px 16px' }}>Name</th>
                <th style={{ padding: '14px 16px' }}>Designation</th>
                <th style={{ padding: '14px 16px' }}>Company</th>
                <th style={{ padding: '14px 16px' }}>Category</th>
                <th style={{ padding: '14px 16px' }}>Contact</th>
                <th style={{ padding: '14px 16px', textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {members.map((m) => (
                <tr key={m.id} style={{ borderBottom: '1px solid var(--border)' }}>
                  <td style={{ padding: '14px 16px', fontWeight: 700 }}>{m.name}</td>
                  <td style={{ padding: '14px 16px' }}>{m.designation}</td>
                  <td style={{ padding: '14px 16px' }}>{m.company_name}</td>
                  <td style={{ padding: '14px 16px' }}>
                    <span style={{ padding: '4px 10px', borderRadius: '12px', background: 'var(--accent)', fontSize: '0.8rem', fontWeight: 600, color: 'var(--primary)' }}>
                      {m.category}
                    </span>
                  </td>
                  <td style={{ padding: '14px 16px', fontSize: '0.85rem' }}>
                    {m.email && <div>{m.email}</div>}
                    {m.phone && <div style={{ opacity: 0.8 }}>{m.phone}</div>}
                  </td>
                  <td style={{ padding: '14px 16px', textAlign: 'right' }}>
                    <button onClick={() => handleDelete(m.id)} style={{ color: 'var(--error)', padding: '6px' }} title="Delete">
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
            <h2 style={{ fontSize: '1.4rem', fontWeight: 700, marginBottom: '20px' }}>Add New Club Member</h2>
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div>
                <label style={{ fontSize: '0.85rem', fontWeight: 600 }}>Full Name *</label>
                <input required type="text" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid var(--border)' }} />
              </div>
              <div>
                <label style={{ fontSize: '0.85rem', fontWeight: 600 }}>Designation *</label>
                <input required type="text" value={formData.designation} onChange={(e) => setFormData({ ...formData, designation: e.target.value })} style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid var(--border)' }} />
              </div>
              <div>
                <label style={{ fontSize: '0.85rem', fontWeight: 600 }}>Company Name *</label>
                <input required type="text" value={formData.company_name} onChange={(e) => setFormData({ ...formData, company_name: e.target.value })} style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid var(--border)' }} />
              </div>
              <div>
                <label style={{ fontSize: '0.85rem', fontWeight: 600 }}>Category</label>
                <select value={formData.category} onChange={(e) => setFormData({ ...formData, category: e.target.value })} style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid var(--border)' }}>
                  <option value="Executive Board">Executive Board</option>
                  <option value="Creative Directors">Creative Directors</option>
                  <option value="Media Buyers">Media Buyers</option>
                  <option value="Digital Strategists">Digital Strategists</option>
                </select>
              </div>
              <div>
                <label style={{ fontSize: '0.85rem', fontWeight: '600' }}>Email Address</label>
                <input type="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid var(--border)' }} />
              </div>
              <div>
                <label style={{ fontSize: '0.85rem', fontWeight: '600' }}>Phone Number</label>
                <input type="tel" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid var(--border)' }} />
              </div>
              <button type="submit" className="btn-primary" style={{ marginTop: '10px', padding: '12px' }}>Save Member</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
