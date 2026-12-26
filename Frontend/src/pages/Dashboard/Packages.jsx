import { useState, useEffect } from "react";
import "./Packages.css";
import axios from "axios";
import {
  notifyPackageAdded,
  notifyPackageUpdated,
  notifyPackageDeleted,
} from "./NotificationEvents";

export const PACKAGE_CATEGORIES = [
  "Classic",
  "Wildlife",
  "Beach",
  "Heritage",
  "Premium",
];

const blank = {
  name: "",
  category: PACKAGE_CATEGORIES[0],
  duration: "",
  nights: "",
  destinations: "",
  activities: "",
  meals: false,
  airport_pickup: false,
  original_price: "",
  discount: "",
  coupon_code: "",
  highlights: [],
  rating: "",
  image: "",
};

const normalizePackage = (pkg) => ({
  ...pkg,
  duration: Number(pkg.duration || 0),
  nights: Number(pkg.nights || 0),
  hotel_stars: Number(pkg.hotel_stars || 0),
  activities: Number(pkg.activities || 0),
  meals: Boolean(Number(pkg.meals)),
  airport_pickup: Boolean(Number(pkg.airport_pickup)),
  transfers: Boolean(Number(pkg.transfers)),
  price: Number(pkg.price || 0),
  original_price: Number(pkg.original_price || 0),
  emi_price: Number(pkg.emi_price || 0),
  discount: Number(pkg.discount || 0),
  rating: Number(pkg.rating || 0),
  includes: Array.isArray(pkg.includes)
    ? pkg.includes
    : pkg.includes
    ? pkg.includes.split(",").map((s) => s.trim()).filter(Boolean)
    : [],
  highlights: Array.isArray(pkg.highlights)
    ? pkg.highlights
    : pkg.highlights
    ? pkg.highlights.split(",").map((s) => s.trim()).filter(Boolean)
    : [],
});

