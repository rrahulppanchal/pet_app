import { Link } from "react-router-dom";
import {
  Card,
  CardActions,
  CardContent,
  CardMedia,
  Chip,
  Typography,
} from "@mui/material";

const PetCard = ({ pet }) => {
  return (
    <Card>
      {pet.imageUrl ? (
        <CardMedia component="img" height="180" image={pet.imageUrl} alt={pet.name} />
      ) : (
        <CardMedia
          component="div"
          sx={{
            height: 180,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            bgcolor: "grey.200",
            color: "text.secondary",
          }}
        >
          No image
        </CardMedia>
      )}
      <CardContent>
        <Typography variant="h6" gutterBottom>
          {pet.name}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {pet.species} · {pet.breed} · {pet.age} yrs
        </Typography>
        <Chip
          sx={{ mt: 1 }}
          color={pet.status === "Available" ? "success" : "default"}
          label={pet.status}
          size="small"
        />
      </CardContent>
      <CardActions sx={{ px: 2, pb: 2 }}>
        <Link to={`/pets/${pet._id}`} style={{ textDecoration: "none" }}>
          <Chip label="View Details" color="primary" clickable />
        </Link>
      </CardActions>
    </Card>
  );
};

export default PetCard;
