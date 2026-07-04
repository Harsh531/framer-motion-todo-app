import { CheckCircle2 } from "lucide-react";
import { useTodoStats } from "../hooks/useTodoStats";
import StatCard from "./StatCard";

export default function TodoStats() {
    const { total, pending, completed } = useTodoStats();


    return (
        <div className="grid grid-cols-3 gap-4">
            <StatCard
                label="Total"
                value={total}
                icon={<CheckCircle2 size={18} />}
                color="success"
            />

            <StatCard
                label="Pending"
                value={pending}
                icon={<CheckCircle2 size={18} />}
                color="success"
            />

            <StatCard
                label="Completed"
                value={completed}
                icon={<CheckCircle2 size={18} />}
                color="success"
            />
        </div>
    );
}