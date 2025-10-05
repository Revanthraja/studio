import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { payments, type Payment } from "@/lib/data";
import { Badge } from "@/components/ui/badge";

export default function PaymentsPage() {

  const getBadgeVariant = (status: Payment['status']) => {
    switch (status) {
      case 'Paid':
        return 'default';
      case 'Pending':
        return 'secondary';
      case 'Overdue':
        return 'destructive';
      default:
        return 'outline';
    }
  }

  const renderPaymentsTable = (filteredPayments: Payment[]) => (
    <div className="rounded-lg border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Tenant</TableHead>
            <TableHead>Amount</TableHead>
            <TableHead>Date</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Transaction ID</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {filteredPayments.map((payment) => (
            <TableRow key={payment.id}>
              <TableCell className="font-medium">{payment.tenantName}</TableCell>
              <TableCell>${payment.amount.toFixed(2)}</TableCell>
              <TableCell>{payment.date}</TableCell>
              <TableCell>
                <Badge variant={getBadgeVariant(payment.status)}>
                  {payment.status}
                </Badge>
              </TableCell>
              <TableCell className="text-muted-foreground">{payment.id}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );

  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight font-headline">
          Payments
        </h2>
      </div>

      <Tabs defaultValue="all">
        <TabsList>
          <TabsTrigger value="all">All</TabsTrigger>
          <TabsTrigger value="paid">Paid</TabsTrigger>
          <TabsTrigger value="pending">Pending</TabsTrigger>
          <TabsTrigger value="overdue">Overdue</TabsTrigger>
        </TabsList>
        <TabsContent value="all">
          {renderPaymentsTable(payments)}
        </TabsContent>
        <TabsContent value="paid">
          {renderPaymentsTable(payments.filter(p => p.status === 'Paid'))}
        </TabsContent>
        <TabsContent value="pending">
          {renderPaymentsTable(payments.filter(p => p.status === 'Pending'))}
        </TabsContent>
        <TabsContent value="overdue">
          {renderPaymentsTable(payments.filter(p => p.status === 'Overdue'))}
        </TabsContent>
      </Tabs>
    </div>
  );
}
