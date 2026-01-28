"use client";

import { GlassCard } from "@/components/ui/glass-card";
import { Search } from "lucide-react";
import { useState, useRef } from "react";

interface SearchBarProps {
    onSearch: (city: string) => void;
}

export function SearchBar({ onSearch }: SearchBarProps) {
    const [query, setQuery] = useState("");
    const timerRef = useRef<NodeJS.Timeout>(null);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setQuery(value);

        if (timerRef.current) clearTimeout(timerRef.current);

        timerRef.current = setTimeout(() => {
            if (value.trim()) {
                onSearch(value);
            }
        }, 1000); // 1s debounce
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (timerRef.current) clearTimeout(timerRef.current);
        if (query.trim()) {
            onSearch(query);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="w-full max-w-md mx-auto mb-8 relative z-50">
            <div className="relative group">
                <GlassCard className="rounded-full px-6 py-3 flex items-center border-white/30 group-focus-within:border-white/60 transition-colors">
                    <Search className="w-5 h-5 text-white/70 mr-3" />
                    <input
                        type="text"
                        placeholder="Search city..."
                        value={query}
                        onChange={handleInputChange}
                        className="bg-transparent border-none outline-none text-white placeholder-white/50 w-full text-lg font-medium"
                    />
                </GlassCard>
            </div>
        </form>
    );
}
