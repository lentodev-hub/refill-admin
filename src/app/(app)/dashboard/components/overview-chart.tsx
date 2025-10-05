"use client";

import * as React from "react";
import { Pie, PieChart, ResponsiveContainer, Sector, Cell } from "recharts";

import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";

const chartConfig = {
  value: {
    label: "Orders",
  },
  gas: {
    label: "Gas Refills",
    color: "hsl(48 96% 51%)",
  },
  water: {
    label: "Water Delivery",
    color: "hsl(206 91% 54%)",
  },
};

const colors = [chartConfig.gas.color, chartConfig.water.color];

interface OverviewChartProps {
  data: Array<{
    name: string;
    value: number;
    count: number;
  }>;
}

export function OverviewChart({ data }: OverviewChartProps) {
  const id = "pie-interactive";
  const [activeIndex, setActiveIndex] = React.useState(0);

  const gasRefillData = data.find((d) => d.name === "Gas Refills") || data[0];

  if (!data || data.length === 0) {
    return (
      <div className="flex items-center justify-center h-[300px] text-muted-foreground">
        No data available
      </div>
    );
  }

  return (
    <ChartContainer
      config={chartConfig}
      id={id}
      className="mx-auto aspect-square h-[300px]"
    >
      <ResponsiveContainer>
        <PieChart>
          <ChartTooltip
            cursor={false}
            content={<ChartTooltipContent hideLabel />}
          />
          <Pie
            activeIndex={activeIndex}
            activeShape={({ outerRadius = 0, ...props }) => (
              <g>
                <Sector {...props} outerRadius={outerRadius + 8} />
                <Sector
                  {...props}
                  outerRadius={outerRadius + 16}
                  innerRadius={outerRadius + 10}
                />
              </g>
            )}
            onMouseOver={(_, index) => {
              if (index !== undefined) setActiveIndex(index);
            }}
            data={data}
            dataKey="value"
            nameKey="name"
            innerRadius={60}
            strokeWidth={5}
            // @ts-ignore
            labelLine={false}
          >
            {data.map((entry, index) => (
              <Cell
                key={`cell-${index}`}
                fill={colors[index % colors.length]}
                style={{
                  outline: "none",
                }}
              />
            ))}
          </Pie>
        </PieChart>
      </ResponsiveContainer>
      <div className="flex -translate-y-20 flex-col items-center text-center">
        <span className="text-lg font-bold">{gasRefillData?.value || 0}%</span>
        <span className="text-sm text-muted-foreground">Gas Refills</span>
      </div>
    </ChartContainer>
  );
}
