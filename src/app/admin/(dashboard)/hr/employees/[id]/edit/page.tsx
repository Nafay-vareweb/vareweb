'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import EmployeeForm, { type EmployeeFormValue } from '@/components/admin/EmployeeForm';

export default function EditEmployeePage() {
  const params = useParams<{ id: string }>();
  const [value, setValue] = useState<EmployeeFormValue | null>(null);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    fetch(`/api/admin/hr/employees/${params.id}`)
      .then(async (res) => {
        const data = await res.json();
        if (!data.ok) {
          setNotFound(true);
          return;
        }
        const e = data.employee;
        setValue({
          id: e.id,
          employeeCode: e.employeeCode,
          name: e.name,
          email: e.email,
          password: '',
          phone: e.phone ?? '',
          dateOfBirth: e.dateOfBirth ? e.dateOfBirth.slice(0, 10) : '',
          gender: e.gender ?? '',
          address: e.address ?? '',
          profileImage: e.profileImage ?? '',
          department: e.department ?? '',
          designation: e.designation ?? '',
          employmentType: e.employmentType,
          status: e.status,
          joiningDate: e.joiningDate ? e.joiningDate.slice(0, 10) : '',
          emergencyContactName: e.emergencyContactName ?? '',
          emergencyContactPhone: e.emergencyContactPhone ?? '',
          hourlyRate: e.hourlyRate ?? '',
          salaryType: e.salaryType ?? 'HOURLY',
          fixedSalary: e.fixedSalary ?? '',
          shiftStartHour: e.shiftStartHour !== null && e.shiftStartHour !== undefined ? String(e.shiftStartHour) : '',
          roles: Array.isArray(e.roles) ? e.roles : [],
        });
      })
      .catch(() => setNotFound(true));
  }, [params.id]);

  if (notFound) return <p className="text-sm text-muted-foreground">Employee not found.</p>;
  if (!value) return <p className="text-sm text-muted-foreground">Loading…</p>;
  return <EmployeeForm initial={value} />;
}
