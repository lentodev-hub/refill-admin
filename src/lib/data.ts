

import type { UserRole, UserStatus } from '@/app/(app)/users/page';

export type Order = {
  id: string;
  user: string;
  vendor: string;
  date: string;
  items: string;
  amount: number;
  status: 'Delivered' | 'Processing' | 'Shipped' | 'Cancelled';
};

export type User = {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  role: UserRole;
  dateJoined: string;
  address: string;
  status: UserStatus;
  flags: number;
};

export type Vendor = {
    id: string;
    name: string;
    rating: number;
    status: 'approved' | 'pending' | 'rejected' | 'flagged' | 'blocked';
    flags: number;
    dateJoined: string;
    orders: number;
    revenue: number;
    location: { lat: number; lon: number };
    email: string;
    phone: string;
    payoutInfo: {
        mpesa: {
            name: string;
            phone: string;
        };
        bank: {
            accountName: string;
            accountNumber: string;
            bank: string;
        };
    };
}

export type Product = {
    id: string;
    name: string;
    category: string;
    status: 'Approved' | 'Pending';
    price: number;
    vendorId: string;
}

export type Refund = {
  id: string;
  orderId: string;
  user: string;
  amount: number;
  status: 'Completed' | 'Pending' | 'Approved' | 'Declined';
  reason: string;
}

export type WithdrawalRequest = {
    id: string;
    vendorId: string;
    amount: number;
    method: 'M-Pesa' | 'Bank Transfer';
    status: 'Pending' | 'Paid';
    date: string;
}

export type SupportTicket = {
    id: string;
    user: string;
    userId: string;
    vendor?: string;
    orderId?: string;
    subject: string;
    status: 'Open' | 'In Progress' | 'Resolved' | 'Escalated';
    priority: 'Low' | 'Medium' | 'High' | 'Urgent';
    category: 'Delivery' | 'Payment' | 'Loyalty Points' | 'App Errors' | 'Vendor Issues';
    date: string;
    messages: {
        sender: 'user' | 'admin';
        text: string;
        timestamp: string;
    }[];
}


export const users: User[] = [
  { id: 'USR001', name: 'Alice Johnson', email: 'alice.j@example.com', phone: '+254712345678', role: 'customer' as UserRole, dateJoined: '2023-01-15', address: '123 Main St, Nairobi', status: 'active', flags: 0 },
  { id: 'USR002', name: 'Bob Williams', email: 'bob.w@example.com', phone: '+254712345679', role: 'vendor' as UserRole, dateJoined: '2023-02-20', address: '456 Oak Ave, Nairobi', status: 'active', flags: 0 },
  { id: 'USR003', name: 'Charlie Brown', email: 'charlie.b@example.com', phone: '+254712345680', role: 'customer' as UserRole, dateJoined: '2023-03-10', address: '789 Pine Ln, Nairobi', status: 'active', flags: 0 },
  { id: 'USR004', name: 'Diana Miller', email: 'diana.m@example.com', phone: '+254712345681', role: 'admin' as UserRole, dateJoined: '2023-01-01', address: '101 Admin Rd, Nairobi', status: 'active', flags: 0 },
  { id: 'USR005', name: 'Ethan Davis', email: 'ethan.d@example.com', phone: '+254712345682', role: 'vendor' as UserRole, dateJoined: '2023-04-05', address: '212 Vendor Blvd, Nairobi', status: 'active', flags: 0 },
  { id: 'USR006', name: 'Fiona Garcia', email: 'fiona.g@example.com', phone: '+254712345683', role: 'customer' as UserRole, dateJoined: '2023-05-21', address: '313 Customer Way, Nairobi', status: 'active', flags: 0 },
  { id: 'USR007', name: 'George Rodriguez', email: 'george.r@example.com', phone: '+254712345684', role: 'customer' as UserRole, dateJoined: '2023-06-11', address: '414 User Circle, Nairobi', status: 'active', flags: 0 },
  { id: 'USR008', name: 'Hannah Martinez', email: 'hannah.m@example.com', phone: '+254712345685', role: 'vendor' as UserRole, dateJoined: '2023-07-19', address: '515 Partner Plaza, Nairobi', status: 'active', flags: 0 },
];

