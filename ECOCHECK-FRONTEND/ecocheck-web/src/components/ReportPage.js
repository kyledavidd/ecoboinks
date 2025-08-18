import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './ReportPage.css';

const API_URL = 'http://localhost:5000/api/reports';

const ReportPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    contact: '',
    description: '',
    location: '',
    latitude: '',
    longitude: '',
    photoUrl: '',
  });
  const [showCamera, setShowCamera] = useState(false);
  const [photo, setPhoto] = useState(null);
  const [locationStatus, setLocationStatus] = useState('Fetching...');
  const videoRef = useRef(null);
  const photoCanvasRef = useRef(null);
  const navigate = useNavigate(); // ✅ for back navigation

  const getHumanReadableAddress = async (lat, lon) => {
    try {
      const response = await axios.get(
        `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat}&lon=${lon}`
      );
      const address = response.data.display_name;
      setFormData((prev) => ({ ...prev, location: address }));
      setLocationStatus('Location Found!');
    } catch (error) {
      console.error('Error fetching address:', error);
      setLocationStatus('Address lookup failed.');
      setFormData((prev) => ({ ...prev, location: 'Address Not Found' }));
    }
  };

  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        setFormData((prev) => ({ ...prev, latitude, longitude }));
        getHumanReadableAddress(latitude, longitude);
      },
      (error) => {
        console.error('Error getting location: ', error);
        setLocationStatus('Location access denied.');
        alert('Unable to get location. Please allow location access.');
      }
    );
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const openCamera = async () => {
    setShowCamera(true);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (err) {
      console.error('Error accessing camera: ', err);
      alert('Error accessing camera. Please ensure you have granted permission.');
    }
  };

  const takePhoto = () => {
    if (videoRef.current && photoCanvasRef.current) {
      const video = videoRef.current;
      const canvas = photoCanvasRef.current;
      const context = canvas.getContext('2d');

      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      context.drawImage(video, 0, 0, canvas.width, canvas.height);

      const photoDataUrl = canvas.toDataURL('image/jpeg');
      setPhoto(photoDataUrl);
      setFormData({ ...formData, photoUrl: photoDataUrl });
      setShowCamera(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.latitude || !formData.longitude) {
      alert('Cannot submit report without a location. Please enable location services.');
      return;
    }
    try {
      await axios.post(API_URL, formData);
      alert('Report submitted successfully!');
      setFormData({
        name: '', contact: '', description: '', location: '', latitude: '', longitude: '', photoUrl: ''
      });
      setPhoto(null);
    } catch (error) {
      console.error('Error submitting report:', error);
      alert('Failed to submit report. Please try again.');
    }
  };

  return (
    <div className="user-view">
      {/* ✅ Back Button */}
      <button className="back-button" onClick={() => navigate('/')}>←</button>

      <h1>Submit a New Report</h1>
      <form onSubmit={handleSubmit}>
        <p><strong>Location Status:</strong> {locationStatus}</p>
        <input type="text" name="name" value={formData.name} onChange={handleChange} placeholder="Your Name" required />
        <input type="text" name="contact" value={formData.contact} onChange={handleChange} placeholder="Email or Phone" />
        <textarea name="description" value={formData.description} onChange={handleChange} placeholder="Description of the issue" required></textarea>
        <input type="text" name="location" value={formData.location} onChange={handleChange} placeholder="Location" />

        {!showCamera && !photo && (
          <button type="button" onClick={openCamera}>Take Photo</button>
        )}

        {showCamera && (
          <div className="camera-container">
            <video ref={videoRef} autoPlay playsInline></video>
            <button type="button" onClick={takePhoto}>Capture Photo</button>
          </div>
        )}

        {photo && (
          <div className="photo-preview">
            <img src={photo} alt="Captured Garbage" />
            <button type="button" onClick={() => { setPhoto(null); setFormData({ ...formData, photoUrl: '' }); }}>Retake Photo</button>
          </div>
        )}

        <canvas ref={photoCanvasRef} style={{ display: 'none' }}></canvas>
        <button type="submit">Submit Report</button>
      </form>
    </div>
  );
};

export default ReportPage;
