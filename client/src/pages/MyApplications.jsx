import { useEffect, useState } from "react";
import { Alert, Chip, Paper, Stack, Typography } from "@mui/material";

import http from "../api/http";

const MyApplications = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchApplications = async () => {
      try {
        const response = await http.get("/api/applications/my");
        setApplications(response.data);
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load applications.");
      } finally {
        setLoading(false);
      }
    };
    fetchApplications();
  }, []);

  return (
    <section>
      <Stack spacing={3}>
        <Typography variant="h4" fontWeight={700}>
          My Applications
        </Typography>
        {loading && <Typography color="text.secondary">Loading...</Typography>}
        {error && <Alert severity="error">{error}</Alert>}
        <Stack spacing={2}>
          {applications.map((application) => (
            <Paper key={application._id} sx={{ p: 2, display: "flex", gap: 2 }}>
              <Stack spacing={0.5} flex={1}>
                <Typography fontWeight={600}>{application.pet?.name}</Typography>
                <Typography variant="body2" color="text.secondary">
                  {application.pet?.species} · {application.pet?.breed}
                </Typography>
              </Stack>
              <Chip
                label={application.status}
                color={
                  application.status === "Approved"
                    ? "success"
                    : application.status === "Rejected"
                    ? "error"
                    : "warning"
                }
              />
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

export default MyApplications;
