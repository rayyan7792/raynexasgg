import React, { useState, useEffect } from 'react';
import { Assignment } from '../types';
import { Plus, FileText, Trash2, LogOut, Download, FileType } from 'lucide-react';
import { Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell, WidthType, AlignmentType, UnderlineType, BorderStyle, Header, Footer, PageNumber, PageBorderDisplay, PageBorderOffsetFrom, VerticalAlign, ImageRun, TextWrappingSide, TextWrappingType, HorizontalPositionRelativeFrom, VerticalPositionRelativeFrom, HorizontalPositionAlign, VerticalPositionAlign, ShadingType } from "docx";

interface DashboardProps {
  assignments: Assignment[];
  onCreate: (assignment: Omit<Assignment, 'id' | 'createdAt'>) => void;
  onSelect: (assignment: Assignment, autoPrint?: boolean) => void;
  onDelete: (id: string) => void;
  onLogout: () => void;
}

// Placeholder AIOU Logo
const AIOU_LOGO_B64 = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGQAAABkCAYAAABw4pVUAAAACXBIWXMAAAsTAAALEwEAmpwYAAAAB3RJTUUH6AIFDw8sY/jU5QAAAB1pVFh0Q29tbWVudAAAAAAAQ3JlYXRlZCB3aXRoIEdJTVBkLmUHAAABxElEQVR42u3dMQ7CQAxFQZl7/5s0dDR01Cj+E0IgC+W9k634Ld95/T2G+/1+/36/P7/f7/f7/f78fr/f7/fn9/v9fr8/v9/v9/v9+f1+v9/vz+/3+/1+f36/3+/3+/P7/X6/35/f7/f7/f78fr/f7/fn9/v9fr8/v9/v9/v9+f1+v9/vz+/3+/1+f36/3+/3+/P7/X6/35/f7/f7/f78fr/f7/fn9/v9fr8/v9/v9/v9+f1+v9/vz+/3+/1+f36/3+/3+/P7/X6/35/f7/f7/f78fr/f7/fn9/v9fr8/v9/v9/v9+f1+v9/vz+/3+/1+f36/3+/3+/P7/X6/35/f7/f7/f78fr/f7/fn9/v9fr8/v9/v9/v9+f1+v9/vz+/3+/1+f36/3+/3+/P7/X6/35/f7/f7/f78fr/f7/fn9/v9fr8/v9/v9/v9+f1+v9/vz+/3+/1+f36/3+/3+/P7/X6/35/f7/f7/f78fr/f7/fn9/v9fr8/v9/v9/v9+f1+v9/vz+/3+/1+f36/3+/3+/P7/X6/35/f7/f7/f78fr/f7/fn9/v9fr8/v9/v9/v9+f1+v9/vz+/3+/1+f36/3+/3+/P7/X6/35/f7/f7/f78fr/f7/fn9/v9fr8/v9/v9/v9+f1+v9/v9/8AGY5M752WwJPAAAAAElFTkSuQmCC";

// Green Block for Curves
const GREEN_CURVE_B64 = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAMgAAADICAIAAAAiOjnJAAAACXBIWXMAAAsTAAALEwEAmpwYAAAAB3RJTUUH6AIFDw8sY/jU5QAAAB1pVFh0Q29tbWVudAAAAAAAQ3JlYXRlZCB3aXRoIEdJTVBkLmUHAAABxElEQVR42u3dMQ7CQAxFQZl7/5s0dDR01Cj+E0IgC+W9k634Ld95/T2G+/1+/36/P7/f7/f7/f78fr/f7/fn9/v9fr8/v9/v9/v9+f1+v9/vz+/3+/1+f36/3+/3+/P7/X6/35/f7/f7/f78fr/f7/fn9/v9fr8/v9/v9/v9+f1+v9/vz+/3+/1+f36/3+/3+/P7/X6/35/f7/f7/f78fr/f7/fn9/v9fr8/v9/v9/v9+f1+v9/vz+/3+/1+f36/3+/3+/P7/X6/35/f7/f7/f78fr/f7/fn9/v9fr8/v9/v9/v9+f1+v9/vz+/3+/1+f36/3+/3+/P7/X6/35/f7/f7/f78fr/f7/fn9/v9fr8/v9/v9/v9+f1+v9/vz+/3+/1+f36/3+/3+/P7/X6/35/f7/f7/f78fr/f7/fn9/v9fr8/v9/v9/v9+f1+v9/vz+/3+/1+f36/3+/3+/P7/X6/35/f7/f7/f78fr/f7/fn9/v9fr8/v9/v9/v9+f1+v9/vz+/3+/1+f36/3+/3+/P7/X6/35/f7/f7/f78fr/f7/fn9/v9fr8/v9/v9/v9+f1+v9/v9/8AGY5M752WwJPAAAAAElFTkSuQmCC";

