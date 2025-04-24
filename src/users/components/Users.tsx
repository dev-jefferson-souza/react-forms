import RHFAutocomplete from "@/components/RHFAutocomplete";
import { Stack, TextField } from "@mui/material";
import { useFormContext } from "react-hook-form";
import { Schema } from "../@types/schema";
export default function Users() {
  const {
    register,
    formState: { errors },
  } = useFormContext<Schema>();

  return (
    <Stack gap={2}>
      <TextField
        {...register("name")}
        label="Name"
        error={!!errors.name}
        helperText={errors.name?.message}
      />
      <TextField
        {...register("email")}
        label="Email"
        error={!!errors.email}
        helperText={errors.email?.message}
      />
      <RHFAutocomplete<Schema>
        name="state"
        label="States"
        options={[
          { id: "1", label: "California" },
          { id: "2", label: "Texas" },
          { id: "3", label: "Florida" },
          { id: "4", label: "New York" },
          { id: "5", label: "Orlando" },
        ]}
      />
    </Stack>
  );
}
