import React, { useState, useEffect, useCallback } from 'react';
import Auth from './components/Auth';
import Dashboard from './components/Dashboard';
import AssignmentView from './components/AssignmentView';
import { Assignment, AppState } from './types';

// Constants for LocalStorage
const AUTH_KEY = 'aiou_auth_state';
const DATA_KEY = 'aiou_assignments_data';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>(AppState.AUTH);
  const [assignments, setAssignments] = useState<Assignment[]>([]);
  const [currentAssignment, setCurrentAssignment] = useState<Assignment | null>(null);
  const [isAutoPrint, setIsAutoPrint] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  // Initial Load with Sanitization
  useEffect(() => {
    const storedAuth = localStorage.getItem(AUTH_KEY);
    const storedData = localStorage.getItem(DATA_KEY);

    if (storedAuth === 'true') {
      setAppState(AppState.DASHBOARD);
    }

    if (storedData) {
      try {
        const parsed = JSON.parse(storedData);
        if (Array.isArray(parsed)) {
           // Sanitize data to ensure all text fields are strings
           // This prevents "Error #31: Objects are not valid as a React child"
           const safeAssignments = parsed.map((a: any) => ({
             ...a,
             number: String(a.number || ''),
             name: String(a.name || ''),
             courseName: String(a.courseName || ''),
             courseCode: String(a.courseCode || ''),
             studentName: String(a.studentName || ''),
             studentId: String(a.studentId || ''),
             semester: String(a.semester || ''),
             universityName: String(a.universityName || 'Allama Iqbal Open University'),
             submissionDate: String(a.submissionDate || ''),
             marksObtained: String(a.marksObtained || ''),
             teacherName: String(a.teacherName || ''),
             subject: String(a.subject || ''),
           }));
           setAssignments(safeAssignments);
        }
      } catch (e) {
        console.error("Failed to load data", e);
        // If data is critically corrupt, we might need to reset it, 
        // but for now let's just init empty to be safe.
      }
    }
    setIsLoaded(true);
  }, []);

  // Persist Assignments whenever they change
  useEffect(() => {
    if (isLoaded) { 
       localStorage.setItem(DATA_KEY, JSON.stringify(assignments));
    }
  }, [assignments, isLoaded]);

  const handleLogin = (success: boolean) => {
    if (success) {
      localStorage.setItem(AUTH_KEY, 'true');
      setAppState(AppState.DASHBOARD);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem(AUTH_KEY);
    setAppState(AppState.AUTH);
  };

  const handleCreateAssignment = (data: Omit<Assignment, 'id' | 'createdAt'>) => {
    const newAssignment: Assignment = {
      ...data,
      id: crypto.randomUUID(),
      createdAt: Date.now(),
      pagesContent: [],
    };
    const updated = [newAssignment, ...assignments];
    setAssignments(updated);
  };

  const handleDeleteAssignment = (id: string) => {
    if (window.confirm('Are you sure you want to delete this assignment?')) {
        const updated = assignments.filter(a => a.id !== id);
        setAssignments(updated);
    }
  };

  // CRITICAL: Wrapped in useCallback to ensure stability
  const handleUpdateAssignment = useCallback((updatedAssignment: Assignment) => {
    setAssignments(prev => prev.map(a => 
      a.id === updatedAssignment.id ? updatedAssignment : a
    ));
    setCurrentAssignment(updatedAssignment);
  }, []);

  const handleSelectAssignment = (assignment: Assignment, autoPrint = false) => {
    setCurrentAssignment(assignment);
    setIsAutoPrint(autoPrint);
    setAppState(AppState.VIEW_ASSIGNMENT);
  };

  // CRITICAL: Wrapped in useCallback to prevent effect cleanup in AssignmentView
  const handleBackToDashboard = useCallback(() => {
    setCurrentAssignment(null);
    setIsAutoPrint(false);
    setAppState(AppState.DASHBOARD);
  }, []);

  return (
    <div>
      {appState === AppState.AUTH && (
        <Auth onLogin={handleLogin} />
      )}

      {appState === AppState.DASHBOARD && (
        <Dashboard 
          assignments={assignments}
          onCreate={handleCreateAssignment}
          onSelect={handleSelectAssignment}
          onDelete={handleDeleteAssignment}
          onLogout={handleLogout}
        />
      )}

      {appState === AppState.VIEW_ASSIGNMENT && currentAssignment && (
        <AssignmentView 
          assignment={currentAssignment} 
          onBack={handleBackToDashboard} 
          autoPrint={isAutoPrint}
          onUpdate={handleUpdateAssignment}
        />
      )}
    </div>
  );
};

export default App;