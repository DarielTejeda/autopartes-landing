'use client';

import { useEffect, useState } from 'react';
import { UserPlus, Edit, Power } from 'lucide-react';

interface User {
    id: string;
    name: string;
    email: string;
    role: string;
    isActive: boolean;
    createdAt: string;
}

export default function UsersPage() {
    const [users, setUsers] = useState<User[]>([]);
    const [showModal, setShowModal] = useState(false);
    const [editUser, setEditUser] = useState<User | null>(null);
    const [form, setForm] = useState({ name: '', email: '', password: '', role: 'VIEWER' });

    const loadUsers = () => {
        fetch('/api/users').then((r) => r.json()).then(setUsers).catch(console.error);
    };

    useEffect(() => { loadUsers(); }, []);

    const openCreate = () => {
        setEditUser(null);
        setForm({ name: '', email: '', password: '', role: 'VIEWER' });
        setShowModal(true);
    };

    const openEdit = (user: User) => {
        setEditUser(user);
        setForm({ name: user.name, email: user.email, password: '', role: user.role });
        setShowModal(true);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (editUser) {
            const body: Record<string, unknown> = { id: editUser.id, name: form.name, email: form.email, role: form.role };
            if (form.password) body.password = form.password;
            await fetch('/api/users', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
        } else {
            await fetch('/api/users', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) });
        }
        setShowModal(false);
        loadUsers();
    };

    const toggleStatus = async (user: User) => {
        await fetch('/api/users', {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ id: user.id, isActive: !user.isActive }),
        });
        loadUsers();
    };

    return (
        <>
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '24px' }}>
                <button className="btn btn-accent" onClick={openCreate}>
                    <UserPlus size={16} /> Nuevo Usuario
                </button>
            </div>

            <div className="admin-table-wrap">
                <table className="admin-table">
                    <thead>
                        <tr>
                            <th>Nombre</th>
                            <th>Email</th>
                            <th>Rol</th>
                            <th>Estado</th>
                            <th>Creado</th>
                            <th>Acciones</th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.map((user) => (
                            <tr key={user.id}>
                                <td style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{user.name}</td>
                                <td>{user.email}</td>
                                <td>
                                    <span className={`badge badge-${user.role.toLowerCase()}`}>{user.role}</span>
                                </td>
                                <td>
                                    <span className={`badge ${user.isActive ? 'badge-active' : 'badge-inactive'}`}>
                                        {user.isActive ? 'Activo' : 'Inactivo'}
                                    </span>
                                </td>
                                <td>{new Date(user.createdAt).toLocaleDateString('es')}</td>
                                <td>
                                    <div style={{ display: 'flex', gap: '8px' }}>
                                        <button className="btn btn-sm btn-ghost" onClick={() => openEdit(user)} title="Editar">
                                            <Edit size={14} />
                                        </button>
                                        <button
                                            className={`btn btn-sm ${user.isActive ? 'btn-danger' : 'btn-accent'}`}
                                            onClick={() => toggleStatus(user)}
                                            title={user.isActive ? 'Desactivar' : 'Activar'}
                                        >
                                            <Power size={14} />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Modal */}
            {showModal && (
                <div className="modal-overlay" onClick={() => setShowModal(false)}>
                    <div className="modal" onClick={(e) => e.stopPropagation()}>
                        <h2>{editUser ? 'Editar Usuario' : 'Nuevo Usuario'}</h2>
                        <form onSubmit={handleSubmit}>
                            <div className="form-group">
                                <label>Nombre</label>
                                <input className="form-control" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
                            </div>
                            <div className="form-group">
                                <label>Email</label>
                                <input className="form-control" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
                            </div>
                            <div className="form-group">
                                <label>{editUser ? 'Nueva contraseña (dejar vacío para mantener)' : 'Contraseña'}</label>
                                <input className="form-control" type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required={!editUser} />
                            </div>
                            <div className="form-group">
                                <label>Rol</label>
                                <select className="form-control" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}>
                                    <option value="ADMIN">Administrador</option>
                                    <option value="EDITOR">Editor</option>
                                    <option value="VIEWER">Visualizador</option>
                                </select>
                            </div>
                            <div className="modal-actions">
                                <button type="button" className="btn btn-ghost" onClick={() => setShowModal(false)}>Cancelar</button>
                                <button type="submit" className="btn btn-accent">{editUser ? 'Guardar' : 'Crear'}</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </>
    );
}
