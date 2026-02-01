import { useEffect, useState } from "react";
import {
  Alert,
  Box,
  Button,
  Divider,
  MenuItem,
  Paper,
  Stack,
  TextField,
  Typography,
} from "@mui/material";

import http from "../api/http";

const emptyForm = {
  name: "",
  species: "",
  breed: "",
  age: "",
  description: "",
  imageUrl: "",
  status: "Available",
};

const AdminPets = () => {
  const [pets, setPets] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [imageFile, setImageFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [status, setStatus] = useState({ loading: false, error: "", success: "" });

  const loadPets = async () => {
    try {
      const response = await http.get("/api/pets");
      setPets(response.data.data);
    } catch (error) {
      setStatus((prev) => ({
        ...prev,
        error: error.response?.data?.message || "Failed to load pets.",
      }));
    }
  };

  useEffect(() => {
    loadPets();
  }, []);

  useEffect(() => {
    if (!imageFile) {
      setPreviewUrl(form.imageUrl || "");
      return undefined;
    }
    const url = URL.createObjectURL(imageFile);
    setPreviewUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [imageFile, form.imageUrl]);

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleEdit = (pet) => {
    setEditingId(pet._id);
    setForm({
      name: pet.name,
      species: pet.species,
      breed: pet.breed,
      age: pet.age,
      description: pet.description || "",
      imageUrl: pet.imageUrl || "",
      status: pet.status,
    });
    setImageFile(null);
  };

  const handleCancel = () => {
    setEditingId(null);
    setForm(emptyForm);
    setImageFile(null);
  };

  const handleFileChange = (event) => {
    const file = event.target.files?.[0] || null;
    setImageFile(file);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatus({ loading: true, error: "", success: "" });
    try {
      const formData = new FormData();
      formData.append("name", form.name);
      formData.append("species", form.species);
      formData.append("breed", form.breed);
      formData.append("age", String(form.age));
      formData.append("description", form.description);
      formData.append("status", form.status);
      if (imageFile) {
        formData.append("image", imageFile);
      } else if (form.imageUrl) {
        formData.append("imageUrl", form.imageUrl);
      }

      if (editingId) {
        await http.put(`/api/pets/${editingId}`, formData);
        setStatus({ loading: false, error: "", success: "Pet updated." });
      } else {
        await http.post("/api/pets", formData);
        setStatus({ loading: false, error: "", success: "Pet created." });
      }
      handleCancel();
      await loadPets();
    } catch (error) {
      setStatus({
        loading: false,
        error: error.response?.data?.message || "Failed to save pet.",
        success: "",
      });
    }
  };

  const handleDelete = async (petId) => {
    setStatus({ loading: true, error: "", success: "" });
    try {
      await http.delete(`/api/pets/${petId}`);
      setStatus({ loading: false, error: "", success: "Pet removed." });
      await loadPets();
    } catch (error) {
      setStatus({
        loading: false,
        error: error.response?.data?.message || "Failed to delete pet.",
        success: "",
      });
    }
  };

  return (
    <Box
      sx={{
        display: "grid",
        gap: 3,
        gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
      }}
    >
      <Paper sx={{ p: 3 }}>
        <Stack spacing={2}>
          <Typography variant="h4" fontWeight={700}>
            {editingId ? "Edit Pet" : "Add New Pet"}
          </Typography>
          <Stack component="form" spacing={2} onSubmit={handleSubmit}>
            <TextField
              label="Name"
              value={form.name}
              onChange={(event) => handleChange("name", event.target.value)}
              required
            />
            <TextField
              label="Species"
              value={form.species}
              onChange={(event) => handleChange("species", event.target.value)}
              required
            />
            <TextField
              label="Breed"
              value={form.breed}
              onChange={(event) => handleChange("breed", event.target.value)}
              required
            />
            <TextField
              label="Age"
              type="number"
              inputProps={{ min: 0 }}
              value={form.age}
              onChange={(event) => handleChange("age", event.target.value)}
              required
            />
            <TextField
              label="Image URL (optional)"
              value={form.imageUrl}
              onChange={(event) => handleChange("imageUrl", event.target.value)}
              helperText="Use a URL or upload a file below"
            />
            <Button variant="outlined" component="label">
              Upload Image
              <input type="file" hidden accept="image/*" onChange={handleFileChange} />
            </Button>
            {previewUrl && (
              <Box
                component="img"
                src={previewUrl}
                alt="Pet preview"
                sx={{ width: "100%", borderRadius: 2, maxHeight: 220, objectFit: "cover" }}
              />
            )}
            <TextField
              label="Description"
              multiline
              rows={4}
              value={form.description}
              onChange={(event) => handleChange("description", event.target.value)}
            />
            <TextField
              select
              label="Status"
              value={form.status}
              onChange={(event) => handleChange("status", event.target.value)}
            >
              <MenuItem value="Available">Available</MenuItem>
              <MenuItem value="Adopted">Adopted</MenuItem>
            </TextField>
            {status.error && <Alert severity="error">{status.error}</Alert>}
            {status.success && <Alert severity="success">{status.success}</Alert>}
            <Stack direction="row" spacing={2}>
              <Button variant="contained" type="submit" disabled={status.loading}>
                {editingId ? "Update" : "Create"}
              </Button>
              {editingId && (
                <Button variant="outlined" onClick={handleCancel}>
                  Cancel
                </Button>
              )}
            </Stack>
          </Stack>
        </Stack>
      </Paper>
      <Paper sx={{ p: 3 }}>
        <Stack spacing={2}>
          <Typography variant="h5" fontWeight={600}>
            Pet Inventory
          </Typography>
          <Stack spacing={2}>
            {pets.map((pet) => (
              <Box key={pet._id} sx={{ display: "grid", gap: 1 }}>
                <Stack
                  direction={{ xs: "column", sm: "row" }}
                  spacing={2}
                  alignItems={{ xs: "flex-start", sm: "center" }}
                  justifyContent="space-between"
                >
                  <Box>
                    <Typography fontWeight={600}>{pet.name}</Typography>
                    <Typography variant="body2" color="text.secondary">
                      {pet.species} · {pet.breed} · {pet.age} yrs
                    </Typography>
                  </Box>
                  <Stack direction="row" spacing={1}>
                    <Button variant="outlined" onClick={() => handleEdit(pet)}>
                      Edit
                    </Button>
                    <Button
                      variant="contained"
                      color="error"
                      onClick={() => handleDelete(pet._id)}
                    >
                      Delete
                    </Button>
                  </Stack>
                </Stack>
                <Divider />
              </Box>
            ))}
            {pets.length === 0 && <Typography>No pets yet.</Typography>}
          </Stack>
        </Stack>
      </Paper>
    </Box>
  );
};

export default AdminPets;
