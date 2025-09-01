
import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/common/Button';

const NotFoundPage: React.FC = () => {
  return (
    <div className="text-center py-20">
      <h1 className="text-6xl font-bold text-primary">404</h1>
      <p className="text-2xl font-semibold text-neutral mt-4">Page Not Found</p>
      <p className="text-gray-500 mt-2">Sorry, the page you are looking for does not exist.</p>
      <Link to="/">
        <Button className="mt-6">Go to Homepage</Button>
      </Link>
    </div>
  );
};

export default NotFoundPage;
