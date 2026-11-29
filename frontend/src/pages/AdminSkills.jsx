import { useEffect, useState } from "react";
import AdminNav from "../components/AdminNav";
import { skillsAPI } from "../services/api";
import "./Admin.css";

const emptyForm = { name: "", icon: "code", level: 80, order: 0 };

const ICON_OPTIONS = [
  "react",
  "javascript",
  "css",
  "html",
  "bootstrap",
  "github",
  "vscode",
  "node",
  "express",
  "mongodb",
  "python",
  "figma",
  "code",
];

export default function AdminSkills() {
  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(false);
  const [editId, setEditId] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);
  const [alert, setAlert] = useState({ type: "", text: "" });

  const showAlert = (type, text) => {
    setAlert({ type, text });
    setTimeout(() => setAlert({ type: "", text: "" }), 4000);
  };

  const fetchSkills = async () => {
    try {
      const res = await skillsAPI.getAll();
      setSkills(res.data);
    } catch {
      showAlert("error", "Failed to load skills.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSkills();
  }, []);

  const openAddModal = () => {
    setForm(emptyForm);
    setEditId(null);
    setModal(true);
  };

  const openEditModal = (skill) => {
    setForm({
      name: skill.name,
      icon: skill.icon || "code",
      level: skill.level ?? 80,
      order: skill.order ?? 0,
    });
    setEditId(skill._id);
    setModal(true);
  };

  const closeModal = () => {
    setModal(false);
    setEditId(null);
    setForm(emptyForm);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);

    const payload = {
      name: form.name.trim(),
      icon: form.icon,
      level: Number(form.level),
      order: Number(form.order),
    };

    try {
      if (editId) {
        await skillsAPI.update(editId, payload);
        showAlert("success", "Skill updated successfully!");
      } else {
        await skillsAPI.create(payload);
        showAlert("success", "Skill added successfully!");
      }
      closeModal();
      fetchSkills();
    } catch (err) {
      showAlert("error", err.response?.data?.message || "Save failed.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Delete "${name}"?`)) return;
    try {
      await skillsAPI.delete(id);
      showAlert("success", "Skill deleted.");
      fetchSkills();
    } catch {
      showAlert("error", "Delete failed.");
    }
  };

  return (
    <div className="admin-page">
      <AdminNav />
      <div className="admin-content">
        <h1 className="admin-page-title">
          Manage <span>Skills</span>
        </h1>

        {alert.text && (
          <div className={`admin-alert admin-alert-${alert.type}`}>{alert.text}</div>
        )}

        <div className="admin-section-header">
          <h2>{skills.length} skill{skills.length !== 1 ? "s" : ""}</h2>
          <button className="admin-btn admin-btn-primary" onClick={openAddModal}>
            + Add Skill
          </button>
        </div>

        {loading ? (
          <p style={{ color: "#888" }}>Loading skills...</p>
        ) : (
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Icon</th>
                  <th>Level</th>
                  <th>Order</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {skills.length === 0 ? (
                  <tr>
                    <td colSpan={5} style={{ textAlign: "center", color: "#555", padding: "40px" }}>
                      No skills yet. Click "+ Add Skill" to get started.
                    </td>
                  </tr>
                ) : (
                  skills.map((skill) => (
                    <tr key={skill._id}>
                      <td style={{ fontWeight: 600, color: "#fff" }}>{skill.name}</td>
                      <td>{skill.icon || "code"}</td>
                      <td>
                        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                          <div
                            style={{
                              width: 80,
                              height: 5,
                              background: "#222",
                              borderRadius: 99,
                              overflow: "hidden",
                            }}
                          >
                            <div
                              style={{
                                width: `${Math.min(100, Math.max(0, Number(skill.level) || 0))}%`,
                                height: "100%",
                                background: "#ff2d2d",
                              }}
                            />
                          </div>
                          <span>{skill.level}%</span>
                        </div>
                      </td>
                      <td>{skill.order}</td>
                      <td>
                        <div style={{ display: "flex", gap: 8 }}>
                          <button
                            className="admin-btn admin-btn-secondary"
                            style={{ padding: "6px 14px", fontSize: "0.85rem" }}
                            onClick={() => openEditModal(skill)}
                          >
                            Edit
                          </button>
                          <button
                            className="admin-btn admin-btn-danger"
                            style={{ padding: "6px 14px", fontSize: "0.85rem" }}
                            onClick={() => handleDelete(skill._id, skill.name)}
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {modal && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h2>{editId ? "Edit" : "Add"} <span>Skill</span></h2>

            <form className="admin-form" onSubmit={handleSubmit}>
              <div>
                <label>Skill name *</label>
                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="e.g. React"
                  required
                />
              </div>

              <div className="form-row">
                <div>
                  <label>Icon</label>
                  <select name="icon" value={form.icon} onChange={handleChange}>
                    {ICON_OPTIONS.map((icon) => (
                      <option key={icon} value={icon}>
                        {icon}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label>Level (%)</label>
                  <input
                    type="number"
                    name="level"
                    min="0"
                    max="100"
                    value={form.level}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div>
                <label>Display order</label>
                <input
                  type="number"
                  name="order"
                  value={form.order}
                  onChange={handleChange}
                />
              </div>

              <div className="admin-form-actions">
                <button
                  type="button"
                  className="admin-btn admin-btn-secondary"
                  onClick={closeModal}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="admin-btn admin-btn-primary"
                  disabled={saving}
                >
                  {saving ? "Saving..." : editId ? "Update" : "Add Skill"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
