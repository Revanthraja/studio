import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { tenants } from "@/lib/data";
import { Badge } from "@/components/ui/badge";
import { PlusCircle, MoreHorizontal } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export default function TenantsPage() {
  const renderTenantTable = (filteredTenants: typeof tenants) => (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Name</TableHead>
          <TableHead>Property</TableHead>
          <TableHead>Lease End Date</TableHead>
          <TableHead>Status</TableHead>
          <TableHead>
            <span className="sr-only">Actions</span>
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {filteredTenants.map((tenant) => (
          <TableRow key={tenant.id}>
            <TableCell>
              <div className="font-medium">{tenant.name}</div>
              <div className="text-sm text-muted-foreground">{tenant.email}</div>
            </TableCell>
            <TableCell>
              {tenant.property} - Unit {tenant.unit}
            </TableCell>
            <TableCell>{tenant.leaseEndDate}</TableCell>
            <TableCell>
              <Badge variant={tenant.status === "Active" ? "secondary" : "outline"}>
                {tenant.status}
              </Badge>
            </TableCell>
            <TableCell>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button aria-haspopup="true" size="icon" variant="ghost">
                    <MoreHorizontal className="h-4 w-4" />
                    <span className="sr-only">Toggle menu</span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuLabel>Actions</DropdownMenuLabel>
                  <DropdownMenuItem>Edit</DropdownMenuItem>
                  <DropdownMenuItem>View Details</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );

  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight font-headline">
          Tenants
        </h2>
        <Button>
          <PlusCircle className="mr-2 h-4 w-4" /> Add Tenant
        </Button>
      </div>

      <Tabs defaultValue="all">
        <TabsList>
          <TabsTrigger value="all">All</TabsTrigger>
          <TabsTrigger value="active">Active</TabsTrigger>
          <TabsTrigger value="inactive">Inactive</TabsTrigger>
        </TabsList>
        <TabsContent value="all">
          <div className="rounded-lg border">
            {renderTenantTable(tenants)}
          </div>
        </TabsContent>
        <TabsContent value="active">
          <div className="rounded-lg border">
            {renderTenantTable(tenants.filter(t => t.status === 'Active'))}
          </div>
        </TabsContent>
        <TabsContent value="inactive">
          <div className="rounded-lg border">
            {renderTenantTable(tenants.filter(t => t.status === 'Inactive'))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
