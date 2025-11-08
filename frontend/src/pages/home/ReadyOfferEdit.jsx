import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate, useParams } from "react-router-dom";

const ReadyOfferEdit = () => {
    const navigate = useNavigate();
    const { id } = useParams(); // For editing, use the ID from the URL
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [image, setImage] = useState(null);
    const [services, setServices] = useState([]);
    const [allServices, setAllServices] = useState([]);
    const [originalPrice, setOriginalPrice] = useState('');
    const [discountedPrice, setDiscountedPrice] = useState('');

    useEffect(() => {
        // Load all available services
        axios.get('http://localhost:8000/api/admin/ready-offers/services')
            .then(response => {
                setAllServices(response.data);
            })
            .catch(error => {
                console.error('Error fetching services:', error.response?.data);
            });
    
        // If it's an edit operation, fetch the existing offer data
        if (id) {
            axios.get(`http://localhost:8000/api/admin/ready-offers-get/${id}`)
                .then(response => {
                    const offerData = response.data;
                    setTitle(offerData.title || ''); // Ensure title is not undefined or null
                    setDescription(offerData.description || ''); // Ensure description is not undefined or null
                    setOriginalPrice(offerData.original_price || '');
                    setDiscountedPrice(offerData.discounted_price || '');
                    setServices(offerData.services ? offerData.services.map(service => service.id.toString()) : []);
                })
                .catch((error) => {
                    console.error('Error fetching the offer data:', error.response?.data);
                });
        }
    }, [id]);

    const handleServiceChange = (e) => {
        const selectedServices = [...services];
        if (e.target.checked) {
            selectedServices.push(e.target.value);
        } else {
            const index = selectedServices.indexOf(e.target.value);
            if (index > -1) {
                selectedServices.splice(index, 1);
            }
        }
        setServices(selectedServices);
    };
    
    const handleSubmit = async (e) => {
        e.preventDefault();
    
        // Prevent form submission if title or description is empty
        if (!title || !description) {
            console.log('Title and Description are required!');
            return; // Prevent form submission if validation fails
        }
    
        const formData = new FormData();
        formData.append("title", title);
        formData.append("description", description);
        formData.append("image", image); // Image should be a file
        formData.append("original_price", parseFloat(originalPrice));
        formData.append("discounted_price", parseFloat(discountedPrice));
    
        services.forEach(service => formData.append("services[]", service));
    

        try {
            const response = await axios.put(`http://localhost:8000/api/admin/ready-offers/${id}`, formData, {
                headers: { "Content-Type": "multipart/form-data" }
            });
            for (let pair of formData.entries()) {
                console.log(pair[0], pair[1]); // 🔍 Vérifie ce qui est envoyé
            }
            
            console.log("Offer Updated:", response.data);
            navigate("/admin/readyOffers");
    
        } catch (error) {
            console.error("Error updating offer:", error.response?.data);
        }
    };
    




    return (
        <form onSubmit={handleSubmit}>
            <div>
                <label>Title</label>
                <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Offer Title"
                    required
                />
            </div>
            <div>
                <label>Description</label>
                <textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Offer Description"
                    required
                />
            </div>
            <div>
                <label>Image</label>
                <input
                    type="file"
                    onChange={(e) => setImage(e.target.files[0])}
                />
            </div>
            <div>
                <label>Services</label>
                {allServices.map(service => (
                    <label key={service.id}>
                        <input
                            type="checkbox"
                            value={service.id}
                            checked={services.includes(service.id.toString())}
                            onChange={handleServiceChange}
                        />
                        {service.title}
                    </label>
                ))}
            </div>
            <div>
                <label>Original Price</label>
                <input
                    type="number"
                    placeholder="Original Price"
                    value={originalPrice}
                    onChange={(e) => setOriginalPrice(e.target.value)}
                    required
                />
            </div>
            <div>
                <label>Discounted Price</label>
                <input
                    type="number"
                    placeholder="Discounted Price"
                    value={discountedPrice}
                    onChange={(e) => setDiscountedPrice(e.target.value)}
                    required
                />
            </div>
            <button type="submit">Update Offer</button>
        </form>
    );
};

export default ReadyOfferEdit;
