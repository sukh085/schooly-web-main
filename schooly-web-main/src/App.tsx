import { BrowserRouter, Routes, Route } from "react-router-dom";
import { DashboardLayout } from "./layouts/DashboardLayout";
import { AdminDashboard } from "./pages/AdminDashboard";
import { StudentAdmissionForm } from "./pages/StudentAdmissionForm";
import { StudentDirectory } from "./pages/StudentDirectory";
import { AttendanceAnalytics } from "./pages/Attendance/AttendanceAnalytics";
import { FeeCollection } from "./pages/Fees/FeeCollection";
import { StaffDirectory } from "./pages/StaffDirectory";
import { SubjectManagement } from "./pages/SubjectManagement";
import { AssignmentHub } from "./pages/AssignmentHub";
import { FeeManagement } from "./pages/Fees/FeeManagement";
import { StaffAttendance } from "./pages/StaffAttendance";
import { InventoryManagement } from "./pages/InventoryManagement";
import { LibraryManagement } from "./pages/LibraryManagement";
import { PayrollManagement } from "./pages/PayrollManagement";
import { AssignmentSubmissions } from "./pages/AssignmentSubmissions";
import { AdmissionEnquiry } from "./pages/AdmissionEnquiry";
import { ComplaintsPostal } from "./pages/ComplaintsPostal";
import { CommunicationLogs } from "./pages/CommunicationLogs";
import { StudentPromotion } from "./pages/StudentPromotion";
import { AdmitCardDesigner } from "./pages/AdmitCardDesigner";
import { UserRoles } from "./pages/UserRoles";
import { DailyAttendance } from "./pages/Attendance/DailyAttendance";
import { Timetable } from "./pages/Timetable";
import { FeeSearch } from "./pages/FeeSearch";
import DemadNotice from "./pages/Fees/DemandNotice";
import PaymentRecipt from "./pages/Fees/PaymentReceipt";
import { FrontOffice } from "./pages/FrontOffice";
import { SubjectGroup } from "./pages/SubjectGroup";
import { TeacherWorkload } from "./pages/TeacherWorkload";
import { SubjectClassManagement } from "./pages/SubjectClassManagement";
import { CommunicationHub } from "./pages/CommunicationHub";
import { StudentDetails } from "./pages/Student/StudentDetails";
import { StudentHouses } from "./pages/Student/StudentHouse";
import { StudentReports } from "./pages/Student/StudentReports";
import { LinkSiblings } from "./pages/Student/LinkSiblings";
import { OnlineAdmission } from "./pages/Student/OnlineAdmission";
import { StudentAdmission } from "./pages/Student/StudentAdmission";

/* ✅ DISCIPLINARY MODULE IMPORTS */
import { DisciplinaryParameters } from "./pages/disciplinary/DisciplinaryParameters";
import Assessment from "./pages/disciplinary/Assessment";
import Report from "./pages/disciplinary/Report";

/* ✅ ATTENDANCE */
import StudentAttendanceList from "./pages/Attendance/StudentAttendanceList";
import StudentLeavePage from "./pages/Attendance/StudentLeavePage";
import AttendanceReports from "./pages/Attendance/AttendanceReports";

/* ✅ LOGIN FLOW */
import RoleSelection from "./pages/Auth/RoleSelection";
import Login from "./pages/Auth/Login";
import Otp from "./pages/Auth/Otp";
import SelectSchool from "./pages/Auth/SelectSchool";
import SelectStudent from "./pages/Auth/SelectStudent";

/* ✅ EXAMINATION */
import TermSetup from "./pages/Examination/Term";
import DivisionSetup from "./pages/Examination/Division";
import ConfigureExamPage from "./pages/Examination/Exam";
import { ExamAttendance } from "./pages/Examination/ExamAttendance";
import MarksEntry from "./pages/Examination/MarksEntry";
import { Grades } from "./pages/Examination/Grades";
import CoCurricularAssessment from "./pages/Examination/Co-Curricular";
import { TeacherRemarks } from "./pages/Examination/TeacherRemarks";
import ReportCard from "./pages/Examination/ReportCard";
import { Examination } from "./pages/Examination/Examination";
import AdmitCardGeneration from "./pages/Examination/AdmitCard";
import ExamScheduleStudent from "./pages/Examination/ExamScheduleStudent";
import ReportCardGeneration from "./pages/Examination/ReportCardGeneration";
import { ExamSchedule } from "./pages/Examination/ExamSchedule";
import { ExamResults } from "./pages/Examination/ExamResults";

/* ✅ INCOME */
import IncomeHead from "./pages/Income/IncomeHead";
import AddIncome from "./pages/Income/AddIncome";
import SearchIncome from "./pages/Income/SearchIncome";

/* ✅ HOMEWORK */
import HomeWork from "./pages/HWmodule/HomeWork";
import ClassWork from "./pages/HWmodule/ClassWork";
import UnAssignedReport from "./pages/HWmodule/UnAssignedReport";
import HWReport from "./pages/HWmodule/HWReport";
import CWReport from "./pages/HWmodule/CWReport";

/* ✅ LESSON */
import { Lesson } from "./pages/LessonModule/Lesson";
import { ManagePlanner } from "./pages/LessonModule/ManagePlanner";
import { Topic } from "./pages/LessonModule/Topic";
import { TopicReport } from "./pages/LessonModule/TopicReport";
import { LessonReport } from "./pages/LessonModule/LessonReport";

