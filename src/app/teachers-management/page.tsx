'use client';

import React, { useState, useEffect } from 'react';

// Define the Teacher type
interface Teacher {
  id: string;
  name: string;
  email: string;
  subject: string;
  role: 'Sub-user' | 'Admin' | 'Super Admin';
}

// Mock data to simulate fetching from a database
const mockTeachers: Teacher[] = [
  { id: '1', name: 'Dr. Jane Smith', email: 'jane.smith@edu.com', subject: 'Physics', role: 'Sub-user' },
  { id: '2', name: 'Mr. Alex Johnson', email: 'alex.j@edu.com', subject: 'Chemistry', role: 'Sub-user' },
  { id: '3', name: 'Ms. Emily Davis', email: 'emily.d@edu.com', subject: 'Mathematics', role: 'Admin' },
  { id: '4', name: 'Dr. John Lee', email: 'john.l@edu.com', subject: 'Biology', role: 'Sub-user' },
  { id: '5', name: 'Sarah Adams', email: 'sarah.a@edu.com', subject: 'Computer Science', role: 'Admin' },
  { id: '6', name: 'Michael Brown', email: 'michael.b@edu.com', subject: 'History', role: 'Sub-user' },
];

const TeacherManagementPage: React.FC = () => {
  // State for the list of teachers, search query, and the form data
  const [teachers, setTeachers] = useState<Teacher[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [newTeacher, setNewTeacher] = useState<Omit<Teacher, 'id'>>({
    name: '',
    email: '',
    subject: '',
    role: 'Sub-user',
  });
  const [isEditing, setIsEditing] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [teacherToDelete, setTeacherToDelete] = useState<string | null>(null);
  const [feedbackMessage, setFeedbackMessage] = useState<string>('');

  // Load mock data on component mount
  useEffect(() => {
    setTeachers(mockTeachers);
  }, []);

  // Filter teachers based on search query
  const filteredTeachers = teachers.filter(teacher =>
    teacher.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    teacher.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
    teacher.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Handle form input changes
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setNewTeacher(prevState => ({
      ...prevState,
      [name]: value,
    }));
  };

  // Handle form submission
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isEditing) {
      setTeachers(teachers.map(t => t.id === isEditing ? { ...t, ...newTeacher, id: t.id } : t));
      setFeedbackMessage('Teacher updated successfully!');
    } else {
      const newId = (teachers.length + 1).toString();
      const newTeacherWithId = { ...newTeacher, id: newId };
      setTeachers(prevTeachers => [...prevTeachers, newTeacherWithId]);
      setFeedbackMessage('Teacher added successfully!');
    }
    // Close modal and reset form
    setIsModalOpen(false);
    setIsEditing(null);
    setNewTeacher({ name: '', email: '', subject: '', role: 'Sub-user' });
    setTimeout(() => setFeedbackMessage(''), 3000);
  };

  // Function to open the edit modal
  const startEditing = (teacher: Teacher) => {
    setNewTeacher({
      name: teacher.name,
      email: teacher.email,
      subject: teacher.subject,
      role: teacher.role,
    });
    setIsEditing(teacher.id);
    setIsModalOpen(true);
  };

  // Function to initiate delete confirmation
  const initiateDelete = (id: string) => {
    setTeacherToDelete(id);
    setIsDeleteModalOpen(true);
  };

  // Function to delete a teacher after confirmation
  const deleteTeacher = () => {
    if (teacherToDelete) {
      setTeachers(teachers.filter(teacher => teacher.id !== teacherToDelete));
      setFeedbackMessage('Teacher deleted successfully!');
      setIsDeleteModalOpen(false);
      setTeacherToDelete(null);
      setTimeout(() => setFeedbackMessage(''), 3000);
    }
  };

  return (
    <div className="min-h-screen bg-sky-50 text-gray-800 p-4 font-sans flex flex-col items-center">
      
      {/* Page Header */}
      <header className="w-full max-w-7xl mb-6 text-center">
        <h1 className="text-4xl font-bold text-blue-800 mb-2">Teacher Management</h1>
        <p className="text-xl text-sky-600">Centralized control over academic content and user roles.</p>
      </header>

      {/* Main Content Area */}
      <main className="w-full max-w-7xl flex flex-col gap-6">
        
        {/* Top Control Bar */}
        <div className="flex flex-col sm:flex-row justify-between items-center p-4 bg-white rounded-lg shadow-lg border border-sky-200">
          <div className="relative w-full sm:w-2/3 mb-4 sm:mb-0">
            <input
              type="text"
              placeholder="Search by name, email, or subject..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 pr-4 py-2 rounded-lg w-full border-sky-300 focus:border-blue-500 focus:ring-blue-500 transition-shadow duration-200"
            />
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <svg className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </div>
          <button
            onClick={() => {
              setIsModalOpen(true);
              setIsEditing(null);
            }}
            className="w-full sm:w-auto p-3 bg-blue-500 text-white font-semibold rounded-lg shadow hover:bg-blue-600 transition-all duration-200 ease-in-out"
          >
            <span className="flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
              </svg>
              Add New Teacher
            </span>
          </button>
        </div>

        {/* Feedback Message */}
        {feedbackMessage && (
          <div className="w-full max-w-7xl p-3 bg-green-200 text-green-800 rounded-lg text-center font-medium shadow transition-all duration-300 transform scale-100 animate-fadeInOut">
            {feedbackMessage}
          </div>
        )}

        {/* Teacher Cards */}
        <section className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTeachers.length > 0 ? (
            filteredTeachers.map((teacher) => (
              <div key={teacher.id} className="bg-white p-6 rounded-lg shadow-lg border border-sky-200 hover:shadow-xl transition-shadow duration-300">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-xl font-bold text-blue-700">{teacher.name}</h3>
                  <span className={`text-xs font-semibold px-2 py-1 rounded-full ${teacher.role === 'Super Admin' ? 'bg-indigo-200 text-indigo-700' : teacher.role === 'Admin' ? 'bg-blue-200 text-blue-700' : 'bg-sky-200 text-sky-700'}`}>
                    {teacher.role}
                  </span>
                </div>
                <p className="text-sm text-gray-500 mb-2">
                  <span className="font-medium text-gray-700">Email:</span> {teacher.email}
                </p>
                <p className="text-sm text-gray-500 mb-4">
                  <span className="font-medium text-gray-700">Subject:</span> {teacher.subject}
                </p>
                <div className="flex justify-end gap-3">
                  <button
                    onClick={() => startEditing(teacher)}
                    className="p-2 text-blue-600 hover:text-blue-900 transition-colors duration-150"
                    title="Edit"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                    </svg>
                  </button>
                  <button
                    onClick={() => initiateDelete(teacher.id)}
                    className="p-2 text-red-600 hover:text-red-900 transition-colors duration-150"
                    title="Delete"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.035 21H7.965a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="sm:col-span-2 lg:col-span-3 text-center py-10 text-gray-500">
              <p>No teachers found. Try adjusting your search or add a new teacher.</p>
            </div>
          )}
        </section>

        {/* Add/Edit Teacher Modal */}
        {isModalOpen && (
          <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full flex items-center justify-center">
            <div className="relative p-6 bg-white rounded-lg shadow-xl w-full max-w-md mx-auto transform transition-all duration-300 scale-100 animate-scaleIn">
              <h3 className="text-2xl font-semibold mb-4 text-blue-700">{isEditing ? 'Edit Teacher' : 'Add New Teacher'}</h3>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700">Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={newTeacher.name}
                    onChange={handleInputChange}
                    required
                    className="mt-1 block w-full rounded-md border-sky-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={newTeacher.email}
                    onChange={handleInputChange}
                    required
                    className="mt-1 block w-full rounded-md border-sky-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-gray-700">Subject</label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={newTeacher.subject}
                    onChange={handleInputChange}
                    required
                    className="mt-1 block w-full rounded-md border-sky-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label htmlFor="role" className="block text-sm font-medium text-gray-700">Role</label>
                  <select
                    id="role"
                    name="role"
                    value={newTeacher.role}
                    onChange={handleInputChange}
                    className="mt-1 block w-full rounded-md border-sky-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                  >
                    <option value="Sub-user">Sub-user</option>
                    <option value="Admin">Admin</option>
                    <option value="Super Admin">Super Admin</option>
                  </select>
                </div>
                <div className="flex justify-end gap-4 mt-4">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="p-2 text-gray-600 hover:text-gray-900 transition-colors duration-150"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="p-3 bg-blue-500 text-white font-semibold rounded-lg shadow hover:bg-blue-600 transition-all duration-200 ease-in-out"
                  >
                    {isEditing ? 'Update Teacher' : 'Add Teacher'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Delete Confirmation Modal */}
        {isDeleteModalOpen && (
          <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full flex items-center justify-center">
            <div className="relative p-6 bg-white rounded-lg shadow-xl w-full max-w-sm mx-auto transform transition-all duration-300 scale-100 animate-scaleIn">
              <h3 className="text-xl font-semibold mb-2 text-red-700">Confirm Deletion</h3>
              <p className="text-gray-600 mb-4">Are you sure you want to delete this teacher? This action cannot be undone.</p>
              <div className="flex justify-end gap-4">
                <button
                  onClick={() => setIsDeleteModalOpen(false)}
                  className="p-2 text-gray-600 hover:text-gray-900 transition-colors duration-150"
                >
                  Cancel
                </button>
                <button
                  onClick={deleteTeacher}
                  className="p-3 bg-red-500 text-white font-semibold rounded-lg shadow hover:bg-red-600 transition-all duration-200 ease-in-out"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        )}

      </main>
    </div>
  );
};

export default TeacherManagementPage;
