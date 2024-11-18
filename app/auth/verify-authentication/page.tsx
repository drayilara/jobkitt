import React from 'react';
import AuthenticationLayout from '@/app/layouts/AuthenticationLayout';
import VerifyAuthentication from '@/app/components/auth/VerifyAuthentication';

const page = () => {
  return (
    <AuthenticationLayout>
      <VerifyAuthentication />
    </AuthenticationLayout>
  );
};

export default page;
