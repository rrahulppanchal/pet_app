import { Box, Button, MenuItem, Paper, Stack, TextField } from "@mui/material";

const PetFilter = ({ filters, onChange, onClear, onSubmit }) => {
  return (
    <Paper component="form" onSubmit={onSubmit} sx={{ p: 2, mb: 3 }}>
      <Stack spacing={2}>
        <Box
          sx={{
            display: "grid",
            gap: 2,
            gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
          }}
        >
          <TextField
            label="Search"
            placeholder="Name, species, breed"
            value={filters.search}
            onChange={(event) => onChange("search", event.target.value)}
          />
          <TextField
            label="Species"
            value={filters.species}
            onChange={(event) => onChange("species", event.target.value)}
          />
          <TextField
            label="Breed"
            value={filters.breed}
            onChange={(event) => onChange("breed", event.target.value)}
          />
          <TextField
            label="Age"
            type="number"
            inputProps={{ min: 0 }}
            value={filters.age}
            onChange={(event) => onChange("age", event.target.value)}
          />
          <TextField
            select
            label="Status"
            value={filters.status}
            onChange={(event) => onChange("status", event.target.value)}
          >
            <MenuItem value="">All</MenuItem>
            <MenuItem value="Available">Available</MenuItem>
            <MenuItem value="Adopted">Adopted</MenuItem>
          </TextField>
        </Box>
        <Stack direction="row" spacing={2}>
          <Button variant="contained" type="submit">
            Apply Filters
          </Button>
          <Button variant="outlined" onClick={onClear}>
            Clear
          </Button>
        </Stack>
      </Stack>
    </Paper>
  );
};

export default PetFilter;
