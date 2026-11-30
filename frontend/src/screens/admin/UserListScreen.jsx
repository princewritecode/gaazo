import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { FaEdit, FaTrash } from 'react-icons/fa';
import Loader from '../../components/Loader';
import Message from '../../components/Message';
import api, { getErrorMessage } from '../../utils/api';

export default function UserListScreen() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [busyId, setBusyId] = useState('');
  const [reloadTick, setReloadTick] = useState(0);

  useEffect(() => {
    let active = true;
    const loadUsers = async () => {
      setLoading(true);
      setError('');
      try {
        const { data } = await api.get('/users');
        if (active) setUsers(data);
      } catch (err) {
        if (active) setError(getErrorMessage(err));
      } finally {
        if (active) setLoading(false);
      }
    };
    loadUsers();
    return () => {
      active = false;
    };
  }, [reloadTick]);

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Delete user "${name}"?`)) return;
    setBusyId(id);
    setError('');
    try {
      await api.delete(`/users/${id}`);
      setReloadTick((t) => t + 1);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setBusyId('');
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Admin</p>
        <h1 className="font-display text-2xl font-bold text-slate-900">Users</h1>
      </div>

      {error && <Message variant="error">{error}</Message>}

      {loading ? (
        <Loader />
      ) : (
        <div className="overflow-x-auto bg-white border border-slate-200 rounded-2xl shadow-xs">
          <table className="table">
            <thead>
              <tr className="text-xs uppercase tracking-wider text-slate-400 border-slate-200">
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th />
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {users.map((user) => (
                <tr key={user._id} className="hover:bg-slate-50/70">
                  <td className="font-mono text-xs text-slate-500">{user._id.slice(-8)}</td>
                  <td className="font-medium text-slate-900">{user.name}</td>
                  <td>
                    <a
                      href={`mailto:${user.email}`}
                      className="text-sm text-blue-600 hover:underline"
                    >
                      {user.email}
                    </a>
                  </td>
                  <td>
                    {user.isAdmin ? (
                      <span className="inline-flex px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-200">
                        Admin
                      </span>
                    ) : (
                      <span className="inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-600">
                        Customer
                      </span>
                    )}
                  </td>
                  <td>
                    <div className="flex items-center justify-end gap-1">
                      <Link
                        to={`/admin/user/${user._id}/edit`}
                        className="btn btn-ghost btn-xs btn-square rounded-lg text-slate-600"
                        aria-label={`Edit ${user.name}`}
                      >
                        <FaEdit />
                      </Link>
                      {!user.isAdmin && (
                        <button
                          type="button"
                          onClick={() => handleDelete(user._id, user.name)}
                          disabled={busyId === user._id}
                          className="btn btn-ghost btn-xs btn-square rounded-lg text-rose-600 hover:bg-rose-50"
                          aria-label={`Delete ${user.name}`}
                        >
                          <FaTrash />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
