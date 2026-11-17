'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Upload, Download, Copy } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import { parseCsvToObjects } from '@/lib/csv';
import { EMPLOYEE_ROLE_IDS } from '@/lib/roles';
import { validateEmail } from '@/lib/validation';

const TEMPLATE_CSV = `name,email,department,designation,employmentType,joiningDate,hourlyRate,roles
Jane Doe,jane@example.com,Engineering,Developer,FULL_TIME,2026-01-15,500,DEVELOPMENT
John Smith,john@example.com,Sales,Sales Rep,FULL_TIME,2026-01-15,400,LEAD_GENERATION;SALES
`;

interface ParsedRow {
  name: string;
  email: string;
  department?: string;
  designation?: string;
  employmentType?: string;
  joiningDate: string;
  hourlyRate?: number;
  roles?: string[];
  _error?: string;
}

interface RowResult {
  email: string;
  ok: boolean;
  employeeCode?: string;
  password?: string;
  error?: string;
}

function validateRow(raw: Record<string, string>): ParsedRow {
  const row: ParsedRow = {
    name: raw.name || '',
    email: raw.email || '',
    department: raw.department || undefined,
    designation: raw.designation || undefined,
    employmentType: raw.employmentType || undefined,
    joiningDate: raw.joiningDate || '',
    hourlyRate: raw.hourlyRate ? Number(raw.hourlyRate) : undefined,
    roles: raw.roles ? raw.roles.split(';').map((r) => r.trim()).filter(Boolean) : undefined,
  };

  // Same rule the server enforces; a valid address is shown (and sent) tidied and lowercased.
  const emailCheck = validateEmail(row.email);
  if (emailCheck.ok) row.email = emailCheck.value;

  if (!row.name.trim()) row._error = 'Missing name';
  else if (!emailCheck.ok) row._error = 'Invalid email';
  else if (!row.joiningDate.trim()) row._error = 'Missing joining date';
  else if (row.roles?.some((r) => !EMPLOYEE_ROLE_IDS.includes(r as (typeof EMPLOYEE_ROLE_IDS)[number])))
    row._error = `Unknown role in "${raw.roles}"`;

  return row;
}

