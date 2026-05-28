import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { validateSession } from '../services/sessionService';

export default function JoinPage() {
  const { token } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const joinSession = async () => {
      try {
        const projectId = await validateSession(token);
        navigate(`/project/${projectId}`);
      } catch {
        setError('Invalid or expired share link');
        setLoading(false);
      }
    };
    joinSession();
  }, [token, navigate]);

  if (loading) {
    return <div className="join-loading">Joining project session...</div>;
  }

  return (
    <div className="join-error">
      <h2>Unable to Join</h2>
      <p>{error}</p>
      <button onClick={() => navigate('/dashboard')}>Go to Dashboard</button>
    </div>
  );
}