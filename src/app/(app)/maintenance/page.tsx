import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { MaintenanceRequestTable } from "./maintenance-client";

export default function MaintenancePage() {
  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight font-headline">
          Maintenance Requests
        </h2>
      </div>
      <Tabs defaultValue="all">
        <TabsList>
          <TabsTrigger value="all">All</TabsTrigger>
          <TabsTrigger value="new">New</TabsTrigger>
          <TabsTrigger value="in_progress">In Progress</TabsTrigger>
          <TabsTrigger value="completed">Completed</TabsTrigger>
        </TabsList>
        <TabsContent value="all">
          <MaintenanceRequestTable filter="all" />
        </TabsContent>
        <TabsContent value="new">
          <MaintenanceRequestTable filter="New" />
        </TabsContent>
        <TabsContent value="in_progress">
          <MaintenanceRequestTable filter="In Progress" />
        </TabsContent>
        <TabsContent value="completed">
          <MaintenanceRequestTable filter="Completed" />
        </TabsContent>
      </Tabs>
    </div>
  );
}
