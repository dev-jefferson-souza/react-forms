import { RHFRadioGroup } from "@/components/RadioGroup";
import RHFAutocomplete from "@/components/RHFAutocomplete";
import { RHFToggleButtonGroup } from "@/components/RHFToggleButtonGroup";
import { Stack, TextField } from "@mui/material";
import { useEffect } from "react";
import { useFormContext } from "react-hook-form";
import { Schema } from "../@types/schema";
import { useGenders, useLanguages, useStates } from "../service/queries";
export default function Users() {
  const {
    register,
    formState: { errors },
    watch,
  } = useFormContext<Schema>();

  const statesQuery = useStates();
  const languagesQuery = useLanguages();
  const genderQuery = useGenders();

  useEffect(() => {
    const sub = watch((value) => console.log(value));
    return () => sub.unsubscribe();
  }, [watch]);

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
      <RHFToggleButtonGroup<Schema>
        name="languageSpoken"
        options={languagesQuery.data}
      />
      <RHFRadioGroup<Schema>
        name="gender"
        options={genderQuery.data}
        label="Gender"
      />
    </Stack>
  );
}
