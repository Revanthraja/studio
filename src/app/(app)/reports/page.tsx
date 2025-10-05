import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { OccupancyByBuildingChart, OccupancyChart, DetailedIncomeChart } from "./reports-client";

export default function ReportsPage() {
  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight font-headline">
          Reports & Analytics
        </h2>
      </div>
      <Tabs defaultValue="occupancy">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="occupancy">Occupancy</TabsTrigger>
          <TabsTrigger value="income">Income</TabsTrigger>
          <TabsTrigger value="maintenance">Maintenance</TabsTrigger>
        </TabsList>
        <TabsContent value="occupancy">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
            <Card className="col-span-4 lg:col-span-3">
              <CardHeader>
                <CardTitle className="font-headline">Overall Occupancy</CardTitle>
                <CardDescription>
                  A snapshot of all occupied versus vacant units.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <OccupancyChart />
              </CardContent>
            </Card>
            <Card className="col-span-4">
              <CardHeader>
                <CardTitle className="font-headline">Occupancy by Building</CardTitle>
                <CardDescription>
                  Comparing occupancy rates across different properties.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <OccupancyByBuildingChart />
              </CardContent>
            </Card>
          </div>
        </TabsContent>
        <TabsContent value="income">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline">Detailed Income vs. Expenses</CardTitle>
              <CardDescription>An expanded view of financial performance over the last six months.</CardDescription>
            </CardHeader>
            <CardContent>
                <DetailedIncomeChart />
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="maintenance">
            <Card>
                <CardHeader>
                <CardTitle className="font-headline">Maintenance Analytics</CardTitle>
                <CardDescription>Coming soon: analysis of maintenance request types, resolution times, and costs.</CardDescription>
                </CardHeader>
                <CardContent className="flex items-center justify-center h-64 text-muted-foreground">
                    <p>No data to display yet.</p>
                </CardContent>
            </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
