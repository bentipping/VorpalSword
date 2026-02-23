import * as React from "react";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { DateTimePicker } from "@mui/x-date-pickers/DateTimePicker";
const dayjs = require("dayjs");

export default function ConnectDateTimePicker({ disabled, onChange }) {
  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <DateTimePicker
        className="connectDate"
        defaultValue={dayjs()}
        disabled={disabled}
        onChange={onChange}
      />
    </LocalizationProvider>
  );
}
