import { useState, useEffect } from "react"; // إضافة useEffect
import axios from "axios"; // استيراد axios
import "./Subject.css";
import { useNavigate } from "react-router-dom";

export default function Subject() {
  const navigate = useNavigate();
  const [subjects, setSubjects] = useState([]); // مصفوفة لتخزين المواد من الـ DB
  const [loading, setLoading] = useState(true);

  // جلب البيانات من الـ Backend عند تحميل الصفحة
  useEffect(() => {
    const fetchSubjects = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/subjects/all");
        setSubjects(res.data);
        setLoading(false);
      } catch (err) {
        console.error("Error fetching subjects:", err);
        setLoading(false);
      }
    };
    fetchSubjects();
  }, []);

  if (loading) return <div className="loader" style={{textAlign: 'center', marginTop: '50px'}}>Chargement...</div>;

  return (
    <div className="subject-page">

      {/* TITLE TOP */}
      <h1 className="subject-title">
        Choose Your Learning Path
      </h1>

    
      {/* SUBJECTS GRID */}
      <div className="subject-grid-1">
        {subjects.map((item, index) => (
          
          <div 
            className="subject-card-1"
            key={item._id} 
            onClick={() => navigate(`/plan/${item._id}`)} // نمرر الـ ID الخاص بالمادة للـ Plan
          >
            {/* عرض الصورة من مسار الـ uploads في الـ Backend */}
            <img 
              src={`http://localhost:5000/uploads/${item.image}`}
              alt={item.title} 
              onError={(e) => { e.target.src = "default_img.png" }} // صورة احتياطية في حال فشل التحميل
            />
            <div className="subject-overlay-1">
              <h3>{item.title}</h3>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}