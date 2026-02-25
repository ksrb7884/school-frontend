import {
  Card,
  CardMedia,
  CardContent,
  Typography,
  Button,
} from "@mui/material";

const SchoolCard = ({ school, onOpen }) => {
  return (
    <Card sx={{ maxWidth: 345 }}>
      <CardMedia
        component="img"
        height="200"
        image={`http://localhost:5000/${school.image}`}
      />
      <CardContent>
        <Typography variant="h6">{school.name}</Typography>
        <Typography variant="body2">{school.address}</Typography>
        <Button
          variant="contained"
          sx={{ mt: 2 }}
          onClick={() => onOpen(school._id)}
        >
          View Details
        </Button>
      </CardContent>
    </Card>
  );
};

export default SchoolCard;
