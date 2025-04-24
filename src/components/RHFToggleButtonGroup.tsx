import { Controller, FieldValues, Path, useFormContext } from "react-hook-form";

import { Option } from "@/users/@types/option";
import {
  Stack,
  ToggleButton,
  ToggleButtonGroup,
  Typography,
} from "@mui/material";

type Props<T extends FieldValues> = {
  name: Path<T>;
  options?: Option[];
};

export function RHFToggleButtonGroup<T extends FieldValues>({
  name,
  options = [],
}: Props<T>) {
  const { control } = useFormContext<T>();

  function retrieveValue(value: string[]) {
    const initialOptionId = options?.[0]?.id;

    return value.length ? value : [initialOptionId];
  }

  return (
    <Controller
      control={control}
      name={name}
      render={({
        field: { onChange, value, ...restField },
        fieldState: { error },
      }) => (
        <Stack gap={1}>
          <ToggleButtonGroup
            {...restField}
            value={retrieveValue(value)}
            onChange={(_, newValue) => newValue?.length && onChange(newValue)}
          >
            {options?.map((option) => (
              <ToggleButton value={option.id} key={option.id}>
                {option.label}
              </ToggleButton>
            ))}
          </ToggleButtonGroup>
          <Typography ml={2} fontSize="0.75rem" color={"error.main"}>
            {error?.message}
          </Typography>
        </Stack>
      )}
    ></Controller>
  );
}
