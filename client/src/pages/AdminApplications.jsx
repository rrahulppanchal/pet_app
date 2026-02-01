import { useEffect, useState } from "react";
import {
  Alert,
  MenuItem,
  Paper,
  Stack,
  TextField,
  Typography,
} from "@mui/material";

import http from "../api/http";

const AdminApplications = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadApplications = async () => {
    setLoading(true);
    setError("");
    try {
      const response = await http.get("/api/applications/all");
      setApplications(response.data);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load applications.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadApplications();
  }, []);

  const handleStatusChange = async (id, status) => {
    try {
      await http.patch(`/api/applications/${id}`, { status });
      await loadApplications();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to update status.");
    }
  };

  return (
    <section>
      <Stack spacing={3}>
        <Typography variant="h4" fontWeight={700}>
          Manage Applications
        </Typography>
        {loading && <Typography color="text.secondary">Loading...</Typography>}
        {error && <Alert severity="error">{error}</Alert>}
        <Stack spacing={2}>
          {applications.map((application) => (
            <Paper key={application._id} sx={{ p: 2 }}>
              <Stack spacing={1.5}>
                <Stack>
                  <Typography fontWeight={600}>{application.pet?.name}</Typography>
                  <Typography variant="body2" color="text.secondary">
                    Applicant: {application.applicant?.name} ·{" "}
                    {application.applicant?.email}
                  </Typography>
                </Stack>
                <Stack direction="row" spacing={2} alignItems="center">
                  <TextField
                    select
                    label="Status"
                    value={application.status}
                    onChange={(event) =>
                      handleStatusChange(application._id, event.target.value)
                    }
                    size="small"
                  >
                    <MenuItem value="Pending">Pending</MenuItem>
                    <MenuItem value="Approved">Approved</MenuItem>
                    <MenuItem value="Rejected">Rejected</MenuItem>
                  </TextField>
                  <Typography variant="body2" color="text.secondary">
                    Current: {application.status}
                  </Typography>
                </Stack>
              </Stack>
            </Paper>
          ))}
          {!loading && applications.length === 0 && (
            <Typography>No applications yet.</Typography>
          )}
        </Stack>
      </Stack>
    </section>
  );
};

export default AdminApplications;
