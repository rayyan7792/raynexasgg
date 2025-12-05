import React from 'react';

// -- Decorative Components --

const GreenCurve: React.FC = () => (
  <div 
    className="absolute bottom-0 left-0 w-72 h-72 bg-aiou-green z-0 pointer-events-none print:print-color-adjust-exact"
    style={{ clipPath: 'ellipse(100% 80% at 0% 100%)' }} 
  />
);

const TopRightGreenCurve: React.FC = () => (
  <div 
    className="absolute top-0 right-0 w-64 h-64 bg-aiou-green z-0 pointer-events-none print:print-color-adjust-exact"
    style={{ clipPath: 'ellipse(90% 90% at 100% 0%)' }} 
  />
);

const TopLeftCircle: React.FC = () => (
  <div className="absolute top-8 left-8 w-32 h-32 rounded-full border-2 border-gray-300 bg-white z-30 print:print-color-adjust-exact"></div>
);


// Common Layout Wrapper
const A4PageWrapper: React.FC<{ 
  children: React.ReactNode; 
  pageNum: number; 
  totalPages: number;
  isCover?: boolean;
  assignmentNumber?: string;
}> = ({ children, pageNum, totalPages, isCover = false, assignmentNumber }) => {
  return (
    <div className="bg-white shadow-2xl print:shadow-none w-[210mm] h-[297mm] mx-auto my-8 print:my-0 relative overflow-hidden flex flex-col print-page-break border border-gray-200 print:border-0 text-black">
      
      {/* --- COVER PAGE DECORATION --- */}
      {isCover && (
          <>
            <div className="absolute inset-6 border border-aiou-green pointer-events-none z-20 print:print-color-adjust-exact print:border-[1.5px]"></div>
            <TopRightGreenCurve />
            <GreenCurve />
            <TopLeftCircle />
            
            {/* Top Pill for Cover Page Page Number */}
            <div className="absolute top-8 right-0 bg-[#d1d5db] text-black font-medium text-xl px-6 py-2 rounded-l-full z-30 print:bg-[#d1d5db] print:print-color-adjust-exact min-w-[100px] text-center shadow-sm">
                {pageNum} / {totalPages}
            </div>
          </>
      )}

      {/* --- CONTENT PAGE DECORATION --- */}
      {!isCover && (
          <>
            {/* 2. Corner Brackets (Gray L-shapes) */}
            <div className="absolute top-10 left-10 w-12 h-12 border-t-2 border-l-2 border-gray-300 z-20 print:border-gray-400"></div>
            <div className="absolute bottom-10 right-10 w-12 h-12 border-b-2 border-r-2 border-gray-300 z-20 print:border-gray-400"></div>
            
            {/* Outer Green Frame */}
            <div className="absolute inset-6 border border-aiou-green pointer-events-none z-20 print:print-color-adjust-exact print:border-[1.5px]"></div>
          </>
      )}

      {/* Footer: Page Number for Content Pages */}
      {!isCover && (
          <div className="absolute bottom-8 left-0 right-0 text-center font-sans text-sm z-30 mb-[-12px] text-black">
             Page {pageNum} of {totalPages}
          </div>
      )}

      {/* Content Container */}
      <div className={`relative z-20 w-full h-full flex flex-col ${isCover ? 'px-12 py-12' : 'px-16 py-12'} text-black overflow-hidden`}>
        {children}
      </div>
    </div>
  );
};

// -- Page 1: Cover Page --
interface CoverPageProps {
  assignmentNumber: string;
  universityName: string;
  studentName: string;
  studentId: string;
  semester: string;
  courseName: string;
  courseCode: string;
  totalPages: number;
  coverData: any;
  onUpdate: (field: string, value: string) => void;
}

