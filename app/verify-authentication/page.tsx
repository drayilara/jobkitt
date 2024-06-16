import React from 'react';
import AuthenticationLayout from '../layouts/AuthenticationLayout';
import VerifyAuthentication from '../components/auth/VerifyAuthentication';

const page = () => {
  return (
    <AuthenticationLayout>
      <VerifyAuthentication />
    </AuthenticationLayout>
  );
};

export default page;
