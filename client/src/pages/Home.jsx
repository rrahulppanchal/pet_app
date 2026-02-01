import { useCallback, useEffect, useState } from "react";
import { Alert, CircularProgress, Grid, Stack, Typography } from "@mui/material";

import http from "../api/http";
import PetCard from "../components/PetCard";
import PetFilter from "../components/PetFilter";
import Pagination from "../components/Pagination";

const defaultFilters = {
  search: "",
  species: "",
  breed: "",
  age: "",
  status: "",
};

const Home = () => {
  const [filters, setFilters] = useState(defaultFilters);
  const [pets, setPets] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchPets = useCallback(
    async (page = 1) => {
      setLoading(true);
      setError("");
      try {
        const params = { page };
        Object.entries(filters).forEach(([key, value]) => {
          if (value) {
            params[key] = value;
          }
        });
        const response = await http.get("/api/pets", { params });
        setPets(response.data.data);
        setPagination(response.data.pagination);
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load pets.");
      } finally {
        setLoading(false);
      }
    },
    [filters]
  );

  useEffect(() => {
    fetchPets(1);
  }, [fetchPets]);

  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const handleClear = () => {
    setFilters(defaultFilters);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    fetchPets(1);
  };

  const handlePageChange = (page) => {
    fetchPets(page);
  };

  return (
    <section>
      <Stack spacing={3}>
        <Typography variant="h4" fontWeight={700}>
          Find your new companion
        </Typography>
        <PetFilter
          filters={filters}
          onChange={handleFilterChange}
          onClear={handleClear}
          onSubmit={handleSubmit}
        />
        {loading && <CircularProgress />}
        {error && <Alert severity="error">{error}</Alert>}
        {!loading && pets.length === 0 && (
          <Typography>No pets found.</Typography>
        )}
        <Grid container spacing={3}>
          {pets.map((pet) => (
            <Grid item xs={12} sm={6} md={4} key={pet._id}>
              <PetCard pet={pet} />
            </Grid>
          ))}
        </Grid>
        <Pagination pagination={pagination} onPageChange={handlePageChange} />
      </Stack>
    </section>
  );
};

export default Home;
