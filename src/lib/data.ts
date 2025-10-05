import type { ChartConfig } from "@/components/ui/chart"

export type Tenant = {
  id: string;
  name: string;
  email: string;
  property: string;
  unit: number;
  leaseStartDate: string;
  leaseEndDate: string;
  status: 'Active' | 'Inactive';
};

export const tenants: Tenant[] = [
  { id: 'TEN001', name: 'Alice Johnson', email: 'alice@example.com', property: 'Sunset Apartments', unit: 101, leaseStartDate: '2023-08-01', leaseEndDate: '2024-07-31', status: 'Active' },
  { id: 'TEN002', name: 'Bob Williams', email: 'bob@example.com', property: 'Sunset Apartments', unit: 204, leaseStartDate: '2023-06-15', leaseEndDate: '2024-06-14', status: 'Active' },
  { id: 'TEN003', name: 'Charlie Brown', email: 'charlie@example.com', property: 'Oak Residence', unit: 32, leaseStartDate: '2024-01-10', leaseEndDate: '2025-01-09', status: 'Active' },
  { id: 'TEN004', name: 'Diana Miller', email: 'diana@example.com', property: 'Maple Courts', unit: 12, leaseStartDate: '2022-11-20', leaseEndDate: '2023-11-19', status: 'Inactive' },
  { id: 'TEN005', name: 'Ethan Davis', email: 'ethan@example.com', property: 'Sunset Apartments', unit: 305, leaseStartDate: '2024-02-01', leaseEndDate: '2025-01-31', status: 'Active' },
  { id: 'TEN006', name: 'Fiona Clark', email: 'fiona@example.com', property: 'Oak Residence', unit: 15, leaseStartDate: '2023-09-01', leaseEndDate: '2024-08-31', status: 'Active' },
  { id: 'TEN007', name: 'George Hall', email: 'george@example.com', property: 'Maple Courts', unit: 8, leaseStartDate: '2024-03-15', leaseEndDate: '2025-03-14', status: 'Active' },
];

export type Building = {
  id: string;
  name: string;
  address: string;
  totalUnits: number;
  occupiedUnits: number;
};

export const buildings: Building[] = [
  { id: 'BLD01', name: 'Sunset Apartments', address: '123 Sol Drive, Sunville', totalUnits: 50, occupiedUnits: 45 },
  { id: 'BLD02', name: 'Oak Residence', address: '456 Grove Lane, Forestown', totalUnits: 30, occupiedUnits: 28 },
  { id: 'BLD03', name: 'Maple Courts', address: '789 Leaf Ave, Treetop City', totalUnits: 20, occupiedUnits: 18 },
  { id: 'BLD04', name: 'Pine Tower', address: '101 Conifer Rd, Pinewood', totalUnits: 100, occupiedUnits: 82 },
];

export type Payment = {
  id: string;
  tenantId: string;
  tenantName: string;
  amount: number;
  date: string;
  status: 'Paid' | 'Pending' | 'Overdue';
};

export const payments: Payment[] = [
  { id: 'PAY001', tenantId: 'TEN001', tenantName: 'Alice Johnson', amount: 1200, date: '2024-07-01', status: 'Paid' },
  { id: 'PAY002', tenantId: 'TEN002', tenantName: 'Bob Williams', amount: 1350, date: '2024-07-01', status: 'Paid' },
  { id: 'PAY003', tenantId: 'TEN003', tenantName: 'Charlie Brown', amount: 950, date: '2024-07-01', status: 'Overdue' },
  { id: 'PAY004', tenantId: 'TEN005', tenantName: 'Ethan Davis', amount: 1250, date: '2024-07-01', status: 'Paid' },
  { id: 'PAY005', tenantId: 'TEN006', tenantName: 'Fiona Clark', amount: 980, date: '2024-07-02', status: 'Pending' },
  { id: 'PAY006', tenantId: 'TEN007', tenantName: 'George Hall', amount: 1100, date: '2024-06-01', status: 'Paid' },
];

export type MaintenanceRequest = {
  id: string;
  tenantId: string;
  tenantName: string;
  unit: number;
  property: string;
  issue: string;
  details: string;
  dateSubmitted: string;
  status: 'New' | 'In Progress' | 'Completed';
};

export const maintenanceRequests: MaintenanceRequest[] = [
  { id: 'REQ001', tenantId: 'TEN002', tenantName: 'Bob Williams', unit: 204, property: 'Sunset Apartments', issue: 'Leaky Faucet', details: 'The kitchen sink faucet has been dripping for two days.', dateSubmitted: '2024-07-18', status: 'New' },
  { id: 'REQ002', tenantId: 'TEN003', tenantName: 'Charlie Brown', unit: 32, property: 'Oak Residence', issue: 'A/C Not Cooling', details: 'The air conditioning unit is running but not cooling the apartment.', dateSubmitted: '2024-07-17', status: 'In Progress' },
  { id: 'REQ003', tenantId: 'TEN005', tenantName: 'Ethan Davis', unit: 305, property: 'Sunset Apartments', issue: 'Broken Window Latch', details: 'The latch on the bedroom window is broken and it won\'t close properly.', dateSubmitted: '2024-07-15', status: 'Completed' },
  { id: 'REQ004', tenantId: 'TEN001', tenantName: 'Alice Johnson', unit: 101, property: 'Sunset Apartments', issue: 'Clogged drain', details: 'The shower drain is clogged and water is backing up.', dateSubmitted: '2024-07-19', status: 'New' },
];

export const dashboardStats = {
  totalBuildings: buildings.length,
  totalUnits: buildings.reduce((sum, b) => sum + b.totalUnits, 0),
  occupancyRate: (buildings.reduce((sum, b) => sum + b.occupiedUnits, 0) / buildings.reduce((sum, b) => sum + b.totalUnits, 0)) * 100,
  totalTenants: tenants.filter(t => t.status === 'Active').length,
};

export const rentalIncomeData = [
  { month: "January", income: 45000, expenses: 20000 },
  { month: "February", income: 48000, expenses: 22000 },
  { month: "March", income: 52000, expenses: 25000 },
  { month: "April", income: 51000, expenses: 24000 },
  { month: "May", income: 55000, expenses: 26000 },
  { month: "June", income: 54000, expenses: 27000 },
];
export const rentalIncomeConfig = {
  income: { label: "Income", color: "hsl(var(--chart-1))" },
  expenses: { label: "Expenses", color: "hsl(var(--chart-2))" },
} satisfies ChartConfig;

export const maintenanceCostsData = [
    { month: "January", cost: 1200 },
    { month: "February", cost: 900 },
    { month: "March", cost: 1500 },
    { month: "April", cost: 1100 },
    { month: "May", cost: 1800 },
    { month: "June", cost: 1300 },
  ];
export const maintenanceCostsConfig = {
  cost: { label: "Maintenance Costs", color: "hsl(var(--chart-2))" },
} satisfies ChartConfig;

export const occupancyData = [
    { name: 'Occupied', value: dashboardStats.occupancyRate, fill: 'hsl(var(--chart-1))' },
    { name: 'Vacant', value: 100 - dashboardStats.occupancyRate, fill: 'hsl(var(--muted))' },
]

export const occupancyByBuildingData = buildings.map(b => ({
  name: b.name,
  occupancy: (b.occupiedUnits / b.totalUnits) * 100,
}));
export const occupancyByBuildingConfig = {
  occupancy: { label: "Occupancy %", color: "hsl(var(--chart-1))" },
} satisfies ChartConfig;
