import RHFAutocomplete from "@/components/RHFAutocomplete";
import { Stack, TextField } from "@mui/material";
import { useFormContext } from "react-hook-form";
import { Schema } from "../@types/schema";
import { useStates } from "../service/queries";
export default function Users() {
  const {
    register,
    formState: { errors },
  } = useFormContext<Schema>();

  const statesQuery = useStates();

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
        options={statesQuery?.data}
      />
    </Stack>
  );
}