const Dashboard: React.FC<DashboardProps> = ({ assignments, onCreate, onSelect, onDelete, onLogout }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const [assignNum, setAssignNum] = useState('');
  const [assignName, setAssignName] = useState('');
  const [fileSizeMB, setFileSizeMB] = useState<string>('5');
  const [pageCount, setPageCount] = useState('20');
  const [courseName, setCourseName] = useState('Expository Writing');
  const [courseCode, setCourseCode] = useState('9381');
  const [studentName, setStudentName] = useState('');
  const [studentId, setStudentId] = useState('');

  const AVG_PAGE_SIZE_KB = 150;
  const maxAllowedPages = Math.floor((parseFloat(fileSizeMB || '0') * 1024) / AVG_PAGE_SIZE_KB);

  useEffect(() => {
    if (parseInt(pageCount) > maxAllowedPages && maxAllowedPages > 0) {
      setPageCount(maxAllowedPages.toString());
    }
  }, [fileSizeMB, maxAllowedPages, pageCount]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onCreate({
      number: assignNum,
      name: assignName,
      totalPages: parseInt(pageCount) || 1,
      fileSizeMB: parseFloat(fileSizeMB),
      courseName,
      courseCode,
      studentName: studentName || 'Student Name',
      studentId: studentId || 'Student ID',
      semester: 'Spring 2025'
    });
    setIsModalOpen(false);
    setAssignNum('');
    setAssignName('');
  };

  // --- HTML PARSER ---
  const getStyles = (element: HTMLElement) => {
    const styles: { bold?: boolean; underline?: any; color?: string; size?: number } = {};
    const computedStyle = element.style;
    
    if (
        computedStyle.fontWeight === 'bold' || 
        computedStyle.fontWeight === '700' || 
        element.tagName === 'B' || 
        element.tagName === 'STRONG' ||
        element.classList.contains('font-bold')
    ) {
      styles.bold = true;
    }

    if (
        computedStyle.textDecoration.includes('underline') || 
        element.tagName === 'U' || 
        element.classList.contains('underline')
    ) {
      styles.underline = { type: UnderlineType.SINGLE, color: "auto" };
    }
    
    if (
        element.classList.contains('text-indigo-900') || 
        computedStyle.color === 'rgb(49, 46, 129)' || 
        computedStyle.color === '#312e81'
    ) {
        styles.color = "312e81";
        styles.bold = true;
        if (!styles.underline) {
             styles.underline = { type: UnderlineType.SINGLE, color: "312e81" };
        }
    }

    if (element.classList.contains('text-2xl')) styles.size = 32; 
    else if (element.classList.contains('text-xl')) styles.size = 28; 
    else if (element.classList.contains('text-lg')) styles.size = 24; 
    
    return styles;
  };

  const parseHtmlToParagraphs = (html: string): Paragraph[] => {
    if (!html) return [];
    const parser = new DOMParser();
    const doc = parser.parseFromString(html, 'text/html');
    const paragraphs: Paragraph[] = [];
    const blockElements = Array.from(doc.body.childNodes);
    
    if (blockElements.length === 0 && doc.body.textContent?.trim()) {
       paragraphs.push(new Paragraph({ children: [new TextRun(doc.body.textContent)] }));
    }

    blockElements.forEach((node) => {
        if (node.nodeType === Node.TEXT_NODE) {
            const text = node.textContent?.trim();
            if (text) {
                paragraphs.push(new Paragraph({ children: [new TextRun(text)] }));
            }
        } else if (node.nodeType === Node.ELEMENT_NODE) {
            const el = node as HTMLElement;
            const children: TextRun[] = [];
            
            const traverse = (n: Node, currentStyles: any) => {
                if (n.nodeType === Node.TEXT_NODE) {
                   if (n.textContent) children.push(new TextRun({ text: n.textContent, ...currentStyles }));
                } else if (n.nodeType === Node.ELEMENT_NODE) {
                   const innerEl = n as HTMLElement;
                   const newStyles = { ...currentStyles, ...getStyles(innerEl) };
                   if (innerEl.tagName === 'BR') children.push(new TextRun({ text: "\n" }));
                   if (innerEl.tagName === 'LI') children.push(new TextRun({ text: "\n• ", ...newStyles }));
                   innerEl.childNodes.forEach(child => traverse(child, newStyles));
                   if (['DIV', 'P', 'H1', 'H2', 'H3'].includes(innerEl.tagName)) children.push(new TextRun({ text: "\n" }));
                }
            };
            
            const rootStyles = getStyles(el);
            el.childNodes.forEach(child => traverse(child, rootStyles));

            if (children.length > 0) {
                let alignment = AlignmentType.JUSTIFIED;
                if (el.classList.contains('text-center') || el.style.textAlign === 'center') alignment = AlignmentType.CENTER;
                if (el.classList.contains('text-left')) alignment = AlignmentType.LEFT;

                paragraphs.push(new Paragraph({
                    children: children,
                    alignment: alignment,
                    spacing: { after: 200, line: 360 }
                }));
            }
        }
    });
    return paragraphs;
  };

  // --- EXPORT DOCX ---
  const handleExportDocx = async (e: React.MouseEvent, assignment: Assignment) => {
    e.stopPropagation();
    
    const logoBuffer = await fetch(AIOU_LOGO_B64).then(r => r.arrayBuffer());
    const curveBuffer = await fetch(GREEN_CURVE_B64).then(r => r.arrayBuffer());

    const cellBorders = {
        top: { style: BorderStyle.SINGLE, size: 6, color: "000000" },
        bottom: { style: BorderStyle.SINGLE, size: 6, color: "000000" },
        left: { style: BorderStyle.SINGLE, size: 6, color: "000000" },
        right: { style: BorderStyle.SINGLE, size: 6, color: "000000" },
    };

    const createRow = (label: string, value: string) => {
      return new TableRow({
        children: [
          new TableCell({
            width: { size: 35, type: WidthType.PERCENTAGE },
            children: [new Paragraph({ children: [new TextRun({ text: label, bold: true, size: 24 })], spacing: { before: 120, after: 120 } })],
            borders: cellBorders,
            margins: { top: 100, bottom: 100, left: 100, right: 100 },
            verticalAlign: VerticalAlign.CENTER,
          }),
          new TableCell({
            width: { size: 65, type: WidthType.PERCENTAGE },
            children: [new Paragraph({ children: [new TextRun({ text: value, size: 24 })], alignment: AlignmentType.CENTER, spacing: { before: 120, after: 120 } })],
             borders: cellBorders,
            margins: { top: 100, bottom: 100, left: 100, right: 100 },
            verticalAlign: VerticalAlign.CENTER,
          }),
        ],
      });
    };

    const contentPageBorders = {
        pageBorderLeft: { style: BorderStyle.DOUBLE, size: 12, color: "84cc16", space: 24 },
        pageBorderRight: { style: BorderStyle.DOUBLE, size: 12, color: "84cc16", space: 24 },
        pageBorderTop: { style: BorderStyle.DOUBLE, size: 12, color: "84cc16", space: 24 },
        pageBorderBottom: { style: BorderStyle.DOUBLE, size: 12, color: "84cc16", space: 24 },
        pageBorders: { display: PageBorderDisplay.ALL_PAGES, offsetFrom: PageBorderOffsetFrom.PAGE }
    };

    const sections = [];
    
    // --- SECTION 1: COVER PAGE ---
    sections.push({
        properties: {
            verticalAlign: VerticalAlign.TOP, // Ensure Top Alignment
            page: {
                margin: { top: 1440, right: 1440, bottom: 1440, left: 1440 },
                borders: {
                    pageBorderLeft: { style: BorderStyle.SINGLE, size: 12, color: "84cc16" },
                    pageBorderRight: { style: BorderStyle.SINGLE, size: 12, color: "84cc16" },
                    pageBorderTop: { style: BorderStyle.SINGLE, size: 12, color: "84cc16" },
                    pageBorderBottom: { style: BorderStyle.SINGLE, size: 12, color: "84cc16" },
                    pageBorders: { display: PageBorderDisplay.ALL_PAGES, offsetFrom: PageBorderOffsetFrom.PAGE }
                }
            }
        },
        children: [
            new Paragraph({
                spacing: { before: 3000 },
                alignment: AlignmentType.CENTER,
                children: [
                    new TextRun({ 
                        text: (assignment as any).universityName || "ALLAMA IQBAL OPEN UNIVERSITY", 
                        bold: true, 
                        size: 40, // 20pt
                        underline: { type: UnderlineType.SINGLE, color: "84cc16" } // Green underline
                    })
                ]
            }),
            new Paragraph({ text: "", spacing: { after: 2000 } }),
            new Table({
                width: { size: 100, type: WidthType.PERCENTAGE },
                rows: [
                    createRow("Name:", assignment.studentName),
                    createRow("Student I.D:", assignment.studentId),
                    createRow("Course:", assignment.courseName),
                    createRow("Code:", assignment.courseCode),
                    createRow("Level:", "Bachelors"),
                    createRow("Assign No:", assignment.number),
                    createRow("Semester:", assignment.semester),
                ],
            }),
            new Paragraph({ 
                children: [new TextRun({ text: `Page 1 of ${assignment.totalPages}` })], 
                alignment: AlignmentType.CENTER, 
                spacing: { before: 800 } 
            })
        ]
    });

    // --- SECTION 2: CONTENT PAGES ---
    for (let i = 2; i <= assignment.totalPages; i++) {
        let htmlContent = "";
        if (assignment.pagesContent && assignment.pagesContent[i]) {
             htmlContent = assignment.pagesContent[i];
        } else {
             if (i === 2) htmlContent = `<div><b>Course: ${assignment.courseName} (${assignment.courseCode})</b><br><b>Assignment No: ${assignment.number}</b><br><br><b style="color:#312e81; text-decoration:underline">Q. 1 Define expository writing...</b><br><br>What is Expository Writing?...</div>`; 
             else if (i === 3) htmlContent = `<div>students develop critical thinking...</div>`;
        }
        
        const docxParagraphs = parseHtmlToParagraphs(htmlContent);
        
        sections.push({
            properties: {
                verticalAlign: VerticalAlign.TOP, // IMPORTANT: Align text to top, not center
                page: {
                    margin: { top: 1440, right: 1440, bottom: 1440, left: 1440 },
                    borders: contentPageBorders // Use Double Green Borders
                },
            },
            footers: {
                default: new Footer({
                    children: [
                        new Paragraph({
                            alignment: AlignmentType.CENTER,
                            children: [ new TextRun({ text: `Page ${i} of ${assignment.totalPages}` }) ]
                        })
                    ]
                })
            },
            children: docxParagraphs
        });
    }

    const doc = new Document({ sections: sections });
    const blob = await Packer.toBlob(doc);
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${assignment.name || 'Assignment'}.docx`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6 md:p-12">
      {/* Header */}
      <div className="max-w-6xl mx-auto flex justify-between items-center mb-12">
        <div>
            <h1 className="text-3xl font-bold text-gray-800">My Assignments</h1>
            <p className="text-gray-500 mt-1">AIOU Digital Assignment Portal</p>
        </div>
        <button 
            onClick={onLogout}
            className="text-red-500 hover:bg-red-50 px-4 py-2 rounded-lg transition flex items-center gap-2"
        >
            <LogOut size={18} />
            Logout
        </button>
      </div>

      {/* Grid */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        
        {/* Create New Card */}
        <button 
          onClick={() => setIsModalOpen(true)}
          className="flex flex-col items-center justify-center h-64 border-2 border-dashed border-gray-300 rounded-2xl hover:border-aiou-green hover:bg-green-50 transition group"
        >
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition">
            <Plus size={32} className="text-aiou-green" />
          </div>
          <span className="font-semibold text-gray-600 group-hover:text-aiou-green">Create New Assignment</span>
        </button>

        {/* Existing Assignments */}
        {assignments.map((assignment) => (
          <div key={assignment.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition flex flex-col h-64 relative group">
            <div 
                onClick={() => onSelect(assignment)}
                className="flex-grow p-6 cursor-pointer flex flex-col"
            >
                <div className="flex items-start justify-between mb-4">
                    <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center text-gray-500 shrink-0">
                        <FileText size={24} />
                    </div>
                    <span className="bg-green-100 text-aiou-green text-xs font-bold px-2 py-1 rounded-full whitespace-nowrap">
                        {assignment.totalPages} Pages
                    </span>
                </div>
                <h3 className="font-bold text-xl text-gray-800 mb-1 truncate">
                    {assignment.name ? assignment.name : `Assignment ${assignment.number}`}
                </h3>
                {assignment.name && (
                   <p className="text-sm text-aiou-green font-medium mb-1">Assignment No: {assignment.number}</p>
                )}
                <p className="text-sm text-gray-500 truncate">{assignment.courseName} ({assignment.courseCode})</p>
            </div>
            
            {/* Actions Footer */}
            <div className="bg-gray-50 px-4 py-2 border-t border-gray-100 flex justify-between items-center">
               <div className="flex gap-2">
                 {/* PDF Download */}
                 <button 
                   onClick={(e) => { e.stopPropagation(); onSelect(assignment, true); }}
                   className="p-2 text-gray-500 hover:text-aiou-green hover:bg-white rounded-lg transition flex items-center gap-1 text-xs font-semibold"
                   title="Download PDF"
                 >
                   <Download size={16} /> PDF
                 </button>
                 {/* DOCX Download */}
                 <button 
                   onClick={(e) => handleExportDocx(e, assignment)}
                   className="p-2 text-gray-500 hover:text-blue-600 hover:bg-white rounded-lg transition flex items-center gap-1 text-xs font-semibold"
                   title="Download DOCX"
                 >
                   <FileType size={16} /> DOCX
                 </button>
               </div>
               <button 
                    onClick={(e) => { e.stopPropagation(); onDelete(assignment.id); }}
                    className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-full transition"
                    title="Delete"
                >
                    <Trash2 size={16} />
                </button>
            </div>
          </div>
        ))}
      </div>

      {/* Create Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-md p-8 shadow-2xl max-h-[90vh] overflow-y-auto">
            <h2 className="text-2xl font-bold mb-6">New Assignment</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              
              {/* File Size Limit */}
              <div>
                 <label className="block text-sm font-medium text-gray-700 mb-1">
                    Max File Size (MB) <span className="text-xs text-gray-400 font-normal">(Used to limit pages)</span>
                 </label>
                 <input 
                   type="number" 
                   min="1"
                   max="50"
                   className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-aiou-green outline-none"
                   value={fileSizeMB}
                   onChange={(e) => setFileSizeMB(e.target.value)}
                 />
              </div>

              {/* Row 1: Number & Name */}
              <div className="grid grid-cols-3 gap-4">
                <div className="col-span-1">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Assgn No.</label>
                    <input 
                    type="text" 
                    required
                    placeholder="01"
                    className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-aiou-green focus:border-transparent outline-none"
                    value={assignNum}
                    onChange={(e) => setAssignNum(e.target.value)}
                    />
                </div>
                <div className="col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Assignment Name</label>
                    <input 
                    type="text" 
                    placeholder="e.g. English Essay"
                    className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-aiou-green focus:border-transparent outline-none"
                    value={assignName}
                    onChange={(e) => setAssignName(e.target.value)}
                    />
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Pages Needed</label>
                    <div className="relative">
                        <input 
                        type="number" 
                        min="1"
                        max={maxAllowedPages}
                        required
                        className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-aiou-green outline-none"
                        value={pageCount}
                        onChange={(e) => setPageCount(e.target.value)}
                        />
                        <div className="text-xs text-gray-500 mt-1 text-right">
                           Max: {maxAllowedPages} pages
                        </div>
                    </div>
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Course Code</label>
                    <input 
                    type="text" 
                    className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-aiou-green outline-none"
                    value={courseCode}
                    onChange={(e) => setCourseCode(e.target.value)}
                    />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Course Name</label>
                <input 
                  type="text" 
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-aiou-green outline-none"
                  value={courseName}
                  onChange={(e) => setCourseName(e.target.value)}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                 <div><label className="block text-sm font-medium text-gray-700 mb-1">Student Name</label><input type="text" className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-aiou-green outline-none" value={studentName} onChange={(e) => setStudentName(e.target.value)}/></div>
                 <div><label className="block text-sm font-medium text-gray-700 mb-1">Student ID</label><input type="text" className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-aiou-green outline-none" value={studentId} onChange={(e) => setStudentId(e.target.value)}/></div>
              </div>

              <div className="flex justify-end gap-3 mt-8 pt-4 border-t">
                <button 
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="px-6 py-2 bg-aiou-green text-white font-semibold rounded-lg hover:bg-green-600 transition"
                >
                  Create
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;