import React, { useEffect, useRef, useState, useCallback } from 'react';
import { Assignment } from '../types';
import { CoverPage, ContentPage } from './PageLayouts';
import { ArrowLeft, PlusCircle, CheckCircle2, Type, Save } from 'lucide-react';

interface AssignmentViewProps {
  assignment: Assignment;
  onBack: () => void;
  autoPrint?: boolean;
  onUpdate: (assignment: Assignment) => void;
}

// Helper to render default content for Page 2
const getPage2DefaultContent = (assignment: Assignment) => `
  <div class="text-center mb-6">
    <h2 class="text-2xl font-bold text-black">
      Course: ${assignment.courseName} (${assignment.courseCode})
    </h2>
    <div class="mt-2 font-bold text-xl text-black">
       Assignment: ${assignment.number}
    </div>
  </div>
  <div class="mb-6 mt-4">
    <p class="font-bold text-lg text-indigo-900 underline decoration-indigo-900 decoration-2 underline-offset-4 leading-relaxed" style="color: #312e81; text-decoration: underline; text-decoration-color: #312e81; font-weight: 700; font-size: 1.125rem; line-height: 1.625;">
      Q. 1 Define expository writing and explain its importance in academic
      and professional contexts. Illustrate your answer with examples of
      how expository writing is applied in different fields such as
      journalism, education, or business.
    </p>
  </div>
  <div>
      <h3 class="font-semibold text-lg mb-2 text-black">What is Expository Writing?</h3>
      <p class="text-justify text-black leading-[2rem] text-base">
      Expository writing is a type of writing that aims to explain, describe, or define a specific topic or concept. Its primary purpose is to inform, educate, or instruct the reader about a particular subject, providing them with new knowledge, insights, or understanding. Expository writing is characterized by its clarity, concision, and organization, making it an essential tool for effective communication in various contexts.
      </p>
      <h3 class="font-semibold text-lg mt-8 mb-2 text-black">Importance of Expository Writing in Academic Contexts</h3>
      <p class="text-justify text-black leading-[2rem] text-base">
      In academic settings, expository writing plays a vital role in assessing students' understanding and knowledge of various subjects. It helps students develop critical thinking, research, and communication skills.
      </p>
  </div>
`;

// Helper to render default content for Page 3
const getPage3DefaultContent = () => `
  <p class="text-black text-justify mb-4">
      students develop critical thinking, research, and communication skills, which are essential for academic success. Expository writing is used in essays, research papers, and exams to demonstrate students' mastery of course material and their ability to articulate their thoughts and ideas clearly.
  </p>
  
  <h3 class="font-semibold text-black mb-2 mt-6">Importance of Expository Writing in Professional Contexts</h3>
  <p class="text-black text-justify mb-4">
      In professional settings, expository writing is crucial for effective communication, decision-making, and problem-solving. It is used in reports, proposals, memos, and other business documents to convey complex information, analyze data, and provide recommendations.
  </p>
  <p class="text-black mb-2">Expository writing helps professionals to:</p>
  <ul class="list-none space-y-4 mt-4">
      <li class="flex items-start">
      <span class="mr-2">-</span>
      <span>Inform stakeholders about company policies, procedures, and performance</span>
      </li>
      <li class="flex items-start">
      <span class="mr-2">-</span>
      <span>Provide clear instructions and guidelines for employees, customers, or clients</span>
      </li>
      <li class="flex items-start">
      <span class="mr-2">-</span>
      <span>Analyze market trends, customer needs, and competitor activity</span>
      </li>
      <li class="flex items-start">
      <span class="mr-2">-</span>
      <span>Develop and implement effective marketing strategies</span>
      </li>
      <li class="flex items-start">
      <span class="mr-2">-</span>
      <span>Communicate technical information to non-technical audiences</span>
      </li>
  </ul>
`;