/* ✅ ERROR */
import ErrorPage from "./pages/Auth/ErrorPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* ✅ AUTH ROUTES */}
        <Route path="/" element={<RoleSelection />} />
        <Route path="/role" element={<RoleSelection />} />
        <Route path="/login" element={<Login />} />
        <Route path="/otp" element={<Otp />} />
        <Route path="/select-school" element={<SelectSchool />} />
        <Route path="/selectstudent" element={<SelectStudent />} />
        <Route path="/error" element={<ErrorPage />} />

        {/* ✅ DASHBOARD */}
        <Route path="/dashboard" element={<DashboardLayout />}>

          <Route index element={<AdminDashboard />} />

          {/* STUDENTS */}
          <Route path="students" element={<StudentDirectory />} />
          <Route path="student-details" element={<StudentDetails />} />
          <Route path="student-admission" element={<StudentAdmission />} />
          <Route path="student-admission-form" element={<StudentAdmissionForm />} />
          <Route path="online-admission" element={<OnlineAdmission />} />
          <Route path="student-house" element={<StudentHouses />} />
          <Route path="student-reports" element={<StudentReports />} />
          <Route path="link-siblings" element={<LinkSiblings />} />
          <Route path="promote" element={<StudentPromotion />} />

          {/* ATTENDANCE */}
          <Route path="attendance" element={<AttendanceAnalytics />} />
          <Route path="attendance-reports" element={<AttendanceReports />} />
          <Route path="student-attendance" element={<StudentAttendanceList />} />
          <Route path="student-leave" element={<StudentLeavePage />} />
          <Route path="daily-attendance" element={<DailyAttendance />} />

          {/* FEES */}
          <Route path="finance" element={<FeeCollection />} />
          <Route path="fees-management" element={<FeeManagement />} />
          <Route path="payment-receipts" element={<PaymentRecipt />} />
          <Route path="fee-search" element={<FeeSearch />} />
          <Route path="demand-notice" element={<DemadNotice />} />

          {/* STAFF */}
          <Route path="hr" element={<StaffDirectory />} />
          <Route path="staff-attendance" element={<StaffAttendance />} />

          {/* SUBJECTS */}
          <Route path="academic" element={<SubjectManagement />} />
          <Route path="subject-group" element={<SubjectGroup />} />
          <Route path="subject-class-management" element={<SubjectClassManagement />} />
          <Route path="teacher-workload" element={<TeacherWorkload />} />

          {/* COMMUNICATION */}
          <Route path="communication-hub" element={<CommunicationHub />} />
          <Route path="communication-logs" element={<CommunicationLogs />} />

          {/* OFFICE */}
          <Route path="front-office" element={<FrontOffice />} />
          <Route path="admission-enquiry" element={<AdmissionEnquiry />} />
          <Route path="complaints-postal" element={<ComplaintsPostal />} />

          {/* ASSIGNMENTS */}
          <Route path="assignments" element={<AssignmentHub />} />
          <Route path="submissions" element={<AssignmentSubmissions />} />

          {/* OTHER */}
          <Route path="inventory" element={<InventoryManagement />} />
          <Route path="library" element={<LibraryManagement />} />
          <Route path="payroll" element={<PayrollManagement />} />
          <Route path="roles" element={<UserRoles />} />
          <Route path="timetable" element={<Timetable />} />
          <Route path="admit-card-designer" element={<AdmitCardDesigner />} />

          {/* ✅ DISCIPLINARY MODULE */}
          <Route
            path="discipline-parameters"
            element={<DisciplinaryParameters />}
          />

          <Route
            path="discipline-assessment"
            element={<Assessment />}
          />

          <Route
            path="discipline-report"
            element={<Report />}
          />

          {/* EXAMINATION */}
          <Route path="exams" element={<ExamResults />} />
          <Route path="exam-term" element={<TermSetup />} />
          <Route path="exam-division" element={<DivisionSetup />} />
          <Route path="exam-list" element={<ConfigureExamPage />} />
          <Route path="exam-schedule" element={<ExamSchedule />} />
          <Route path="exam-attendance" element={<ExamAttendance />} />
          <Route path="exam-marks-entry" element={<MarksEntry />} />
          <Route path="exam-grades" element={<Grades />} />
          <Route path="exam-co-curricular" element={<CoCurricularAssessment />} />
          <Route path="exam-teacher-remarks" element={<TeacherRemarks />} />
          <Route path="exam-report-card" element={<ReportCard />} />
          <Route path="examination-reports" element={<Examination />} />
          <Route path="exam-admit-card" element={<AdmitCardGeneration />} />
          <Route path="exam-schedules-student" element={<ExamScheduleStudent />} />
          <Route path="report-card-generation" element={<ReportCardGeneration />} />

          {/* INCOME */}
          <Route path="add-income" element={<AddIncome />} />
          <Route path="search-income" element={<SearchIncome />} />
          <Route path="income-head" element={<IncomeHead />} />

          {/* HOMEWORK */}
          <Route path="homework" element={<HomeWork />} />
          <Route path="classwork" element={<ClassWork />} />
          <Route path="unassigned-report" element={<UnAssignedReport />} />
          <Route path="hw-report" element={<HWReport />} />
          <Route path="cw-report" element={<CWReport />} />

          {/* LESSON */}
          <Route path="lesson" element={<Lesson />} />
          <Route path="manage-planner" element={<ManagePlanner />} />
          <Route path="topic" element={<Topic />} />
          <Route path="topic-report" element={<TopicReport />} />
          <Route path="lesson-report" element={<LessonReport />} />

          {/* DEFAULT */}
          <Route
            path="*"
            element={
              <div className="flex items-center justify-center h-full text-2xl">
                Page under construction...
              </div>
            }
          />

        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;