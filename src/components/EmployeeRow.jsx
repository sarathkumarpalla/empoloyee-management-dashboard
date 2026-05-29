import React from 'react';
import { Trash2, MapPin, Briefcase } from 'lucide-react';
import { formatSalary } from '../utils/formatSalary';

function EmployeeRow({ employee, onDelete }) {
  const getPositionBadgeClass = (position) => {
    const pos = position.toLowerCase();
    if (pos.includes('developer')) {
      return 'bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 border-blue-100 dark:border-blue-900/30';
    }
    if (pos.includes('designer')) {
      return 'bg-purple-50 dark:bg-purple-950/40 text-purple-600 dark:text-purple-400 border-purple-100 dark:border-purple-900/30';
    }
    if (pos.includes('manager')) {
      return 'bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 border-indigo-100 dark:border-indigo-900/30';
    }
    return 'bg-slate-50 dark:bg-slate-900 text-slate-650 dark:text-slate-400 border-slate-200/50 dark:border-slate-800';
  };

  return (
    <tr className="border-b border-slate-100 dark:border-slate-800/80 hover:bg-slate-50/50 dark:hover:bg-slate-900/30 transition-colors">
      <td className="px-6 py-4">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center font-bold text-slate-650 dark:text-slate-350">
            {employee.name.charAt(0)}
          </div>
          <div>
            <div className="font-semibold text-slate-800 dark:text-slate-100">{employee.name}</div>
            <div className="text-xs text-slate-400 dark:text-slate-550">{employee.email || `${employee.name.toLowerCase().replace(' ', '.')}@company.com`}</div>
          </div>
        </div>
      </td>
      <td className="px-6 py-4">
        <span className={`inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-0.5 rounded-full border ${getPositionBadgeClass(employee.position)}`}>
          <Briefcase className="w-3.5 h-3.5" />
          {employee.position}
        </span>
      </td>
      <td className="px-6 py-4 font-medium text-slate-700 dark:text-slate-300">
        {formatSalary(employee.salary)}
      </td>
      <td className="px-6 py-4">
        <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 dark:text-slate-400">
          <MapPin className="w-3.5 h-3.5 text-slate-400" />
          {employee.location}
        </span>
      </td>
      <td className="px-6 py-4">
        <button
          type="button"
          onClick={() => onDelete(employee)}
          className="p-1.5 text-slate-400 hover:text-red-500 dark:hover:text-red-400 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800/50 transition-colors cursor-pointer"
          title={`Delete ${employee.name}`}
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </td>
    </tr>
  );
}

export default EmployeeRow;
