import { Container, Typography } from "@mui/material";
import MultiStepForm from "../components/MultiStepForm";

const Admin = () => {
  return (
    <Container sx={{ mt: 5 }}>
      <Typography variant="h4" gutterBottom>
        Admin Panel
      </Typography>
      <MultiStepForm />
    </Container>
  );
};

export default Admin;
