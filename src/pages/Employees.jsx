import React, { useState } from 'react';
import EmployeeTable from '../components/EmployeeTable';
import { Search, Plus, Filter, X } from 'lucide-react';

function Employees({ onDeleteClick }) {
  const [ employees, setEmployees] = useState([])
  const [searchQuery, setSearchQuery] = useState('');
  const [positionFilter, setPositionFilter] = useState('All');
  const [locationFilter, setLocationFilter] = useState('All');
  const [showAddForm, setShowAddForm] = useState(false);
  const [formError, setFormError] = useState('');

  // Form states
  const [formData, setFormData] = useState({
    name: '',
    position: 'Developer',
    salary: '',
    location: 'Austin',
    email: '',
  });

  // Calculate distinct positions and locations for filters
  const positions = ['All', ...new Set(employees.map((e) => e.position))];
  const locations = ['All', ...new Set(employees.map((e) => e.location))];

  // Filtering Logic
  const filteredEmployees = employees.filter((employee) => {
    const matchesSearch =
      employee.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      employee.position.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (employee.email && employee.email.toLowerCase().includes(searchQuery.toLowerCase()));
    
    const matchesPosition = positionFilter === 'All' || employee.position === positionFilter;
    const matchesLocation = locationFilter === 'All' || employee.location === locationFilter;

    return matchesSearch && matchesPosition && matchesLocation;
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    setFormError('');

    const { name, position, salary, location, email } = formData;

    if (!name.trim()) {
      setFormError('Name field is required');
      return;
    }
    if (!salary || Number.isNaN(Number(salary)) || Number(salary) <= 0) {
      setFormError('Please enter a valid positive salary number');
      return;
    }

    const emailValue = email.trim() || `${name.toLowerCase().replace(/\s+/g, '.')}@company.com`;

    const newEmp = {
      id: Date.now(),
      name: name.trim(),
      position,
      salary: Number(salary),
      location,
      email: emailValue,
      joined: new Date().toISOString().split('T')[0],
    };

    setEmployees((prev) => [...prev, newEmp]);
    setShowAddForm(false);
    setFormData({
      name: '',
      position: 'Developer',
      salary: '',
      location: 'Austin',
      email: '',
    });
  };

  return (
    <main className="space-y-6 animate-page-enter">
      {/* Page Heading & Add Button */}
      <section className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-800 dark:text-slate-100">
            Employee Directory
          </h1>
          <p className="text-xs text-slate-450 dark:text-slate-500 mt-1">
            Displaying {filteredEmployees.length} of {employees.length} records.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowAddForm(true)}
          className="inline-flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm px-4 py-2.5 rounded-xl shadow-md shadow-indigo-600/10 hover:shadow-indigo-600/20 transition-all cursor-pointer grow-0 shrink-0"
        >
          <Plus className="w-4.5 h-4.5" />
          Add Employee
        </button>
      </section>

      {/* Filters Dashboard Panel */}
      <section className="p-4 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850/80 rounded-2xl shadow-sm flex flex-col md:flex-row gap-4 items-center">
        {/* Search Input */}
        <div className="w-full md:flex-1 relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search by name, role, email..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 text-sm bg-slate-50 dark:bg-slate-950 border border-slate-200/50 dark:border-slate-800/80 focus:border-indigo-500 dark:focus:border-indigo-500/50 outline-none rounded-xl text-slate-800 dark:text-slate-200 placeholder-slate-400 dark:placeholder-slate-600 transition-colors"
          />
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
          {/* Position Selector */}
          <div className="flex items-center gap-2 text-xs w-full sm:w-auto">
            <span className="text-slate-400 font-medium whitespace-nowrap">Role:</span>
            <select
              value={positionFilter}
              onChange={(e) => setPositionFilter(e.target.value)}
              className="px-2.5 py-1.5 bg-slate-50 dark:bg-slate-950 border border-slate-200/50 dark:border-slate-800/80 rounded-xl text-slate-700 dark:text-slate-350 outline-none text-xs font-semibold focus:border-indigo-500 transition-colors w-full sm:w-auto"
            >
              {positions.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>
          </div>

          {/* Location Selector */}
          <div className="flex items-center gap-2 text-xs w-full sm:w-auto">
            <span className="text-slate-400 font-medium whitespace-nowrap">Location:</span>
            <select
              value={locationFilter}
              onChange={(e) => setLocationFilter(e.target.value)}
              className="px-2.5 py-1.5 bg-slate-50 dark:bg-slate-950 border border-slate-200/50 dark:border-slate-800/80 rounded-xl text-slate-700 dark:text-slate-350 outline-none text-xs font-semibold focus:border-indigo-500 transition-colors w-full sm:w-auto"
            >
              {locations.map((l) => (
                <option key={l} value={l}>
                  {l}
                </option>
              ))}
            </select>
          </div>
        </div>
      </section>

      {/* Table Element */}
      <EmployeeTable employees={filteredEmployees} onDelete={onDeleteClick} />

      {/* Add Employee Form Modal */}
      {showAddForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/40 backdrop-blur-sm animate-backdrop-fade">
          <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl w-full max-w-md p-6 shadow-xl relative animate-modal-scale">
            
            {/* Modal Header */}
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-bold text-slate-850 dark:text-slate-100">
                New Employee Entry
              </h3>
              <button
                type="button"
                onClick={() => setShowAddForm(false)}
                className="p-1 text-slate-400 hover:text-slate-650 dark:hover:text-slate-200 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Error Message */}
            {formError && (
              <div className="mb-4 p-3 bg-red-50 dark:bg-red-950/20 text-red-500 border border-red-100/20 dark:border-red-900/30 text-xs font-semibold rounded-xl">
                {formError}
              </div>
            )}

            <form onSubmit={handleFormSubmit} className="space-y-5">
              <div className="form-group">
                <input
                  type="text"
                  name="name"
                  id="name"
                  placeholder=" "
                  value={formData.name}
                  onChange={handleInputChange}
                  className="floating-input"
                  required
                />
                <label htmlFor="name" className="floating-label">Full Name</label>
              </div>

              <div className="form-group">
                <input
                  type="email"
                  name="email"
                  id="email"
                  placeholder=" "
                  value={formData.email}
                  onChange={handleInputChange}
                  className="floating-input"
                />
                <label htmlFor="email" className="floating-label">Email Address (Optional)</label>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-400">Position / Role</label>
                  <select
                    name="position"
                    value={formData.position}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 text-sm bg-slate-50 dark:bg-slate-950 border border-slate-200/50 dark:border-slate-800/80 rounded-xl text-slate-700 dark:text-slate-350 outline-none focus:border-indigo-500 transition-colors"
                  >
                    <option value="Developer">Developer</option>
                    <option value="Designer">Designer</option>
                    <option value="Product Manager">Product Manager</option>
                    <option value="HR Manager">HR Manager</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-400">Office Location</label>
                  <select
                    name="location"
                    value={formData.location}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 text-sm bg-slate-50 dark:bg-slate-950 border border-slate-200/50 dark:border-slate-800/80 rounded-xl text-slate-700 dark:text-slate-350 outline-none focus:border-indigo-500 transition-colors"
                  >
                    <option value="Austin">Austin</option>
                    <option value="Seattle">Seattle</option>
                    <option value="Boston">Boston</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <input
                  type="number"
                  name="salary"
                  id="salary"
                  placeholder=" "
                  value={formData.salary}
                  onChange={handleInputChange}
                  className="floating-input"
                  required
                />
                <label htmlFor="salary" className="floating-label">Annual Salary (USD)</label>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-800/80">
                <button
                  type="button"
                  onClick={() => setShowAddForm(false)}
                  className="px-4 py-2 text-sm font-semibold text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-sm font-semibold bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl shadow-md shadow-indigo-600/10 hover:shadow-indigo-600/20 transition-all cursor-pointer"
                >
                  Save Employee
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </main>
  );
}

export default Employees;
