import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Box, Typography, Button, Divider, Chip, Stack } from "@mui/material";
import { getSchoolById } from "../services/schoolService";

const modalRoot = document.getElementById("modal-root");

const SchoolModal = ({ id, onClose }) => {
  const [school, setSchool] = useState(null);

  useEffect(() => {
    getSchoolById(id).then((res) => setSchool(res.data));
  }, [id]);

  if (!school) return null;

  return createPortal(
    <Box
      sx={{
        position: "fixed",
        top: "50%",
        left: "50%",
        transform: "translate(-50%, -50%)",
        bgcolor: "white",
        p: 4,
        width: { xs: "90%", md: 600 },
        maxHeight: "80vh",
        overflowY: "auto",
        boxShadow: 24,
        borderRadius: 2,
      }}
    >
      {/* Image */}
      {school.image && (
        <Box
          component="img"
          src={`http://localhost:5000/${school.image}`}
          alt={school.name}
          sx={{ width: "100%", height: 250, objectFit: "cover", mb: 2 }}
        />
      )}

      {/* Basic Info */}
      <Typography variant="h5" gutterBottom>
        {school.name}
      </Typography>

      <Typography variant="body1">📍 {school.address}</Typography>

      <Typography variant="body2" sx={{ mt: 1 }}>
        📞 {school.contact}
      </Typography>

      {school.email && (
        <Typography variant="body2">✉ {school.email}</Typography>
      )}

      <Divider sx={{ my: 2 }} />

      {/* Description */}
      {school.description && (
        <>
          <Typography variant="h6">About School</Typography>
          <Typography variant="body2" sx={{ mb: 2 }}>
            {school.description}
          </Typography>
        </>
      )}

      {/* Fees */}
      {school.fees && (
        <Typography variant="body1">💰 Fees: {school.fees}</Typography>
      )}

      {/* Principal */}
      {school.principalName && (
        <Typography variant="body1">
          👨‍🏫 Principal: {school.principalName}
        </Typography>
      )}

      {/* Established */}
      {school.establishedYear && (
        <Typography variant="body1">
          📅 Established: {school.establishedYear}
        </Typography>
      )}

      {/* Facilities */}
      {school.facilities && school.facilities.length > 0 && (
        <>
          <Typography variant="h6" sx={{ mt: 2 }}>
            Facilities
          </Typography>

          <Stack direction="row" spacing={1} flexWrap="wrap">
            {school.facilities.map((facility, index) => (
              <Chip key={index} label={facility} sx={{ mt: 1 }} />
            ))}
          </Stack>
        </>
      )}

      <Button variant="contained" onClick={onClose} sx={{ mt: 3 }} fullWidth>
        Close
      </Button>
    </Box>,
    modalRoot,
  );
};

export default SchoolModal;