function PackageModal({ packageItem, onSave, onClose }) {
  const [form, setForm] = useState(blank);
  const [imgStatus, setImgStatus] = useState("idle");
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (packageItem) {
      setForm({
        ...blank,
        ...packageItem,
        includes: Array.isArray(packageItem.includes)
          ? packageItem.includes
          : packageItem.includes
          ? packageItem.includes.split(",").map((s) => s.trim()).filter(Boolean)
          : [],
        highlights: Array.isArray(packageItem.highlights)
          ? packageItem.highlights
          : packageItem.highlights
          ? packageItem.highlights.split(",").map((s) => s.trim()).filter(Boolean)
          : [],
      });
    } else {
      setForm(blank);
    }
    setErrors({});
    setImgStatus("idle");
  }, [packageItem]);

  const setField = (k) => (e) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const handleSave = () => {
    const newErrors = {};

    if (!form.name.trim()) newErrors.name = "Package name is required";
    if (!form.duration) newErrors.duration = "Duration is required";
    if (!form.original_price) newErrors.original_price = "Original price is required";
    if (!form.rating) newErrors.rating = "Rating is required";
    if (!form.image.trim()) newErrors.image = "Image URL is required";

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      onSave(form);
    }
  };

  return (
    <div className="modal-overlays" onClick={onClose}>
      <div className="modal-boxs" onClick={(e) => e.stopPropagation()}>
        <h2 className="modal-title">
          {packageItem ? "Edit package" : "Add package"}
        </h2>

        <div className="form-grid">
          <div className="full-span">
            <label className="label">Package name</label>
            <input
              className={`inputs ${errors.name ? "inputs-error" : ""}`}
              value={form.name}
              onChange={(e) => {
                setField("name")(e);
                setErrors((prev) => ({ ...prev, name: "" }));
              }}
            />
            {errors.name && <span className="error-text">{errors.name}</span>}
          </div>

<div className="category-field">
  <label className="label">Category</label>
  <select
    className="inputs"
    value={form.category}
    onChange={setField("category")}
  >
    {PACKAGE_CATEGORIES.map((c) => (
      <option key={c} value={c}>
        {c}
      </option>
    ))}
  </select>
</div>

          <div>
            <label className="label">Duration (days)</label>
            <input
              className={`inputs ${errors.duration ? "inputs-error" : ""}`}
              type="text"
              value={form.duration}
              onChange={(e) => {
                const value = e.target.value;
                if (/^\d*$/.test(value)) {
                  setForm((f) => ({ ...f, duration: value }));
                  setErrors((prev) => ({ ...prev, duration: "" }));
                }
              }}
            />
            {errors.duration && (
              <span className="error-text">{errors.duration}</span>
            )}
          </div>

          <div>
            <label className="label">Nights</label>
            <input
              className="inputs"
              type="text"
              value={form.nights}
              onChange={(e) => {
                const value = e.target.value;
                if (/^\d*$/.test(value)) {
                  setForm((f) => ({ ...f, nights: value }));
                }
              }}
            />
          </div>

          <div className="full-span">
            <label className="label">Destinations</label>
            <input
              className="inputs"
              value={form.destinations}
              onChange={setField("destinations")}
              placeholder="2N Munnar, 1N Thekkady, 1N Alleppey"
            />
          </div>

          

          <div>
            <label className="label">Activities</label>
            <input
              className="inputs"
              type="text"
              value={form.activities}
              onChange={(e) => {
                const value = e.target.value;
                if (/^\d*$/.test(value)) {
                  setForm((f) => ({ ...f, activities: value }));
                }
              }}
            />
          </div>

          <div>
            <label className="label">Original Price</label>
            <input
              className="inputs"
              type="text"
              value={form.original_price}
              onChange={(e) => {
                const value = e.target.value;
                if (/^\d*$/.test(value)) {
                  setForm((f) => ({ ...f, original_price: value }));
                }
              }}
            />
          </div>



          <div>
            <label className="label">Discount</label>
            <input
              className="inputs"
              type="text"
              value={form.discount}
              onChange={(e) => {
                const value = e.target.value;
                if (/^\d*$/.test(value)) {
                  setForm((f) => ({ ...f, discount: value }));
                }
              }}
            />
          </div>

          <div>
            <label className="label">Coupon Code</label>
            <input
              className="inputs"
              value={form.coupon_code}
              onChange={setField("coupon_code")}
            />
          </div>

          <div className="full-span">
            <label className="label">Highlights (comma separated)</label>
            <input
              className="inputs"
              value={form.highlights.join(", ")}
              onChange={(e) =>
                setForm((f) => ({
                  ...f,
                  highlights: e.target.value
                    .split(",")
                    .map((item) => item.trim())
                    .filter(Boolean),
                }))
              }
            />
          </div>

          <div className="full-span">
            <label>
              <input
                type="checkbox"
                checked={form.meals}
                onChange={(e) =>
                  setForm((f) => ({ ...f, meals: e.target.checked }))
                }
              />
              Meals
            </label>

            <label style={{ marginLeft: 20 }}>
              <input
                type="checkbox"
                checked={form.airport_pickup}
                onChange={(e) =>
                  setForm((f) => ({ ...f, airport_pickup: e.target.checked }))
                }
              />
              Airport Pickup
            </label>

    
          </div>


<div className="rating-field">
  <label className="label">Rating</label>
  <input
    className={`inputs ${errors.rating ? "inputs-error" : ""}`}
    type="text"
    value={form.rating}
    onChange={(e) => {
      const value = e.target.value;
      if (/^\d*\.?\d*$/.test(value)) {
        setForm((f) => ({ ...f, rating: value }));
        setErrors((prev) => ({ ...prev, rating: "" }));
      }
    }}
  />
  {errors.rating && (
    <span className="error-text">{errors.rating}</span>
  )}
</div>

<div className="image-field">
  <label className="label">Image URL</label>
  <input
    className={`inputs ${errors.image ? "inputs-error" : ""}`}
    value={form.image}
    onChange={(e) => {
      setField("image")(e);
      setImgStatus("idle");
      setErrors((prev) => ({ ...prev, image: "" }));
    }}
    placeholder="https://example.com/image.jpg"
  />

  {errors.image && (
    <span className="error-text">{errors.image}</span>
  )}

  {form.image && imgStatus !== "error" && (
    <img
      src={form.image}
      alt="Preview"
      className="image-preview"
      onLoad={() => setImgStatus("ok")}
      onError={() => setImgStatus("error")}
    />
  )}

  {imgStatus === "error" && (
    <p className="error-text">
      Could not load image. Check the URL.
    </p>
  )}
</div>
        </div>

        <div className="modal-actions">
          <button type="button" className="btn btn--outlines" onClick={onClose}>
            Cancel
          </button>
          <button
            type="button"
            className="btn btn--primarys"
            onClick={handleSave}
          >
            Save package
          </button>
        </div>
      </div>
    </div>
  );
}

