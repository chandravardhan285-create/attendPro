import { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import api from '../api';

const Profile = () => {
  const { user } = useContext(AuthContext);
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    const fetchProfile = async () => {
      const res = await api.get('/auth/me');
      setProfile(res.data);
    };
    fetchProfile();
  }, []);

  if (!profile) return <div>Loading...</div>;

  return (
    <div className="max-w-2xl mx-auto bg-white p-8 rounded shadow">
      <h2 className="text-2xl font-bold mb-6">Profile</h2>
      <div className="space-y-4">
        <div>
          <label className="font-semibold">Name</label>
          <p>{profile.name}</p>
        </div>
        <div>
          <label className="font-semibold">Email</label>
          <p>{profile.email}</p>
        </div>
        <div>
          <label className="font-semibold">Role</label>
          <p className="capitalize">{profile.role}</p>
        </div>
        <div>
          <label className="font-semibold">Department</label>
          <p>{profile.department || '-'}</p>
        </div>
        <div>
          <label className="font-semibold">Position</label>
          <p>{profile.position || '-'}</p>
        </div>
      </div>
    </div>
  );
};

export default Profile;