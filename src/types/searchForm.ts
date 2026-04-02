import type React from "react";

export type StationType = "from" | "to"

export type HandleDropdown = (station: string, dest: StationType) => void;

export type DropDownProps = {
    handleDropdown: HandleDropdown;
    stations: string[];
    dest: StationType;
};

export type StationFieldProps = {
    ref?: React.Ref<HTMLInputElement>;
    value: string;
    label: string;
    handleState: (val: string) => void;
    openDropdown: StationType | null;
    setOpenDropdown: (val: StationType | null) => void;
    handleDropdown: HandleDropdown;
    stations: string[];
    dest: StationType;
};

export type SearchError =
  | { type: "empty"; message: string }
  | { type: "same"; message: string }
  | { type: "invalid"; message: string }
  | null;