function downloadTemplate() {
  const blob = new Blob([TEMPLATE_CSV], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'employee-import-template.csv';
  a.click();
  URL.revokeObjectURL(url);
}

export default function ImportEmployeesPage() {
  const fileRef = useRef<HTMLInputElement>(null);
  const [rows, setRows] = useState<ParsedRow[]>([]);
  const [importing, setImporting] = useState(false);
  const [results, setResults] = useState<RowResult[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleFile = (file: File) => {
    setResults(null);
    setError(null);
    const reader = new FileReader();
    reader.onload = () => {
      const text = String(reader.result || '');
      const parsed = parseCsvToObjects(text).map(validateRow);
      if (parsed.length === 0) {
        setError('No rows found in this file.');
        return;
      }
      setRows(parsed);
    };
    reader.readAsText(file);
  };

  const validRows = rows.filter((r) => !r._error);
  const invalidCount = rows.length - validRows.length;

  const handleImport = async () => {
    if (validRows.length === 0) return;
    setImporting(true);
    setError(null);
    const res = await fetch('/api/admin/hr/employees/import', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        rows: validRows.map((r) => ({
          name: r.name,
          email: r.email,
          department: r.department,
          designation: r.designation,
          employmentType: r.employmentType,
          joiningDate: r.joiningDate,
          hourlyRate: r.hourlyRate,
          roles: r.roles,
        })),
      }),
    });
    const data = await res.json();
    setImporting(false);
    if (!data.ok) {
      setError(data.error || 'Import failed.');
      return;
    }
    setResults(data.results);
    setRows([]);
  };

  const handleCopyCredentials = async () => {
    if (!results) return;
    const text = results
      .filter((r) => r.ok)
      .map((r) => `${r.email}\t${r.employeeCode}\t${r.password}`)
      .join('\n');
    await navigator.clipboard.writeText(`Email\tEmployee Code\tPassword\n${text}`);
    toast.success('Credentials copied to clipboard.');
  };

  return (
    <div className="max-w-3xl space-y-6">
      <Link href="/admin/hr/employees" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="w-3.5 h-3.5" /> Back to Employees
      </Link>

      <div>
        <h1 className="text-2xl font-bold">Import Employees</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Upload a CSV to create multiple employees at once. Passwords are generated per row — copy them after import, they can&apos;t be shown again.
        </p>
      </div>

      <div className="rounded-xl border bg-background p-5 space-y-4">
        <button onClick={downloadTemplate} className="inline-flex items-center gap-1.5 text-sm text-vare-purple font-medium hover:underline">
          <Download className="w-3.5 h-3.5" /> Download CSV template
        </button>

        <div>
          <input
            ref={fileRef}
            type="file"
            accept=".csv,text/csv"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) handleFile(file);
              e.target.value = '';
            }}
          />
          <Button variant="outline" onClick={() => fileRef.current?.click()}>
            <Upload className="w-4 h-4 mr-2" /> Choose CSV file
          </Button>
        </div>

        {error && <p className="text-sm text-destructive">{error}</p>}
      </div>

      {rows.length > 0 && (
        <div className="rounded-xl border bg-background overflow-hidden">
          <div className="px-5 py-4 border-b flex items-center justify-between">
            <p className="text-sm font-semibold">
              {validRows.length} valid row{validRows.length === 1 ? '' : 's'}
              {invalidCount > 0 && <span className="text-destructive"> · {invalidCount} with errors (skipped)</span>}
            </p>
            <Button onClick={handleImport} disabled={importing || validRows.length === 0}>
              {importing ? 'Importing…' : `Import ${validRows.length}`}
            </Button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-muted/50 text-xs uppercase tracking-wide text-muted-foreground">
                <tr>
                  <th className="text-left px-4 py-2 font-semibold">Name</th>
                  <th className="text-left px-4 py-2 font-semibold">Email</th>
                  <th className="text-left px-4 py-2 font-semibold">Department</th>
                  <th className="text-left px-4 py-2 font-semibold">Joining Date</th>
                  <th className="text-left px-4 py-2 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {rows.map((r, i) => (
                  <tr key={i} className={r._error ? 'bg-destructive/5' : ''}>
                    <td className="px-4 py-2">{r.name || '—'}</td>
                    <td className="px-4 py-2">{r.email || '—'}</td>
                    <td className="px-4 py-2 text-muted-foreground">{r.department || '—'}</td>
                    <td className="px-4 py-2 text-muted-foreground">{r.joiningDate || '—'}</td>
                    <td className="px-4 py-2">
                      {r._error ? (
                        <span className="text-destructive text-xs">{r._error}</span>
                      ) : (
                        <span className="text-emerald-600 text-xs">Ready</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {results && (
        <div className="rounded-xl border bg-background overflow-hidden">
          <div className="px-5 py-4 border-b flex items-center justify-between">
            <p className="text-sm font-semibold">
              {results.filter((r) => r.ok).length} of {results.length} imported
            </p>
            <button onClick={handleCopyCredentials} className="inline-flex items-center gap-1.5 text-xs text-vare-purple font-medium hover:underline">
              <Copy className="w-3.5 h-3.5" /> Copy all credentials
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-muted/50 text-xs uppercase tracking-wide text-muted-foreground">
                <tr>
                  <th className="text-left px-4 py-2 font-semibold">Email</th>
                  <th className="text-left px-4 py-2 font-semibold">Employee Code</th>
                  <th className="text-left px-4 py-2 font-semibold">Password</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {results.map((r, i) => (
                  <tr key={i}>
                    <td className="px-4 py-2">{r.email}</td>
                    <td className="px-4 py-2 font-mono text-xs">{r.ok ? r.employeeCode : <span className="text-destructive">{r.error}</span>}</td>
                    <td className="px-4 py-2 font-mono text-xs">{r.password ?? '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="px-5 py-3 text-xs text-muted-foreground border-t">
            These passwords can&apos;t be retrieved again — copy them now and hand them to each employee out-of-band.
          </p>
        </div>
      )}
    </div>
  );
}
