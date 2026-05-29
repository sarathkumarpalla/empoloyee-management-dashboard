import React from 'react';
import EmployeeRow from './EmployeeRow';

function EmployeeTable({ employees, onDelete }) {
  if (employees.length === 0) {
    return (
      <div className="text-center py-12 border border-dashed border-slate-200 dark:border-slate-800 rounded-2xl bg-white/40 dark:bg-slate-900/10">
        <p className="text-slate-400 dark:text-slate-500 font-medium">No employee records found.</p>
      </div>
    );
  }

  return (
    <div className="w-full overflow-hidden border border-slate-100 dark:border-slate-800/80 rounded-2xl bg-white/50 dark:bg-slate-900/30 shadow-sm backdrop-blur-md">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50/50 dark:bg-slate-900/50 border-b border-slate-100 dark:border-slate-800/80 text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
              <th className="px-6 py-4">Employee</th>
              <th className="px-6 py-4">Role</th>
              <th className="px-6 py-4">Salary</th>
              <th className="px-6 py-4">Location</th>
              <th className="px-6 py-4">Actions</th>
            </tr>
          </thead>
          <tbody>
            {employees.map((employee) => (
              <EmployeeRow key={employee.id} employee={employee} onDelete={onDelete} />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default EmployeeTable;
