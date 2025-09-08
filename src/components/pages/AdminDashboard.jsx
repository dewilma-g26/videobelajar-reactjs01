import { useState, useEffect } from "react";
import Header from '../layouts/Header.jsx'; 
import Footer from '../layouts/Footer.jsx'; 

const placeholderThumbnail = "https://picsum.photos/600/400";
const placeholderAvatar = "https://picsum.photos/200/200";

export default function Admin({ products, addProduct, editProduct, deleteProduct }) {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [instructorName, setInstructorName] = useState(""); 
  const [instructorTitle, setInstructorTitle] = useState("");
  const [thumbnailImage, setThumbnailImage] = useState(""); 
  const [instructorAvatar, setInstructorAvatar] = useState(""); 
  const [description, setDescription] = useState("");
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    const productToEdit = products.find(p => p.id === editId);
    if (productToEdit) {
      setName(productToEdit.name);
      setPrice(productToEdit.price);
      setInstructorName(productToEdit.instructorName || "");
      setInstructorTitle(productToEdit.instructorTitle || "");
      setThumbnailImage(productToEdit.thumbnail || ""); 
      setInstructorAvatar(productToEdit.instructorAvatar || ""); 
      setDescription(productToEdit.description || "");
    } else {
      setName("");
      setPrice("");
      setInstructorName("");
      setInstructorTitle("");
      setThumbnailImage("");
      setInstructorAvatar("");
      setDescription("");
    }
  }, [editId, products]);

  const handleThumbnailChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setThumbnailImage(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setInstructorAvatar(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !price.trim()) return;

    const productData = {
      name,
      price, 
      instructorName,
      instructorTitle,
      thumbnail: thumbnailImage || placeholderThumbnail, 
      instructorAvatar: instructorAvatar || placeholderAvatar,
      description,
    };

    if (editId) {
      editProduct({ ...productData, id: editId });
      setEditId(null);
    } else {
      addProduct(productData);
    }
    setName("");
    setPrice("");
    setInstructorName("");
    setInstructorTitle("");
    setThumbnailImage("");
    setInstructorAvatar("");
    setDescription("");
  };

  const handleEdit = (product) => {
    setEditId(product.id);
  };

  const handleDelete = (id) => {
    deleteProduct(id);
  };

  return (
    <div className="body">
      <Header type="home" /> 
      <main className="main-content">
        <div className="admin-page-container">
          <div className="admin-content-wrapper">
            <div className="admin-header">
              <h1 className="admin-title">Manajemen Produk</h1>
              <p className="admin-subtitle">
                Tambah, edit, atau hapus produk dari daftar Anda.
              </p>
            </div>

            <div className="product-form-card">
              <h2 className="product-form-title">
                {editId ? "Edit Produk" : "Tambah Produk Baru"}
              </h2>
              <form onSubmit={handleSubmit} className="product-form">
                <div className="form-group">
                  <label htmlFor="productName" className="form-label">Nama Produk</label>
                  <input
                    id="productName"
                    type="text"
                    placeholder="Contoh: REACT JS"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="form-input"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="productDescription" className="form-label">Deskripsi Produk</label>
                  <textarea
                    id="productDescription"
                    placeholder="Contoh: Mulai transformasi dengan instruktur profesional, harga yang terjangkau, dan kurikulum terbaik"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="form-input"
                    rows="3"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="instructorName" className="form-label">Nama Instruktur</label>
                  <input
                    id="instructorName"
                    type="text"
                    placeholder="Contoh: Dewi Ghoiriyah"
                    value={instructorName}
                    onChange={(e) => setInstructorName(e.target.value)}
                    className="form-input"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="instructorTitle" className="form-label">Gelar Instruktur</label>
                  <input
                    id="instructorTitle"
                    type="text"
                    placeholder="Contoh: Senior Developer di Google"
                    value={instructorTitle}
                    onChange={(e) => setInstructorTitle(e.target.value)}
                    className="form-input"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="thumbnailImage" className="form-label">Unggah Gambar Thumbnail</label>
                  <input
                    id="thumbnailImage"
                    type="file"
                    accept="image/*"
                    onChange={handleThumbnailChange}
                    className="form-input"
                  />
                  {thumbnailImage && (
                    <img src={thumbnailImage} alt="Thumbnail Preview" className="image-preview" />
                  )}
                </div>
                <div className="form-group">
                  <label htmlFor="instructorAvatar" className="form-label">Unggah Avatar Instruktur</label>
                  <input
                    id="instructorAvatar"
                    type="file"
                    accept="image/*"
                    onChange={handleAvatarChange}
                    className="form-input"
                  />
                  {instructorAvatar && (
                    <img src={instructorAvatar} alt="Avatar Preview" className="image-preview" />
                  )}
                </div>
                <div className="form-group">
                  <label htmlFor="productPrice" className="form-label">Harga (Rp)</label>
                  <input
                    id="productPrice"
                    type="text"
                    placeholder="Contoh: 300K"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    className="form-input"
                  />
                </div>
                <div className="form-submit-button">
                  <button type="submit" className="button button-primary">
                    {editId ? "Simpan Perubahan" : "Tambah Produk"}
                  </button>
                </div>
              </form>
            </div>

            <div className="product-list-grid">
              {products.length > 0 ? (
                products.map((product) => (
                  <div key={product.id} className="product-card">
                    <img
                      src={product.thumbnail || placeholderThumbnail}
                      alt={product.name}
                      className="product-image"
                    />
                    <div className="product-info">
                      <h3 className="product-name">
                        {product.name}
                      </h3>
                      <p className="product-price">
                        Rp {product.price}
                      </p>
                    </div>
                    <div className="product-actions">
                      <button onClick={() => handleEdit(product)} className="button-action button-edit">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="button-icon"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.5L16.732 3.732z"
                          />
                        </svg>
                        Edit
                      </button>
                      <button onClick={() => handleDelete(product.id)} className="button-action button-delete">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="button-icon"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                          />
                        </svg>
                        Hapus
                      </button>
                    </div>
                  </div>
                ))
              ) : (
                <div className="no-products-message">
                  <div className="no-products-content">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="no-products-icon"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"
                      />
                    </svg>
                    <p className="no-products-text-bold">Belum ada produk</p>
                    <p className="no-products-text">
                      Gunakan formulir di atas untuk menambahkan produk pertama Anda.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
      <Footer /> 
    </div>
  );
}