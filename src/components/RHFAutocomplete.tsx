import { Option } from "@/users/@types/option";
import { CheckBox, CheckBoxOutlineBlank } from "@mui/icons-material";
import { Autocomplete, Box, Checkbox, TextField } from "@mui/material";
import { Controller, FieldValues, Path, useFormContext } from "react-hook-form";

type Props<T extends FieldValues> = {
  name: Path<T>;
  options?: Option[];
  label: string;
};

export default function RHFAutocomplete<T extends FieldValues>({
  name,
  options = [],
  label,
}: Readonly<Props<T>>) {
  const { control } = useFormContext();

  return (
    <Controller
      control={control}
      name={name}
      render={({ field: { value, onChange, ref }, fieldState: { error } }) => (
        <Autocomplete
          multiple
          disableCloseOnSelect
          options={options}
          onChange={(_, newValue) => onChange(newValue.map(({ id }) => id))}
          value={value?.map((id: string) =>
            options.find((item) => item.id === id)
          )}
          getOptionLabel={(option: Option) =>
            options.find((item) => item.id === option.id)?.label ?? ""
          }
          isOptionEqualToValue={(option, updatedOption) =>
            option.id === updatedOption.id
          }
          renderInput={(params) => (
            <TextField
              {...params}
              fullWidth
              inputRef={ref}
              error={!!error}
              helperText={error?.message}
              label={label}
            />
          )}
          renderOption={(props, option, { selected }) => {
            const { key, ...rest } = props;
            return (
              <Box key={key} component="li" {...rest}>
                <Checkbox
                  icon={<CheckBoxOutlineBlank />}
                  checkedIcon={<CheckBox />}
                  checked={selected}
                />
                {option.label}
              </Box>
            );
          }}
        />
      )}
    />
  );
}
