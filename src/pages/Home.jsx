import { useEffect, useState } from "react";
import { Grid, Container, Typography } from "@mui/material";
import SchoolCard from "../components/SchoolCard";
import SchoolModal from "../components/SchoolModal";
import { getSchools } from "../services/schoolService";

const Home = () => {
  const [schools, setSchools] = useState([]);
  const [selectedId, setSelectedId] = useState(null);

  useEffect(() => {
    getSchools().then((res) => setSchools(res.data));
  }, []);

  return (
    <Container sx={{ mt: 5 }}>
      <Typography variant="h4" gutterBottom>
        Schools List
      </Typography>

      <Grid container spacing={3}>
        {schools.map((school) => (
          <Grid item xs={12} md={4} key={school._id}>
            <SchoolCard school={school} onOpen={setSelectedId} />
          </Grid>
        ))}
      </Grid>

      {selectedId && (
        <SchoolModal id={selectedId} onClose={() => setSelectedId(null)} />
      )}
    </Container>
  );
};

export default Home;
