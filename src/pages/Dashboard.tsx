import { motion } from "framer-motion";
import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ReferenceLine } from "recharts";
import { Play } from "lucide-react";
import { Button } from "@/components/ui/button";

const emotionalData = [
  { date: "Mar 1", score: 72 },
  { date: "Mar 2", score: 65 },
  { date: "Mar 3", score: 78 },
  { date: "Mar 4", score: 60 },
  { date: "Mar 5", score: 55 },
  { date: "Mar 6", score: 68 },
  { date: "Mar 7", score: 74 },
  { date: "Mar 8", score: 80 },
  { date: "Mar 9", score: 70 },
  { date: "Mar 10", score: 63 },
  { date: "Mar 11", score: 58 },
  { date: "Mar 12", score: 75 },
  { date: "Mar 13", score: 82 },
  { date: "Mar 14", score: 85 },
  { date: "Mar 15", score: 78 },
  { date: "Mar 16", score: 72 },
  { date: "Mar 17", score: 68 },
  { date: "Mar 18", score: 76 },
  { date: "Mar 19", score: 80 },
  { date: "Mar 20", score: 88 },
  { date: "Mar 21", score: 84 },
];

const chartConfig: ChartConfig = {
  score: {
    label: "Emotional Stability",
    color: "hsl(145, 30%, 55%)",
  },
};

const Dashboard = () => {
  return (
    <DashboardLayout>
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-6 max-w-[1100px] mx-auto"
      >
        <div>
          <h1
            className="text-3xl font-bold text-foreground"
            style={{ fontFamily: "Quicksand" }}
          >
            Emotional History
          </h1>
          <p className="text-muted-foreground mt-1">
            Your emotional journey, visualized gently.
          </p>
        </div>

        <Card className="glass-card border-border/50">
          <CardHeader>
            <CardTitle
              className="text-lg font-semibold"
              style={{ fontFamily: "Quicksand" }}
            >
              Stability Over Time
            </CardTitle>
          </CardHeader>
          <CardContent>
            {/* Y-axis labels */}
            <div className="flex items-center justify-between mb-2 px-1">
              <span className="text-xs text-primary font-medium">
                ↑ Stable / Calm
              </span>
            </div>

            <ChartContainer config={chartConfig} className="h-[350px] w-full">
              <LineChart
                data={emotionalData}
                margin={{ top: 8, right: 16, left: 8, bottom: 8 }}
              >
                <defs>
                  <linearGradient id="lineGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="hsl(145, 40%, 50%)" stopOpacity={1} />
                    <stop offset="100%" stopColor="hsl(0, 50%, 65%)" stopOpacity={1} />
                  </linearGradient>
                  <linearGradient id="areaGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="hsl(145, 30%, 55%)" stopOpacity={0.15} />
                    <stop offset="100%" stopColor="hsl(0, 50%, 65%)" stopOpacity={0.05} />
                  </linearGradient>
                </defs>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="hsl(80, 15%, 88%)"
                  vertical={false}
                />
                <XAxis
                  dataKey="date"
                  tick={{ fontSize: 11, fill: "hsl(150, 8%, 50%)" }}
                  axisLine={false}
                  tickLine={false}
                  interval={2}
                />
                <YAxis
                  domain={[40, 100]}
                  tick={{ fontSize: 11, fill: "hsl(150, 8%, 50%)" }}
                  axisLine={false}
                  tickLine={false}
                  width={32}
                />
                <ReferenceLine
                  y={70}
                  stroke="hsl(145, 20%, 75%)"
                  strokeDasharray="6 4"
                  label=""
                />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Line
                  type="monotone"
                  dataKey="score"
                  stroke="url(#lineGradient)"
                  strokeWidth={2.5}
                  dot={false}
                  activeDot={{
                    r: 5,
                    fill: "hsl(145, 30%, 55%)",
                    stroke: "hsl(80, 25%, 97%)",
                    strokeWidth: 2,
                  }}
                />
              </LineChart>
            </ChartContainer>

            <div className="flex items-center justify-between mt-2 px-1">
              <span className="text-xs text-destructive/70 font-medium">
                ↓ Stressed / Unstable
              </span>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Floating Action Button */}
      <motion.div
        className="fixed bottom-6 right-6 z-50"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        <Button
          className="rounded-full px-6 py-6 text-sm font-semibold shadow-lg hover:shadow-xl transition-shadow duration-300 bg-primary text-primary-foreground hover:bg-primary/90"
        >
          <Play className="w-4 h-4 mr-1" />
          Start Sandbox Now
        </Button>
      </motion.div>
    </DashboardLayout>
  );
};

export default Dashboard;
