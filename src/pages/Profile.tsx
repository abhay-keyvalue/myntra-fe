import React, { useEffect, useState } from 'react';
import { User as UserIcon, Mail, Phone, Shield, Calendar } from 'lucide-react';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { authService } from '../services/auth.service';
import type { User } from '../types';

export const Profile: React.FC = () => {
  const [profile, setProfile] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    setIsLoading(true);
    try {
      const data = await authService.getProfile();
      setProfile(data);
    } catch (error) {
      console.error('Failed to load profile:', error);
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return <LoadingSpinner />;
  }

  if (!profile) {
    return (
      <div className="container">
        <div className="error-state">
          <p>Failed to load profile</p>
        </div>
      </div>
    );
  }

  return (
    <div className="profile-page">
      <div className="container">
        <h1>My Profile</h1>

        <div className="profile-card">
          <div className="profile-avatar">
            <UserIcon size={64} />
          </div>

          <div className="profile-info">
            <h2>{profile.firstName} {profile.lastName}</h2>
            
            <div className="profile-details">
              <div className="profile-detail-item">
                <Mail size={20} />
                <div>
                  <span className="detail-label">Email</span>
                  <span className="detail-value">{profile.email}</span>
                </div>
              </div>

              {profile.phone && (
                <div className="profile-detail-item">
                  <Phone size={20} />
                  <div>
                    <span className="detail-label">Phone</span>
                    <span className="detail-value">{profile.phone}</span>
                  </div>
                </div>
              )}

              <div className="profile-detail-item">
                <Shield size={20} />
                <div>
                  <span className="detail-label">Role</span>
                  <span className="detail-value">{profile.role}</span>
                </div>
              </div>

              <div className="profile-detail-item">
                <Calendar size={20} />
                <div>
                  <span className="detail-label">Member Since</span>
                  <span className="detail-value">
                    {new Date(profile.createdAt).toLocaleDateString('en-IN', {
                      day: 'numeric',
                      month: 'long',
                      year: 'numeric',
                    })}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
