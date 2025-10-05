import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { buildings } from "@/lib/data";
import { PlusCircle } from "lucide-react";

export default function BuildingsPage() {
  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight font-headline">
          Buildings
        </h2>
        <Button>
          <PlusCircle className="mr-2 h-4 w-4" /> Add Building
        </Button>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {buildings.map((building) => {
          const occupancy = (building.occupiedUnits / building.totalUnits) * 100;
          return (
            <Card key={building.id}>
              <CardHeader>
                <CardTitle className="font-headline">{building.name}</CardTitle>
                <CardDescription>{building.address}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex justify-between items-baseline">
                    <span className="text-sm font-medium text-muted-foreground">Occupancy</span>
                    <span className="font-bold">{occupancy.toFixed(1)}%</span>
                  </div>
                  <Progress value={occupancy} />
                </div>
              </CardContent>
              <CardFooter className="flex justify-between">
                <div className="text-sm">
                  <span className="font-bold">{building.occupiedUnits}</span>
                  <span className="text-muted-foreground"> / {building.totalUnits} Units</span>
                </div>
                <Button variant="outline" size="sm">View Details</Button>
              </CardFooter>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
