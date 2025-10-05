"use client";

import { Bar, BarChart, CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import {
  ChartContainer,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { rentalIncomeData, rentalIncomeConfig, maintenanceCostsData, maintenanceCostsConfig } from "@/lib/data";

export function RentalIncomeChart() {
  return (
    <ChartContainer config={rentalIncomeConfig} className="min-h-[200px] w-full">
      <ResponsiveContainer>
        <LineChart data={rentalIncomeData} margin={{ left: 12, right: 12 }}>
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
                type="monotone"
                stroke="var(--color-income)"
                strokeWidth={2}
                dot={false}
            />
            <Line
                dataKey="expenses"
                type="monotone"
                stroke="var(--color-expenses)"
                strokeWidth={2}
                dot={false}
            />
        </LineChart>
      </ResponsiveContainer>
    </ChartContainer>
  );
}

export function MaintenanceCostsChart() {
    return (
      <ChartContainer config={maintenanceCostsConfig} className="min-h-[260px] w-full">
        <ResponsiveContainer>
          <BarChart data={maintenanceCostsData} margin={{ top: 10 }}>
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
              tickFormatter={(value) => `$${value}`}
            />
            <Tooltip cursor={false} content={<ChartTooltipContent />} />
            <Bar dataKey="cost" fill="var(--color-cost)" radius={4} />
          </BarChart>
        </ResponsiveContainer>
      </ChartContainer>
    );
  }