const AssignmentView: React.FC<AssignmentViewProps> = ({ assignment, onBack, autoPrint = false, onUpdate }) => {
  
  const [isSaving, setIsSaving] = useState(false);
  const [wordCount, setWordCount] = useState(0);
  const [totalPages, setTotalPages] = useState(assignment.totalPages);
  
  const [coverData, setCoverData] = useState({
      universityName: (assignment as any).universityName || 'Allama Iqbal Open University',
      studentName: assignment.studentName || '',
      studentId: assignment.studentId || '',
      semester: assignment.semester || 'Spring 2025',
      courseName: assignment.courseName || '',
      courseCode: assignment.courseCode || '',
  });
  
  const contentRefs = useRef<Map<number, HTMLDivElement>>(new Map());
  const hasPrintedRef = useRef(false);

  useEffect(() => {
    setTotalPages(assignment.totalPages);
  }, [assignment.totalPages]);

  const handleCoverUpdate = (field: string, value: string) => {
      setCoverData(prev => ({ ...prev, [field]: value }));
  };

  const getInitialContent = (pageIdx: number) => {
    if (assignment.pagesContent && assignment.pagesContent[pageIdx] !== undefined) {
      return assignment.pagesContent[pageIdx];
    }
    if (pageIdx === 2) return getPage2DefaultContent(assignment);
    if (pageIdx === 3) return getPage3DefaultContent();
    return ""; 
  };

  // --- RELIABLE AUTO PRINT ---
  // Simple 1s delay then print. No fancy loading UI that blocks.
  useEffect(() => {
    if (autoPrint && !hasPrintedRef.current) {
      hasPrintedRef.current = true;
      const timer = setTimeout(() => {
        window.print();
        // Stay on page after print
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [autoPrint]);

  // --- AUTO PAGINATION LOGIC ---
  const redistributeContent = useCallback((startPageIdx: number) => {
    let currentIdx = startPageIdx;
    
    while (currentIdx <= totalPages + 1 && currentIdx < 200) {
      const el = contentRefs.current.get(currentIdx);
      if (!el) break;

      if (el.scrollHeight > el.clientHeight + 5) {
        let nextIdx = currentIdx + 1;
        if (nextIdx > totalPages) {
           setTotalPages(prev => prev + 1);
           break; 
        }
        const nodesToMove: Node[] = [];
        while (el.scrollHeight > el.clientHeight + 5 && el.lastChild) {
            const lastNode = el.lastChild;
            el.removeChild(lastNode);
            nodesToMove.unshift(lastNode);
        }
        const nextEl = contentRefs.current.get(nextIdx);
        if (nextEl) {
            if (nextEl.firstChild) {
                nodesToMove.forEach(node => nextEl.insertBefore(node, nextEl.firstChild));
            } else {
                nodesToMove.forEach(node => nextEl.appendChild(node));
            }
            currentIdx++; 
        } else {
             break;
        }
      } else {
        break;
      }
    }
  }, [totalPages]);

  const handleManualSave = useCallback(() => {
    setIsSaving(true);
    const newPagesContent: string[] = [];
    let totalWords = 0;
    const keys = Array.from(contentRefs.current.keys()) as number[];
    const maxPage = Math.max(totalPages, ...keys);

    for (let i = 2; i <= maxPage; i++) {
      const el = contentRefs.current.get(i);
      if (el) {
        newPagesContent[i] = el.innerHTML;
        const text = el.innerText || "";
        totalWords += text.trim().split(/\s+/).filter(w => w.length > 0).length;
      } else {
        if (assignment.pagesContent && assignment.pagesContent[i]) {
            newPagesContent[i] = assignment.pagesContent[i];
        }
      }
    }
    setWordCount(totalWords);
    
    const updatedAssignment = { 
        ...assignment, 
        ...coverData,
        totalPages: maxPage, 
        pagesContent: newPagesContent 
    };
    
    onUpdate(updatedAssignment);
    setTimeout(() => {
        setIsSaving(false);
    }, 500);
  }, [assignment, coverData, onUpdate, totalPages]);

  useEffect(() => {
    let totalWords = 0;
    for (let i = 2; i <= assignment.totalPages; i++) {
        const content = getInitialContent(i);
        const div = document.createElement('div');
        div.innerHTML = content;
        const text = div.innerText || "";
        totalWords += text.trim().split(/\s+/).filter(w => w.length > 0).length;
    }
    setWordCount(totalWords);
  }, []);

  const handleContentInput = (pageIdx: number) => {
    redistributeContent(pageIdx);
  };

  const handlePaste = (e: React.ClipboardEvent, pageIdx: number) => {
    e.preventDefault();
    const text = e.clipboardData.getData('text/plain');
    document.execCommand('insertText', false, text);
    redistributeContent(pageIdx);
  };

  const handleAddQuestion = () => {
    const selection = window.getSelection();
    if (!selection || selection.rangeCount === 0) {
      alert("Please click on a page line where you want to add the question first.");
      return;
    }

    const qNum = prompt("Enter Question Number (e.g. 2):");
    if (!qNum) return;
    
    const qText = prompt("Enter Question Text:");
    if (!qText) return;

    const htmlString = `
      <div class="mb-6 mt-4">
        <p class="font-bold text-lg text-indigo-900 underline decoration-indigo-900 decoration-2 underline-offset-4 leading-relaxed" style="color: #312e81; text-decoration: underline; text-decoration-color: #312e81; font-weight: 700; font-size: 1.125rem; line-height: 1.625;">
          Q. ${qNum} ${qText}
        </p>
      </div>
      <p>&nbsp;</p>
    `;

    const range = selection.getRangeAt(0);
    range.deleteContents();
    const el = document.createElement("div");
    el.innerHTML = htmlString;
    const frag = document.createDocumentFragment();
    let node, lastNode;
    while ((node = el.firstChild)) {
      lastNode = frag.appendChild(node);
    }
    range.insertNode(frag);

    if (lastNode) {
      range.setStartAfter(lastNode);
      range.collapse(true);
      selection.removeAllRanges();
      selection.addRange(range);
    }
    
    handleManualSave();
  };

  const pages = [];

  pages.push(
    <CoverPage 
      key="cover"
      assignmentNumber={assignment.number}
      universityName={coverData.universityName}
      studentName={coverData.studentName}
      studentId={coverData.studentId}
      courseName={coverData.courseName}
      courseCode={coverData.courseCode}
      semester={coverData.semester}
      totalPages={totalPages}
      coverData={coverData}
      onUpdate={handleCoverUpdate}
    />
  );

  for (let i = 2; i <= totalPages; i++) {
    pages.push(
      <div key={`page-wrapper-${i}`} className="relative group">
        <ContentPage 
            pageNum={i}
            totalPages={totalPages}
            assignmentNumber={assignment.number}
        >
            <div 
            ref={(el) => {
                if (el) contentRefs.current.set(i, el);
                else contentRefs.current.delete(i);
            }}
            className="text-base leading-[2.2rem] text-black min-h-full w-full max-w-full outline-none break-words whitespace-pre-wrap overflow-hidden text-justify" 
            contentEditable 
            suppressContentEditableWarning
            onInput={() => handleContentInput(i)}
            onPaste={(e) => handlePaste(e, i)}
            dangerouslySetInnerHTML={{ __html: getInitialContent(i) }}
            />
        </ContentPage>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      
      {autoPrint && (
        <div className="fixed inset-0 bg-black/50 z-[60] flex items-center justify-center no-print">
            <div className="bg-white p-6 rounded-lg shadow-xl text-center">
                <h2 className="text-xl font-bold mb-2 text-gray-800">Printing Assignment...</h2>
                <p className="text-gray-600">Please check the print dialog.</p>
            </div>
        </div>
      )}

      <div className="no-print fixed top-0 left-0 right-0 h-16 bg-white shadow-md z-50 flex items-center justify-between px-6">
        <div className="flex items-center gap-4">
          <button 
            onClick={onBack}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-600"
            title="Back to Dashboard"
          >
            <ArrowLeft size={24} />
          </button>
          <div>
            <div className="flex items-center gap-2">
               <h1 className="font-bold text-lg">Assignment {assignment.number}</h1>
               <span className="text-xs flex items-center gap-1 text-green-600 bg-green-50 px-2 py-0.5 rounded-full">
                   <CheckCircle2 size={12}/> {isSaving ? 'Saving...' : 'Saved'}
               </span>
            </div>
            <div className="flex items-center gap-3 text-xs text-gray-500">
                <span>{totalPages} Pages</span>
                <span>•</span>
                <span className="flex items-center gap-1"><Type size={12}/> {wordCount} words</span>
            </div>
          </div>
        </div>
        <div className="flex gap-3 items-center">
          <button 
            onClick={handleManualSave}
            className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 hover:bg-gray-200 rounded-lg transition-colors font-medium shadow-sm border border-gray-300"
            title="Save Now"
          >
            <Save size={18} />
            <span>Save</span>
          </button>

          <button 
            onClick={handleAddQuestion}
            className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg transition-colors shadow-sm font-medium"
            title="Insert a Question"
          >
            <PlusCircle size={20} />
            <span>Add Question</span>
          </button>
        </div>
      </div>

      <div className="pt-24 pb-24 flex flex-col items-center justify-start overflow-y-auto print:p-0 print:overflow-visible">
        {pages}
      </div>
    </div>
  );
};

export default AssignmentView;