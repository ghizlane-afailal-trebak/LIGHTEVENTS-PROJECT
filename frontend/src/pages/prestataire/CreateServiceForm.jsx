import { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { 
  FiHome, 
  FiCalendar, 
  FiUser, 
  FiPlusCircle,
  FiDollarSign,
  FiUsers,
  FiGrid,
  FiCheckSquare
} from "react-icons/fi";
import "./CreateServiceForm.css";

function CreateServiceForm() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [pricingType, setPricingType] = useState("");
  const [price, setPrice] = useState("");
  const [pricePerPerson, setPricePerPerson] = useState("");
  const [pricePerTable, setPricePerTable] = useState("");
  const [image, setImage] = useState("");
  const [isActive, setIsActive] = useState(true);
  const [prestataireId, setPrestataireId] = useState("");
  const [categoryId, setCategoryId] = useState("");
  
  const [prestataires, setPrestataires] = useState([]);
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:8000/api/admin/prestataires").then((res) => {
      setPrestataires(res.data);
    });

    axios.get("http://localhost:8000/api/categories").then((res) => {
      setCategories(res.data);
    });
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post("http://localhost:8000/api/admin/services", {
        title,
        description,
        pricing_type: pricingType,
        price: pricingType === "global" ? price : "",
        price_per_person: pricingType === "per_personne" ? pricePerPerson : "",
        price_per_table: pricingType === "per_table" ? pricePerTable : "",
        image,
        is_active: isActive,
        prestataire_id: prestataireId,
        category_id: categoryId,
      });

      console.log("Service créé :", response.data);
      alert("Service ajouté avec succès !");
    } catch (error) {
      console.error("Erreur lors de la création du service !", error);
      alert("Erreur lors de la création du service !");
    }
  };

  return (
    <div className="dashboard-container">
      {/* Barre latérale */}
      <aside className="sidebar">
        <nav>
          <Link to="/prestataire/dashboard" className="nav-item">
            <FiHome /> Tableau de bord
          </Link>
          <Link to="/prestataire/services" className="nav-item">
            <FiCalendar /> Mes Services
          </Link>
          <Link to="/prestataire/profile" className="nav-item">
            <FiUser /> Mon Profil
          </Link>
          <Link to="/prestataire/create-service" className="nav-item active">
            <FiPlusCircle /> Créer un Service
          </Link>
        </nav>
      </aside>

      {/* Contenu principal */}
      <main className="dashboard-content">
        <div className="service-form">
          <h2><FiPlusCircle /> Créer un Nouveau Service</h2>
          
          <form onSubmit={handleSubmit}>
            {/* Titre */}
            <div className="form-group">
              <label>Titre du Service</label>
              <input 
                type="text" 
                value={title} 
                onChange={(e) => setTitle(e.target.value)} 
                required 
                placeholder="Nom du service"
              />
            </div>

            {/* Description */}
            <div className="form-group">
              <label>Description</label>
              <textarea 
                value={description} 
                onChange={(e) => setDescription(e.target.value)} 
                required 
                placeholder="Description détaillée du service..."
              />
            </div>

            <div className="form-row">
              {/* Catégorie */}
              <div className="form-group">
                <label><FiGrid /> Catégorie</label>
                <select 
                  value={categoryId} 
                  onChange={(e) => setCategoryId(e.target.value)} 
                  required
                >
                  <option value="">Sélectionner une catégorie</option>
                  {categories.map((cat) => (
                    <option key={cat.id} value={cat.id}>{cat.name}</option>
                  ))}
                </select>
              </div>

              {/* Prestataire */}
              <div className="form-group">
                <label><FiUser /> Prestataire</label>
                <select 
                  value={prestataireId} 
                  onChange={(e) => setPrestataireId(e.target.value)} 
                  required
                >
                  <option value="">Sélectionner un prestataire</option>
                  {prestataires.map((p) => (
                    <option key={p.id} value={p.id}>{p.name}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Type de tarification */}
            <div className="form-group">
              <label><FiDollarSign /> Type de Tarification</label>
              <select 
                value={pricingType} 
                onChange={(e) => setPricingType(e.target.value)} 
                required
              >
                <option value="">Sélectionner un type</option>
                <option value="global">Global</option>
                <option value="per_personne">Par personne</option>
                <option value="per_table">Par table</option>
              </select>
            </div>

            {/* Champs conditionnels */}
            {pricingType === "global" && (
              <div className="form-group conditional-field">
                <label>Prix (€)</label>
                <input 
                  type="number" 
                  value={price} 
                  onChange={(e) => setPrice(e.target.value)} 
                  required 
                  min="0"
                  step="0.01"
                />
              </div>
            )}
            {pricingType === "per_personne" && (
              <div className="form-group conditional-field">
                <label><FiUsers /> Prix par Personne (€)</label>
                <input 
                  type="number" 
                  value={pricePerPerson} 
                  onChange={(e) => setPricePerPerson(e.target.value)} 
                  required 
                  min="0"
                  step="0.01"
                />
              </div>
            )}
            {pricingType === "per_table" && (
              <div className="form-group conditional-field">
                <label>Prix par Table (€)</label>
                <input 
                  type="number" 
                  value={pricePerTable} 
                  onChange={(e) => setPricePerTable(e.target.value)} 
                  required 
                  min="0"
                  step="0.01"
                />
              </div>
            )}

            {/* Image */}
            <div className="form-group">
              <label>Image (URL)</label>
              <input 
                type="text" 
                value={image} 
                onChange={(e) => setImage(e.target.value)} 
                placeholder="https://example.com/image.jpg"
              />
            </div>

            {/* Actif */}
            <div className="form-group form-check">
              <input 
                type="checkbox" 
                checked={isActive} 
                onChange={(e) => setIsActive(e.target.checked)} 
                id="isActiveCheck"
              />
              <label htmlFor="isActiveCheck">
                <FiCheckSquare /> Service actif
              </label>
            </div>

            <button type="submit" className="submit-btn">
              Créer le Service
            </button>
          </form>
        </div>
      </main>
    </div>
  );
}

export default CreateServiceForm;