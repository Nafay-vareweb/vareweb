'use client';

import EmployeeForm from '@/components/admin/EmployeeForm';

export default function NewEmployeePage() {
  return (
    <EmployeeForm
      initial={{
        name: '',
        email: '',
        password: '',
        phone: '',
        dateOfBirth: '',
        gender: '',
        address: '',
        profileImage: '',
        department: '',
        designation: '',
        employmentType: 'FULL_TIME',
        status: 'ACTIVE',
        joiningDate: '',
        emergencyContactName: '',
        emergencyContactPhone: '',
        hourlyRate: '',
        salaryType: 'HOURLY',
        fixedSalary: '',
        shiftStartHour: '',
        roles: [],
      }}
    />
  );
}
