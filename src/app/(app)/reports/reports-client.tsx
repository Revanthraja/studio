"use client";

import { Bar, BarChart, CartesianGrid, LabelList, Line, LineChart, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import {
  ChartContainer,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { occupancyByBuildingData, occupancyByBuildingConfig, occupancyData, rentalIncomeData, rentalIncomeConfig } from "@/lib/data";
import { TrendingUp } from "lucide-react";


export function OccupancyChart() {
    return (
        <ChartContainer
        config={{}}
        className="mx-auto aspect-square h-[250px]"
      >
        <ResponsiveContainer>
            <PieChart>
            <Tooltip
                cursor={false}
                content={<ChartTooltipContent hideLabel />}
            />
            <Pie
                data={occupancyData}
                dataKey="value"
                nameKey="name"
                innerRadius={60}
                strokeWidth={5}
            >
                <LabelList
                    dataKey="name"
                    className="fill-background"
                    stroke="none"
                    fontSize={12}
                    formatter={(value: keyof typeof occupancyData) =>
                        occupancyData[value]?.name
                    }
                />
            </Pie>
            </PieChart>
        </ResponsiveContainer>
      </ChartContainer>
    )
}

export function OccupancyByBuildingChart() {
    return (
        <ChartContainer config={occupancyByBuildingConfig} className="min-h-[300px] w-full">
            <ResponsiveContainer>
                <BarChart data={occupancyByBuildingData} layout="vertical" margin={{ left: 10 }}>
                    <CartesianGrid horizontal={false} />
                    <YAxis
                        dataKey="name"
                        type="category"
                        tickLine={false}
                        axisLine={false}
                        tickMargin={8}
                        className="text-xs"
                    />
                    <XAxis type="number" dataKey="occupancy" axisLine={false} tickLine={false} tickMargin={8} tickFormatter={v => `${v}%`} />
                    <Tooltip cursor={false} content={<ChartTooltipContent />} />
                    <Bar dataKey="occupancy" fill="var(--color-occupancy)" radius={4} />
                </BarChart>
            </ResponsiveContainer>
        </ChartContainer>
    );
}

export function DetailedIncomeChart() {
    return (
        <ChartContainer config={rentalIncomeConfig} className="h-[400px] w-full">
            <ResponsiveContainer>
                <LineChart data={rentalIncomeData} margin={{ left: 12, right: 12, top: 10 }}>
                    <CartesianGrid vertical={false} />
                    <XAxis
                        dataKey="month"
                        tickLine={false}
                        axisLine={false}
                        tickMargin={8}
                    />
                    <YAxis
                        tickLine={false}
                        axisLine={false}
                        tickMargin={8}
                        tickFormatter={(value) => `$${value / 1000}k`}
                    />
                    <Tooltip cursor={false} content={<ChartTooltipContent indicator="dot" />} />
                    <Line
                        dataKey="income"
                        type="natural"
                        stroke="var(--color-income)"
                        strokeWidth={3}
                        dot={true}
                    />
                    <Line
                        dataKey="expenses"
                        type="natural"
                        stroke="var(--color-expenses)"
                        strokeWidth={3}
                        dot={true}
                    />
                </LineChart>
            </ResponsiveContainer>
        </ChartContainer>
    );
}
