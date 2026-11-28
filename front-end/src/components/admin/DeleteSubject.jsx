import { useState, useEffect } from "react";
import axios from "axios";
import "./DeleteSubject.css"; 
import { FaTrashAlt, FaSearch, FaEye } from "react-icons/fa";

export default function DeleteSubject() {
  const [subjects, setSubjects] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [expandedId, setExpandedId] = useState(null);

  // جلب البيانات عند تحميل الصفحة
  useEffect(() => { 
    fetchSubjects(); 
  }, []);

  const fetchSubjects = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/subjects/all");
      setSubjects(res.data);
    } catch (err) { 
      console.error("Erreur fetching subjects:", err); 
    }
  };

  // حذف مادة كاملة
  const handleDeleteSubject = async (id) => {
    if (window.confirm("Supprimer toute la matière ?")) {
      try {
        await axios.delete(`http://localhost:5000/api/subjects/delete/${id}`);
        fetchSubjects(); // تحديث القائمة بعد الحذف
      } catch (err) {
        alert("Erreur lors de la suppression");
      }
    }
  };

  // حذف درس معين (Theme) داخل مادة
  const handleDeleteTheme = async (subjectId, themeId) => {
    if (window.confirm("Supprimer ce thème ?")) {
      try {
        await axios.delete(`http://localhost:5000/api/subjects/${subjectId}/theme/${themeId}`);
        fetchSubjects(); 
      } catch (err) { 
        alert("Erreur lors de la suppression du thème"); 
      }
    }
  };

  // تصفية المواد بناءً على نص البحث
  const filteredSubjects = subjects.filter(s => 
    s.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="delete-subject-page">
      <h1 className="subject-title">Gestion des Matières</h1>

      {/* شريط البحث المطور */}
      <div className="search-bar-container">
        <div className="search-wrapper">
          <FaSearch className="search-icon" />
          <input 
            type="text" 
            placeholder="Rechercher une matière..." 
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>
      </div>

      {/* شبكة عرض المواد */}
      <div className="subject-grid">
        {filteredSubjects.map((item) => (
          <div className="subject-card-admin" key={item._id}>
            
            {/* قسم الصورة والعنوان */}
            <div className="image-wrapper">
              <img 
                src={`http://localhost:5000/uploads/${item.image}`} 
                alt={item.title} 
                className="subject-img" 
              />
              <div className="subject-overlay">
                <h3>{item.title}</h3>
              </div>
            </div>

            {/* أزرار التحكم */}
            <div className="admin-actions">
              <button 
                className="btn-delete-main" 
                onClick={() => handleDeleteSubject(item._id)}
                title="Supprimer la matière"
              >
                <FaTrashAlt />
              </button>
              
              <button 
                className={`btn-view-plan ${expandedId === item._id ? 'active' : 'inactive'}`}
                onClick={() => setExpandedId(expandedId === item._id ? null : item._id)}
              >
                <FaEye /> {expandedId === item._id ? "Cacher" : "Plan"}
              </button>
            </div>

            {/* قائمة الدروس (تظهر عند الضغط على Plan) */}
            {expandedId === item._id && (
              <div className="themes-section">
                <span className="themes-title">Thèmes disponibles:</span>
                {item.plans && item.plans.length > 0 ? (
                  item.plans.map((theme) => (
                    <div key={theme._id} className="theme-item">
                      <span className="theme-name">{theme.titre}</span>
                      <FaTrashAlt 
                        className="icon-delete-small"
                        onClick={() => handleDeleteTheme(item._id, theme._id)} 
                        title="Supprimer ce thème"
                      />
                    </div>
                  ))
                ) : (
                  <p className="no-themes">Aucun thème disponible.</p>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}