import { format } from "date-fns"
export const now = () => new Date().toISOString();

export const formatDate = (date: string) =>
    format(new Date(date), "dd MMM yyyy, hh:mm a");