export let orders: Order[] = [
  { id: 'ORD001', user: 'Alice Johnson', vendor: 'GasFast Deliveries', date: '2023-10-26', items: '13kg Gas Refill', amount: 1500, status: 'Delivered' },
  { id: 'ORD002', user: 'Charlie Brown', vendor: 'AquaPure Solutions', date: '2023-10-25', items: '20L Mineral Water', amount: 300, status: 'Processing' },
  { id: 'ORD003', user: 'Fiona Garcia', vendor: 'GasFast Deliveries', date: '2023-10-25', items: '6kg Gas Refill', amount: 750, status: 'Shipped' },
  { id: 'ORD004', user: 'George Rodriguez', vendor: 'The Water Boyz', date: '2023-10-24', items: '10L Spring Water x2', amount: 400, status: 'Cancelled' },
  { id: 'ORD005', user: 'Alice Johnson', vendor: 'AquaPure Solutions', date: '2023-10-23', items: '20L Alkaline Water', amount: 350, status: 'Delivered' },
  { id: 'ORD006', user: 'Charlie Brown', vendor: 'GasFast Deliveries', date: '2023-10-22', items: '22.5kg Industrial LPG', amount: 3200, status: 'Delivered' },
];

export const vendors: Vendor[] = [
  { id: 'VND001', name: 'GasFast Deliveries', email: 'contact@gasfast.com', phone: '+254723456789', rating: 4.8, status: 'approved', flags: 0, dateJoined: '2023-02-20', orders: 120, revenue: 180000, location: { lat: -1.286389, lon: 36.817223 }, payoutInfo: { mpesa: { name: 'GasFast Ltd', phone: '0723456789' }, bank: { accountName: 'GasFast Deliveries Ltd', accountNumber: '1234567890', bank: 'KCB Bank' } } },
  { id: 'VND002', name: 'AquaPure Solutions', email: 'support@aquapure.com', phone: '+254734567890', rating: 4.9, status: 'approved', flags: 0, dateJoined: '2023-04-05', orders: 250, revenue: 75000, location: { lat: -1.292066, lon: 36.821945 }, payoutInfo: { mpesa: { name: 'AquaPure Solutions', phone: '0734567890' }, bank: { accountName: 'AquaPure Solutions', accountNumber: '0987654321', bank: 'Equity Bank' } } },
  { id: 'VND003', name: 'Speedy Gas', email: 'hello@speedygas.com', phone: '+254745678901', rating: 0, status: 'pending', flags: 0, dateJoined: '2023-10-20', orders: 0, revenue: 0, location: { lat: -1.3000, lon: 36.8000 }, payoutInfo: { mpesa: { name: 'Speedy Gas', phone: '0745678901' }, bank: { accountName: 'Speedy Gas Services', accountNumber: '1122334455', bank: 'Co-operative Bank' } } },
  { id: 'VND004', name: 'The Water Boyz', email: 'info@thewaterboyz.com', phone: '+254756789012', rating: 4.5, status: 'rejected', flags: 2, dateJoined: '2023-07-19', orders: 80, revenue: 32000, location: { lat: -1.283333, lon: 36.816667 }, payoutInfo: { mpesa: { name: 'The Water Boyz Ent.', phone: '0756789012' }, bank: { accountName: 'The Water Boyz', accountNumber: '6677889900', bank: 'Absa Bank' } } },
  { id: 'VND005', name: 'LPG Express', email: 'deliveries@lpgexpress.co', phone: '+254767890123', rating: 4.7, status: 'approved', flags: 0, dateJoined: '2023-05-12', orders: 150, revenue: 210000, location: { lat: -1.286389, lon: 36.817223 }, payoutInfo: { mpesa: { name: 'LPG Express Ltd', phone: '0767890123' }, bank: { accountName: 'LPG Express Limited', accountNumber: '5544332211', bank: 'Stanbic Bank' } } },
];

export const products: Product[] = [
    { id: 'PROD001', name: '13kg Gas Refill', category: 'Gas', status: 'Approved', price: 1500, vendorId: 'VND001' },
    { id: 'PROD002', name: '20L Mineral Water', category: 'Water', status: 'Approved', price: 300, vendorId: 'VND002' },
    { id: 'PROD003', name: '6kg Gas Refill', category: 'Gas', status: 'Pending', price: 750, vendorId: 'VND001' },
    { id: 'PROD004', name: '10L Spring Water', category: 'Water', status: 'Approved', price: 200, vendorId: 'VND004' },
    { id: 'PROD005', name: '22.5kg Industrial LPG', category: 'Gas', status: 'Approved', price: 3200, vendorId: 'VND005' },
    { id: 'PROD006', name: '20L Alkaline Water', category: 'Water', status: 'Approved', price: 350, vendorId: 'VND002' },
];

export const financialData = {
  dailyRevenue: 4550,
  weeklyRevenue: 28750,
  monthlyRevenue: 120500,
  dailyCommissions: 682.5,
  weeklyCommissions: 4312.5,
  monthlyCommissions: 18075,
  platformWallet: 750000,
  pendingSettlements: 125000,
  pendingWithdrawals: 45000,
  recentRefunds: [
    { id: 'REF001', orderId: 'ORD004', user: 'George Rodriguez', amount: 400, status: 'Completed', reason: 'Customer cancelled due to long wait times.' },
    { id: 'REF002', orderId: 'ORD002', user: 'Charlie Brown', amount: 300, status: 'Pending', reason: 'Vendor did not have the specified water brand in stock.' },
  ] as Refund[],
};

