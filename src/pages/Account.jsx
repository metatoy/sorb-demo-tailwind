import * as React from 'react'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '@/components/ui/table'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'
import { copy } from '@/lib/kit'

const MOCK_ORDERS = [
  { id: 'JJ-10231', date: '2026-07-02', status: 'Delivered', total: '$98.00' },
  { id: 'JJ-10198', date: '2026-06-14', status: 'Delivered', total: '$196.00' },
]

export function Account() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <div className="flex items-center gap-4">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary text-lg font-semibold text-primary-foreground">
          J
        </div>
        <div>
          <h1 className="text-2xl font-semibold">{copy.account.title}</h1>
          <p className="text-sm text-muted-foreground">demo@janesjeans.example</p>
        </div>
      </div>

      <Tabs defaultValue="orders" className="mt-8">
        <TabsList>
          <TabsTrigger value="orders">{copy.account.tabs.orders}</TabsTrigger>
          <TabsTrigger value="profile">{copy.account.tabs.profile}</TabsTrigger>
          <TabsTrigger value="addresses">{copy.account.tabs.addresses}</TabsTrigger>
        </TabsList>

        <TabsContent value="orders">
          {MOCK_ORDERS.length === 0 ? (
            <p className="mt-6 text-muted-foreground">{copy.account.ordersEmpty}</p>
          ) : (
            <Table className="mt-6">
              <TableHeader>
                <TableRow>
                  <TableHead>Order</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Total</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {MOCK_ORDERS.map((o) => (
                  <TableRow key={o.id}>
                    <TableCell>{o.id}</TableCell>
                    <TableCell>{o.date}</TableCell>
                    <TableCell>{o.status}</TableCell>
                    <TableCell className="text-right">{o.total}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </TabsContent>

        <TabsContent value="profile">
          <div className="mt-6 grid max-w-md gap-4">
            <h2 className="text-lg font-medium">{copy.account.profileHeading}</h2>
            <div>
              <Label htmlFor="pname">Name</Label>
              <Input id="pname" defaultValue="Jane Demo" />
            </div>
            <div>
              <Label htmlFor="pemail">Email</Label>
              <Input id="pemail" defaultValue="demo@janesjeans.example" />
            </div>
            <Button className="w-fit">{copy.account.saveCta}</Button>
          </div>
        </TabsContent>

        <TabsContent value="addresses">
          <p className="mt-6 text-muted-foreground">No saved addresses in this demo session.</p>
        </TabsContent>
      </Tabs>
    </div>
  )
}