function PackageCard({ p, onOpen }) {
  const destinations = p.destinations ? p.destinations.split(",") : [];
  const highlights = Array.isArray(p.highlights) ? p.highlights : [];

  return (
    <div className="travel-card" onClick={onOpen} role="button" tabIndex={0}>
      <img src={p.image} alt={p.name} className="travel-card-image" />
      <div className="travel-card-body">
        <div className="travel-header">
          <h3>{p.name}</h3>
          <span className="duration-badge">{p.nights}N/{p.duration}D</span>
        </div>

        <p className="travel-destination">{destinations.join(" • ")}</p>

        <hr />

        <div className="travel-info">
      
          {p.airport_pickup && <span>• Airport Pickup & Drop</span>}
          {p.meals && <span>• Selected Meals</span>}
          
          <span>• {p.activities} Activities</span>
        </div>

        <div className="travel-highlights">
          {highlights.map((item, index) => (
            <p key={index}>✓ {item}</p>
          ))}
        </div>

        <div className="travel-price-box">
        
          <div>
            <h2>₹{Number(p.original_price).toLocaleString("en-IN")}</h2>
            <small>
              Total Price ₹{Number(p.original_price).toLocaleString("en-IN")}
            </small>
          </div>
        </div>

        {p.discount > 0 && (
          <div className="travel-offer">
            Extra ₹{Number(p.discount).toLocaleString("en-IN")} off{" "}
            {p.coupon_code && (
              <>
                Use Code <b>{p.coupon_code}</b>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function PackageDetailModal({ packageItem, onClose, onEdit, onDelete }) {
  const [confirmingDelete, setConfirmingDelete] = useState(false);

  return (
    <div className="modal-overlays" onClick={onClose}>
      <div className="modal-boxs detail-modal-box" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="detail-close-btn" onClick={onClose}>
          ✕
        </button>

        <div className="detail-image-wrap">
          <img src={packageItem.image} alt={packageItem.name} className="detail-image" />
          <span className="cat-badge detail-badge">{packageItem.category}</span>
        </div>

        <div className="detail-body">
          <h2 className="detail-name">{packageItem.name}</h2>

          <div className="detail-meta-row">
            <span className="detail-meta-item">
              {packageItem.nights}N/{packageItem.duration}D
            </span>
            <span className="pkg-rating">★ {packageItem.rating}</span>
            <span className="pkg-price detail-price">
              ₹{Number(packageItem.original_price).toLocaleString("en-IN")}
            </span>
          </div>

          {packageItem.discount > 0 && (
            <div className="travel-offer">
              Extra ₹{Number(packageItem.discount).toLocaleString("en-IN")} off{" "}
              {packageItem.coupon_code && (
                <>
                  Use Code <b>{packageItem.coupon_code}</b>
                </>
              )}
            </div>
          )}

          <div className="detail-includes-block">
            <h3 className="detail-section-label">Highlights</h3>
            {packageItem.highlights.length ? (
              <ul className="detail-includes-list">
                {packageItem.highlights.map((item, i) => (
                  <li key={i}>✓ {item}</li>
                ))}
              </ul>
            ) : (
              <p className="detail-includes-empty">No highlights listed</p>
            )}
          </div>

          {confirmingDelete ? (
            <div className="detail-confirm-row">
              <span className="detail-confirm-text">Delete this package?</span>
              <div className="pkg-actions">
                <button
                  type="button"
                  className="btn btn--outlines"
                  onClick={() => setConfirmingDelete(false)}
                >
                  Keep it
                </button>
                <button type="button" className="btn btn--danger" onClick={onDelete}>
                  Yes, delete
                </button>
              </div>
            </div>
          ) : (
            <div className="modal-actions detail-actions">
              <button type="button" className="btn btn--danger" onClick={() => setConfirmingDelete(true)}>
                🗑️ Delete
              </button>
              <button type="button" className="btn btn--primarys" onClick={onEdit}>
                ✏️ Edit package
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function PackageTableRow({ p, onOpen }) {
  const destinations = p.destinations ? p.destinations.split(",").map((s) => s.trim()).filter(Boolean) : [];
  const highlights = Array.isArray(p.highlights) ? p.highlights : [];

  return (
    <tr className="pkg-table-row" onClick={onOpen} role="button" tabIndex={0}>
      <td>
        <div className="pkg-name-cell">
          <img src={p.image} alt={p.name} className="pkg-thumb" />
          <div>
            <strong className="pkg-name">{p.name}</strong>
            <div className="cat-badge">{p.category}</div>
          </div>
        </div>
      </td>

      <td>
        {destinations.length ? destinations.join(" • ") : "—"}
      </td>

      <td>
        <span className="duration-badge">{p.nights}N/{p.duration}D</span>
      </td>

      <td>
        <div className="travel-info">
          {p.airport_pickup && <span>• Airport Pickup & Drop</span>}
          {p.meals && <span>• Selected Meals</span>}
          <span>• {p.activities} Activities</span>
        </div>
      </td>

      <td>
        {highlights.length ? (
          <div className="travel-highlights">
            {highlights.map((item, index) => (
              <p key={index}>✓ {item}</p>
            ))}
          </div>
        ) : (
          "—"
        )}
      </td>

      <td>
        <div>
          <h2 style={{ margin: 0 }}>₹{Number(p.original_price).toLocaleString("en-IN")}</h2>
          {p.discount > 0 && (
            <div className="travel-offer">
              Extra ₹{Number(p.discount).toLocaleString("en-IN")} off{" "}
              {p.coupon_code && (
                <>
                  Use Code <b>{p.coupon_code}</b>
                </>
              )}
            </div>
          )}
        </div>
      </td>

      <td>★ {p.rating}</td>
    </tr>
  );
}

export default function TouristPackages({ packages, setPackages }) {
  const [modal, setModal] = useState(null);
  const [detail, setDetail] = useState(null);
  const [search, setSearch] = useState("");
  const [view, setView] = useState("table");

  const filtered = packages.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.category.toLowerCase().includes(search.toLowerCase())
  );

  const handleSave = async (form) => {
const payload = {
  name: form.name,
  category: form.category,
  duration: Number(form.duration),
  nights: Number(form.nights),
  destinations: form.destinations,
  activities: Number(form.activities),
  meals: form.meals ? 1 : 0,
  airport_pickup: form.airport_pickup ? 1 : 0,
  original_price: Number(form.original_price),
  discount: Number(form.discount),
  coupon_code: form.coupon_code,
  highlights: form.highlights,
  rating: Number(form.rating),
  image: form.image,
};

    try {
      if (modal === "add") {
        await axios.post("http://localhost:4000/packages", payload);
        notifyPackageAdded(form.name);
      } else {
        await axios.put(`http://localhost:4000/packages/${modal.id}`, payload);
        notifyPackageUpdated(form.name);
      }

      const res = await axios.get("http://localhost:4000/packages");
      setPackages((res.data.packages || []).map(normalizePackage));
      setModal(null);
    } catch (error) {
      console.log(error);
      alert("Failed to save package");
    }
  };

  const handleDeleteFromDetail = async () => {
    if (!detail) return;

    try {
      await axios.delete(`http://localhost:4000/packages/${detail.id}`);
      const res = await axios.get("http://localhost:4000/packages");
      setPackages((res.data.packages || []).map(normalizePackage));
      notifyPackageDeleted(detail.name);
      setDetail(null);
    } catch (error) {
      console.error(error);
      alert("Failed to delete package");
    }
  };

  return (
    <div className="page">
      <div className="page-title-box">
        <h1 className="page-title">Tourist Packages</h1>
      </div>

      <div className="card">
        <div className="pkg-toolbar">
          <div className="pkg-search-wrap">
            <input
              className="inputs pkg-searches"
              placeholder="Search by name or category…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="view-toggle" role="group" aria-label="Choose view">
            <button
              type="button"
              className={`view-toggle-btn ${view === "table" ? "is-active" : ""}`}
              onClick={() => setView("table")}
            >
              ☰ Table
            </button>
            <button
              type="button"
              className={`view-toggle-btn ${view === "grid" ? "is-active" : ""}`}
              onClick={() => setView("grid")}
            >
              ▦ Grid
            </button>
          </div>

          <button className="btn btn--primarys pkg-add-btn" onClick={() => setModal("add")}>
            + Add package
          </button>
        </div>

        {view === "table" ? (
          <div className="pkg-table-wrapper">
            {filtered.length === 0 ? (
              <p className="pkg-grid-empty">No packages match your search.</p>
            ) : (
              <table className="table pkg-table">
                <thead>
                  <tr>
                    <th>Package</th>
                    <th>Destinations</th>
                    <th>Duration</th>
                    <th>Info</th>
                    <th>Highlights</th>
                    <th>Price</th>
                    <th>Rating</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((p) => (
                    <PackageTableRow key={p.id} p={p} onOpen={() => setDetail(p)} />
                  ))}
                </tbody>
              </table>
            )}
          </div>
        ) : (
          <div className="pkg-grid">
            {filtered.length === 0 ? (
              <p className="pkg-grid-empty">No packages match your search.</p>
            ) : (
              filtered.map((p) => (
                <PackageCard key={p.id} p={p} onOpen={() => setDetail(p)} />
              ))
            )}
          </div>
        )}
      </div>

      {detail && (
        <PackageDetailModal
          packageItem={detail}
          onClose={() => setDetail(null)}
          onEdit={() => {
            setModal(detail);
            setDetail(null);
          }}
          onDelete={handleDeleteFromDetail}
        />
      )}

      {modal && (
        <PackageModal
          key={modal === "add" ? "add" : modal.id}
          packageItem={modal === "add" ? null : modal}
          onSave={handleSave}
          onClose={() => setModal(null)}
        />
      )}
    </div>
  );
}