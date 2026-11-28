import "./admin.css";
import NavbarAdmin from "./NavbarAdmin";
import AddSubject from "./AddSubject";
import UpdateSubject from "./UpdateSubject";
import DeleteSubject from "./DeleteSubject";
import { Routes, Route } from "react-router-dom";



const Admin = () => {
  return (
    <div className="admin-page-wrapper">
      <div className="admin-container">
        {/* الـ Sidebar سيبقى ثابتاً على اليسار */}
        <NavbarAdmin />

        {/* المساحة الوسطى التي سيتغير فيها المحتوى */}
        <div className="admin-content">
          <Routes>
            {/* جعل AddSubject تظهر تلقائياً عند الدخول لـ /admin */}
            <Route index element={<AddSubject />} />
            <Route path="addsubject" element={<AddSubject />} />
            <Route path="deletesubject" element={<DeleteSubject/>}/>
            <Route path="updatesubject" element={<UpdateSubject/>}/>
            {/* يمكنك إضافة روابط أخرى هنا مستقبلاً */}
          </Routes>
        </div>
      </div>
    </div>
  );
};

export default Admin;