export const CoverPage: React.FC<CoverPageProps> = ({ 
  assignmentNumber, 
  universityName,
  coverData,
  onUpdate,
  totalPages
}) => {
  return (
    <A4PageWrapper pageNum={1} totalPages={totalPages} isCover={true}>
      <div className="flex flex-col h-full relative text-black">
        
        <div className="flex-grow flex flex-col items-center justify-center mt-20 relative">
          
          <div className="w-full border-[5px] border-[#333] rounded-[3rem] pt-20 pb-8 px-4 flex flex-col items-center bg-transparent relative z-20 h-auto justify-between min-h-[600px]">
            
            <div className="flex flex-col items-center w-full px-4 text-center mb-8">
              {/* Editable University Name */}
              <input 
                type="text"
                value={universityName}
                onChange={(e) => onUpdate('universityName', e.target.value)}
                className="text-3xl font-bold text-black tracking-wide inline-block border-b-4 border-aiou-green pb-2 px-4 text-center w-full bg-transparent outline-none"
                placeholder="University Name"
              />
            </div>

            <div className="w-full px-2 mb-4">
               <div className="w-full border-t-2 border-black text-black">
                  <div className="flex border-b-2 border-black">
                     <div className="w-1/3 py-3 px-2 font-bold text-lg text-center border-r-2 border-black flex items-center justify-center text-black">
                        Name:
                     </div>
                     <div 
                       className="w-2/3 py-3 px-2 font-semibold text-xl text-center uppercase text-black flex items-center justify-center" 
                       contentEditable suppressContentEditableWarning
                     >
                       {coverData.studentName}
                     </div>
                  </div>
                  
                  <div className="flex border-b-2 border-black">
                     <div className="w-1/3 py-3 px-2 font-bold text-lg text-center border-r-2 border-black flex items-center justify-center text-black">
                        Student I.D
                     </div>
                     <div 
                       className="w-2/3 py-3 px-2 font-semibold text-xl text-center uppercase text-black flex items-center justify-center" 
                       contentEditable suppressContentEditableWarning
                     >
                       {coverData.studentId}
                     </div>
                  </div>

                  <div className="flex border-b-2 border-black">
                     <div className="w-1/3 py-3 px-2 font-bold text-lg text-center border-r-2 border-black flex items-center justify-center text-black">
                        Course:
                     </div>
                     <div 
                       className="w-2/3 py-3 px-2 font-semibold text-lg text-center text-black flex items-center justify-center" 
                       contentEditable suppressContentEditableWarning
                     >
                       {coverData.courseName}
                     </div>
                  </div>

                  <div className="flex border-b-2 border-black">
                     <div className="w-1/3 py-3 px-2 font-bold text-lg text-center border-r-2 border-black flex items-center justify-center text-black">
                        Code:
                     </div>
                     <div 
                       className="w-2/3 py-3 px-2 font-semibold text-xl text-center text-black flex items-center justify-center" 
                       contentEditable suppressContentEditableWarning
                     >
                       {coverData.courseCode}
                     </div>
                  </div>

                  <div className="flex border-b-2 border-black">
                     <div className="w-1/3 py-3 px-2 font-bold text-lg text-center border-r-2 border-black flex items-center justify-center text-black">
                        Level:
                     </div>
                     <div 
                       className="w-2/3 py-3 px-2 font-semibold text-xl text-center text-black flex items-center justify-center" 
                       contentEditable suppressContentEditableWarning
                     >
                       Bachelors
                     </div>
                  </div>

                  <div className="flex border-b-2 border-black">
                     <div className="w-1/3 py-3 px-2 font-bold text-lg text-center border-r-2 border-black flex items-center justify-center text-black">
                        Assign No:
                     </div>
                     <div 
                       className="w-2/3 py-3 px-2 font-semibold text-xl text-center text-black flex items-center justify-center" 
                       contentEditable suppressContentEditableWarning
                     >
                       {assignmentNumber}
                     </div>
                  </div>

                  <div className="flex border-b-2 border-black rounded-b-2xl overflow-hidden">
                     <div className="w-1/3 py-3 px-2 font-bold text-lg text-center border-r-2 border-black flex items-center justify-center text-black">
                        Semester:
                     </div>
                     <div 
                       className="w-2/3 py-3 px-2 font-bold text-xl text-center text-black flex items-center justify-center" 
                       contentEditable suppressContentEditableWarning
                     >
                       {coverData.semester}
                     </div>
                  </div>
               </div>
            </div>

          </div>

        </div>
        
        <div className="absolute bottom-0 left-0 right-0 text-center font-sans text-sm text-black mb-4">
           Page 1 of {totalPages}
        </div>

      </div>
    </A4PageWrapper>
  );
};


interface ContentPageProps {
  children: React.ReactNode;
  pageNum: number;
  totalPages: number;
  assignmentNumber: string;
}

export const ContentPage: React.FC<ContentPageProps> = ({ children, pageNum, totalPages, assignmentNumber }) => {
  return (
    <A4PageWrapper pageNum={pageNum} totalPages={totalPages} isCover={false} assignmentNumber={assignmentNumber}>
      <div className="w-full h-full relative flex flex-col text-black">
        {children}
      </div>
    </A4PageWrapper>
  );
};