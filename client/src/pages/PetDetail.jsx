import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import {
  Alert,
  Box,
  Button,
  Chip,
  CircularProgress,
  Stack,
  TextField,
  Typography,
} from "@mui/material";

import http from "../api/http";
import { useAuth } from "../context/AuthContext";

const PetDetail = () => {
  const { id } = useParams();
  const { isAuthenticated, user } = useAuth();
  const [pet, setPet] = useState(null);
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState({ loading: false, error: "", success: "" });

  useEffect(() => {
    const fetchPet = async () => {
      try {
        const response = await http.get(`/api/pets/${id}`);
        setPet(response.data);
      } catch (error) {
        setStatus((prev) => ({
          ...prev,
          error: error.response?.data?.message || "Failed to load pet.",
        }));
      }
    };
    fetchPet();
  }, [id]);

  const handleApply = async () => {
    setStatus({ loading: true, error: "", success: "" });
    try {
      await http.post("/api/applications", { petId: id, message });
      setStatus({ loading: false, error: "", success: "Application submitted." });
      setMessage("");
    } catch (error) {
      setStatus({
        loading: false,
        error: error.response?.data?.message || "Failed to submit application.",
        success: "",
      });
    }
  };

  if (!pet) {
    return (
      <Stack alignItems="center" sx={{ py: 6 }}>
        <CircularProgress />
      </Stack>
    );
  }

  return (
    <Stack spacing={4}>
      <Box
        sx={{
          display: "grid",
          gap: 3,
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
        }}
      >
        <Box
          sx={{
            borderRadius: 3,
            overflow: "hidden",
            bgcolor: "grey.100",
            minHeight: 320,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {pet.imageUrl ? (
            <Box component="img" src={pet.imageUrl} alt={pet.name} sx={{ width: "100%" }} />
          ) : (
            <Typography color="text.secondary">No image</Typography>
          )}
        </Box>
        <Stack spacing={2}>
          <Typography variant="h4" fontWeight={700}>
            {pet.name}
          </Typography>
          <Typography color="text.secondary">
            {pet.species} · {pet.breed} · {pet.age} yrs
          </Typography>
          <Typography>{pet.description || "No description provided."}</Typography>
          <Chip
            label={pet.status}
            color={pet.status === "Available" ? "success" : "default"}
            sx={{ width: "fit-content" }}
          />
          {isAuthenticated && user?.role !== "admin" && pet.status === "Available" && (
            <Stack spacing={2}>
              <TextField
                label="Application message"
                multiline
                rows={4}
                value={message}
                onChange={(event) => setMessage(event.target.value)}
              />
              <Button
                variant="contained"
                onClick={handleApply}
                disabled={status.loading}
              >
                {status.loading ? "Submitting..." : "Apply to Adopt"}
              </Button>
              {status.error && <Alert severity="error">{status.error}</Alert>}
              {status.success && <Alert severity="success">{status.success}</Alert>}
            </Stack>
          )}
          {!isAuthenticated && (
            <Alert severity="info">Login to apply for adoption.</Alert>
          )}
        </Stack>
      </Box>
    </Stack>
  );
};

export default PetDetail;
