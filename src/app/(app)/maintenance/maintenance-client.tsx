
"use client";

import * as React from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { maintenanceRequests as initialRequests, type MaintenanceRequest } from "@/lib/data";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
  } from "@/components/ui/dropdown-menu"
import { Button } from "@/components/ui/button";
import { MoreHorizontal } from "lucide-react";
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
  } from "@/components/ui/alert-dialog"

type MaintenanceFilter = "all" | MaintenanceRequest['status'];

interface MaintenanceRequestTableProps {
  filter: MaintenanceFilter;
}

export function MaintenanceRequestTable({ filter }: MaintenanceRequestTableProps) {
  const [requests, setRequests] = React.useState<MaintenanceRequest[]>(initialRequests);
  
  const handleStatusChange = (requestId: string, newStatus: MaintenanceRequest['status']) => {
    setRequests(currentRequests =>
      currentRequests.map(req =>
        req.id === requestId ? { ...req, status: newStatus } : req
      )
    );
  };

  const filteredRequests = React.useMemo(() => {
    if (filter === "all") return requests;
    return requests.filter(req => req.status === filter);
  }, [requests, filter]);

  return (
    <div className="rounded-lg border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Tenant</TableHead>
            <TableHead>Issue</TableHead>
            <TableHead>Date Submitted</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>
                <span className="sr-only">Actions</span>
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {filteredRequests.map((request) => (
            <TableRow key={request.id}>
              <TableCell>
                <div className="font-medium">{request.tenantName}</div>
                <div className="text-sm text-muted-foreground">{request.property} - Unit {request.unit}</div>
              </TableCell>
              <TableCell>{request.issue}</TableCell>
              <TableCell>{request.dateSubmitted}</TableCell>
              <TableCell>
                <Select
                  value={request.status}
                  onValueChange={(value: MaintenanceRequest['status']) => handleStatusChange(request.id, value)}
                >
                  <SelectTrigger className="w-[140px]">
                    <SelectValue placeholder="Set status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="New">New</SelectItem>
                    <SelectItem value="In Progress">In Progress</SelectItem>
                    <SelectItem value="Completed">Completed</SelectItem>
                  </SelectContent>
                </Select>
              </TableCell>
              <TableCell>
                <AlertDialog>
                    <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="h-8 w-8 p-0">
                        <span className="sr-only">Open menu</span>
                        <MoreHorizontal className="h-4 w-4" />
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Actions</DropdownMenuLabel>
                        <AlertDialogTrigger asChild>
                            <DropdownMenuItem onSelect={(e) => e.preventDefault()}>View Details</DropdownMenuItem>
                        </AlertDialogTrigger>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem>Mark as Urgent</DropdownMenuItem>
                    </DropdownMenuContent>
                    </DropdownMenu>
                    <AlertDialogContent>
                        <AlertDialogHeader>
                        <AlertDialogTitle>Maintenance Request Details</AlertDialogTitle>
                        </AlertDialogHeader>
                        <AlertDialogDescription>
                            <div className="space-y-2 text-left text-sm text-foreground">
                                <p><strong>Tenant:</strong> {request.tenantName}</p>
                                <p><strong>Property:</strong> {request.property} - Unit {request.unit}</p>
                                <p><strong>Issue:</strong> {request.issue}</p>
                                <p><strong>Date Submitted:</strong> {request.dateSubmitted}</p>
                                <p><strong>Status:</strong> {request.status}</p>
                                <p><strong>Details:</strong> {request.details}</p>
                            </div>
                        </AlertDialogDescription>
                        <AlertDialogFooter>
                        <AlertDialogCancel>Close</AlertDialogCancel>
                        </AlertDialogFooter>
                    </AlertDialogContent>
                </AlertDialog>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
