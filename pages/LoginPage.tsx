
import React from 'react';
import { useAuth } from '../hooks/useAuth';
import { Role } from '../types';
import { Button } from '../components/common/Button';
import { Logo } from '../components/Logo';

const LoginPage: React.FC = () => {
  const { login } = useAuth();

  return (
    <div className="min-h-screen bg-base-bg flex flex-col justify-center items-center p-4">
        <div className="absolute top-8 left-8 bg-primary p-2 rounded-lg">
            <Logo />
        </div>
      <div className="max-w-md w-full bg-white p-8 rounded-xl shadow-lg text-center">
        <h1 className="text-3xl font-bold text-primary mb-2">Welcome Back!</h1>
        <p className="text-neutral mb-6">"Verified Portfolios. Smarter Education."</p>
        <p className="mb-4 font-semibold text-gray-700">Select a role to login:</p>
        <div className="space-y-4">
          <Button
            onClick={() => login(Role.STUDENT)}
            className="w-full"
            variant="primary"
          >
            Login as Student
          </Button>
          <Button
            onClick={() => login(Role.FACULTY)}
            className="w-full"
            variant="secondary"
          >
            Login as Faculty
          </Button>
          <Button
            onClick={() => login(Role.ADMIN)}
            className="w-full"
            variant="accent"
          >
            Login as Admin
          </Button>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