export const withdrawalRequests: WithdrawalRequest[] = [
    { id: 'WDR001', vendorId: 'VND001', amount: 30000, method: 'M-Pesa', status: 'Pending', date: '2023-10-28' },
    { id: 'WDR002', vendorId: 'VND002', amount: 15000, method: 'Bank Transfer', status: 'Pending', date: '2023-10-27' },
];

export const usersData = {
  totalUsers: 2450,
  newUsers: 150,
  activeCustomers: 850,
  totalVendors: 25,
};

export const revenueChartData = [
  { month: 'Jan', revenue: 85000 },
  { month: 'Feb', revenue: 92000 },
  { month: 'Mar', revenue: 110000 },
  { month: 'Apr', revenue: 105000 },
  { month: 'May', revenue: 122000 },
  { month: 'Jun', revenue: 130000 },
  { month: 'Jul', revenue: 128000 },
  { month: 'Aug', revenue: 140000 },
  { month: 'Sep', revenue: 135000 },
  { month: 'Oct', revenue: 155000 },
  { month: 'Nov', revenue: 160000 },
  { month: 'Dec', revenue: 180000 },
];

export const overviewChartData = [
  { name: 'Gas Refills', value: 65 },
  { name: 'Water Delivery', value: 35 },
];

export const loyaltyData = {
  totalPoints: 125000,
  pointsRedeemed: 45000,
  topUser: { name: "Alice Johnson", points: 2500 },
  mostRedeemed: "13kg Gas Refill"
};



export const analyticsData = {
  directProfits: {
    gas6kg: 80,
    gas13kg: 120,
    water20L: 30,
  },
  vendorWithdrawals: {
    commissionRate: 5, // in percent
    example: {
      totalWithdrawals: 200000,
      income: 10000,
    },
  },
  loyaltyProgram: {
    rewards: [
      { name: "6kg Gas Refill", points: 1200, cost: 80 },
      { name: "13kg Gas Refill", points: 2500, cost: 120 },
      { name: "20L Water Delivery", points: 1200, cost: 30 },
      { name: "KSh 500 Voucher", points: 1500, cost: 500 },
    ],
    targetSpendPercentage: {
      min: 5,
      max: 8,
    },
  },
  monthlyProjection: {
    directProductProfit: 77000,
    vendorWithdrawalFees: 10000,
    subtotal: 87000,
    loyaltySpending: 6000,
    netProfit: 81000,
  },
};

export const supportTickets: SupportTicket[] = [
    {
        id: 'TKT001',
        user: 'Alice Johnson',
        userId: 'USR001',
        vendor: 'GasFast Deliveries',
        orderId: 'ORD001',
        subject: 'Late delivery for ORD001',
        status: 'In Progress',
        priority: 'High',
        category: 'Delivery',
        date: '2023-10-28',
        messages: [
            { sender: 'user', text: 'My order is over an hour late. Can I get an update?', timestamp: '2023-10-28 14:30' },
            { sender: 'admin', text: 'Apologies for the delay, Alice. We are checking with the vendor now and will update you shortly.', timestamp: '2023-10-28 14:35' },
        ],
    },
    {
        id: 'TKT002',
        user: 'Charlie Brown',
        userId: 'USR003',
        orderId: 'ORD002',
        subject: 'Payment failed for new order',
        status: 'Open',
        priority: 'Urgent',
        category: 'Payment',
        date: '2023-10-28',
        messages: [
            { sender: 'user', text: 'I tried to pay with M-Pesa but it failed. The app shows an error.', timestamp: '2023-10-28 12:00' },
        ],
    },
    {
        id: 'TKT003',
        user: 'Fiona Garcia',
        userId: 'USR006',
        subject: 'Missing loyalty points',
        status: 'Resolved',
        priority: 'Medium',
        category: 'Loyalty Points',
        date: '2023-10-27',
        messages: [
             { sender: 'user', text: 'I did not receive points for my last two orders.', timestamp: '2023-10-27 09:00' },
             { sender: 'admin', text: 'Hi Fiona, we have reviewed your account and manually added the missing 300 points. Apologies for the inconvenience.', timestamp: '2023-10-27 09:15' },
        ],
    },
     {
        id: 'TKT004',
        user: 'Bob Williams',
        userId: 'USR002',
        vendor: 'GasFast Deliveries',
        subject: 'App crashing on vendor dashboard',
        status: 'Open',
        priority: 'High',
        category: 'App Errors',
        date: '2023-10-28',
        messages: [
             { sender: 'user', text: 'The app keeps crashing when I try to view my revenue report.', timestamp: '2023-10-28 15:00' },
        ],
    },
];
