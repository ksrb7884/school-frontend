import { useState } from "react";
import { Box, TextField, Button, Typography } from "@mui/material";
import { createSchool } from "../services/schoolService";

const MultiStepForm = () => {
  const [step, setStep] = useState(1);

  const [form, setForm] = useState({
    name: "",
    address: "",
    contact: "",
    description: "",
    fees: "",
    principalName: "",
    establishedYear: "",
    image: null,
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleFile = (e) => {
    setForm({ ...form, image: e.target.files[0] });
  };

  const handleSubmit = async () => {
    const formData = new FormData();
    Object.keys(form).forEach((key) => {
      formData.append(key, form[key]);
    });

    await createSchool(formData);
    alert("School Created Successfully");

    // reset after submit
    setForm({
      name: "",
      address: "",
      contact: "",
      description: "",
      fees: "",
      principalName: "",
      establishedYear: "",
      image: null,
    });

    setStep(1);
  };

  return (
    <Box>
      <Typography variant="h6" gutterBottom>
        Step {step} of 7
      </Typography>

      {step === 1 && (
        <TextField
          label="School Name"
          name="name"
          fullWidth
          value={form.name}
          onChange={handleChange}
        />
      )}

      {step === 2 && (
        <TextField
          label="Address"
          name="address"
          fullWidth
          value={form.address}
          onChange={handleChange}
        />
      )}

      {step === 3 && (
        <TextField
          label="Contact"
          name="contact"
          fullWidth
          value={form.contact}
          onChange={handleChange}
        />
      )}

      {step === 4 && (
        <TextField
          label="Description"
          name="description"
          fullWidth
          value={form.description}
          onChange={handleChange}
        />
      )}

      {step === 5 && (
        <TextField
          label="Fees"
          name="fees"
          fullWidth
          value={form.fees}
          onChange={handleChange}
        />
      )}

      {step === 6 && (
        <TextField
          label="Principal Name"
          name="principalName"
          fullWidth
          value={form.principalName}
          onChange={handleChange}
        />
      )}

      {step === 7 && (
        <>
          <TextField
            label="Established Year"
            name="establishedYear"
            fullWidth
            value={form.establishedYear}
            onChange={handleChange}
            sx={{ mb: 2 }}
          />
          <input type="file" onChange={handleFile} />
        </>
      )}

      <Box sx={{ mt: 3 }}>
        {step > 1 && <Button onClick={() => setStep(step - 1)}>Back</Button>}

        {step < 7 ? (
          <Button
            variant="contained"
            onClick={() => setStep(step + 1)}
            sx={{ ml: 2 }}
          >
            Next
          </Button>
        ) : (
          <Button variant="contained" onClick={handleSubmit} sx={{ ml: 2 }}>
            Submit
          </Button>
        )}
      </Box>
    </Box>
  );
};

export default MultiStepForm;
