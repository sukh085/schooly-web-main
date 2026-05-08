import { ChevronDown, Mail, Phone } from "lucide-react";
import { Icon } from "../../components/ui/Icon";
import { useState } from "react";
import { Table, TableRow, TableCell } from "../../components/ui/Table";
import { Badge } from "../../components/ui/Badge";
import { Button } from "../../components/ui/Button";

type StudentRow = {
  name: string;
  email: string;
  class: string;
  section: string;
  contactEmail: string;
  phone: string;
  status: string;
  attendance: string;
  avatar: string;
};

export function StudentDetails() {
  const [students] = useState<StudentRow[]>([
    {
      name: "Eleanor Vance",
      email: "eleanor.v@scholar.edu",
      class: "Grade 12",
      section: "Section A (Science)",
      contactEmail: "eleanor@scholar.edu",
      phone: "+123 4566789",
      status: "Paid",
      attendance: "94.0%",
      avatar: "https://i.pravatar.cc/150?u=eleanor",
    },
    {
      name: "Julian Thorne",
      email: "j.thorne@scholar.edu",
      class: "Grade 11",
      section: "Section B (Arts)",
      contactEmail: "j.jenkins@scholar.edu",
      phone: "+123 4566789",
      status: "Pending",
      attendance: "99.0%",
      avatar: "https://i.pravatar.cc/150?u=julian",
    },
    {
      name: "Sarah Jenkins",
      email: "s.jenkins@scholar.edu",
      class: "Grade 10",
      section: "Section A (General)",
      contactEmail: "sjenkins@scholar.edu",
      phone: "+123 4566789",
      status: "Paid",
      attendance: "92.3%",
      avatar: "https://i.pravatar.cc/150?u=sarah",
    },
    {
      name: "Erima Salan",
      email: "h.erinva@scholar.edu",
      class: "Grade 10",
      section: "Section A (General)",
      contactEmail: "sjenkins@scholar.edu",
      phone: "+123 4566789",
      status: "Pending",
      attendance: "75.0%",
      avatar: "https://i.pravatar.cc/150?u=erima",
    },
    {
      name: "Juliin Smith",
      email: "f.c.thomy@scholar.edu",
      class: "Grade 11",
      section: "Section B (Arts)",
      contactEmail: "sjenkins@scholar.edu",
      phone: "+123 4566789",
      status: "Paid",
      attendance: "96.0%",
      avatar: "https://i.pravatar.cc/150?u=juliin",
    },
    {
      name: "Maria Corres",
      email: "s.jenkins@scholar.edu",
      class: "Grade 11",
      section: "Section A (Arts)",
      contactEmail: "sjenkins@scholar.edu",
      phone: "+123 4566789",
      status: "Pending",
      attendance: "99.0%",
      avatar: "https://i.pravatar.cc/150?u=maria",
    },
  ]);

  return (
    <div className="p-6 min-h-screen bg-gray-50">
      {/* Title */}
      <h1 className="text-4xl font-bold mb-6">
        Student Details Search and Results
      </h1>

      {/* Filters */}
      <div className="flex gap-4 mb-6 bg-[#EFF3FE] p-4 rounded-xl items-center">

        {/* Search Input */}
        <div className="relative w-full">
          <Icon
            name="search"
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          />
          <input
            type="text"
            placeholder="Student Name"
            className="rounded-xl pl-10 pr-4 py-2 w-full bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        {/* Class Select */}
        <div className="relative">
          <select className="rounded-xl pl-3 pr-[100px] py-2 bg-white appearance-none border">
            <option>Class</option>
            <option>Grade 9</option>
            <option>Grade 10</option>
            <option>Grade 11</option>
            <option>Grade 12</option>
          </select>
          <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" />
        </div>

        {/* Section Select */}
        <div className="relative">
          <select className="rounded-xl pl-3 pr-[100px] py-2 bg-white appearance-none border">
            <option>Section</option>
            <option>A</option>
            <option>B</option>
            <option>C</option>
          </select>
          <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" />
        </div>

        {/* Button */}
        <button className="bg-[#3634B3] text-white px-8 py-2 rounded-xl shadow hover:bg-indigo-700">
          Search
        </button>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <Table headers={['Student Name', 'CLASS & SECTION', 'Contact Info', 'Fee Status', 'Attendance %', 'Actions']}>
          {students.map((student, idx) => (
            <TableRow key={idx} className="hover:bg-gray-50 transition-colors border-b last:border-b-0 border-gray-100">
              <TableCell>
                <div className="flex items-center gap-3 py-2">
                  <img src={student.avatar} alt={student.name} className="w-10 h-10 rounded-full" />
                  <div className="flex flex-col">
                    <span className="font-semibold text-gray-900">{student.name}</span>
                    <span className="text-sm text-gray-500">{student.email}</span>
                  </div>
                </div>
              </TableCell>
              <TableCell>
                <div className="flex flex-col">
                  <span className="font-semibold text-gray-900">{student.class}</span>
                  <span className="text-sm text-gray-500">{student.section}</span>
                </div>
              </TableCell>
              <TableCell>
                <div className="flex flex-col gap-1 text-sm text-gray-600">
                  <div className="flex items-center gap-2">
                    <Mail className="w-4 h-4 text-gray-400" />
                    <span>{student.contactEmail}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="w-4 h-4 text-gray-400" />
                    <span>{student.phone}</span>
                  </div>
                </div>
              </TableCell>
              <TableCell>
                <Badge 
                  className={`text-xs font-medium px-3 py-1 rounded-full ${
                    student.status === 'Paid' 
                      ? 'bg-green-100 text-green-700' 
                      : 'bg-orange-100 text-orange-700'
                  }`}
                  variant="surface"
                >
                  {student.status}
                </Badge>
              </TableCell>
              <TableCell>
                <span className="font-medium text-gray-900">{student.attendance}</span>
              </TableCell>
              <TableCell>
                <Button className="bg-[#3634B3] hover:bg-indigo-700 text-white rounded-full px-6 py-1.5 text-sm shadow-md shadow-indigo-200">
                  View Profile
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </Table>
      </div>
    </div>
  );
}