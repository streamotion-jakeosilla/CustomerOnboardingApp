import { useCallback, useEffect, useMemo, useState } from "react";
import styled from "styled-components";
import { getCustomers } from "../services/api";
import { Customer } from "../types";

interface CustomerListProps {
  refreshTrigger?: number;
}

const Card = styled.section`
  background: var(--card);
  border: 1px solid var(--border);
  border-radius: 12px;
  padding: 18px;
  box-shadow: 0 2px 10px rgba(15, 23, 42, 0.06);
`;

const CardTitle = styled.h2`
  margin-top: 0;
`;

const TableWrapper = styled.div`
  overflow-x: auto;
  padding-bottom: 8px;
`;

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  margin-top: 12px;
  min-width: 660px;
  table-layout: fixed;
`;

const TableHeader = styled.th`
  text-align: left;
  padding: 10px 12px;
  border-bottom: 1px solid var(--border);
  font-weight: 600;
  background: rgba(15, 23, 42, 0.03);
  word-break: break-word;
`;

const TableCell = styled.td`
  text-align: left;
  padding: 10px 12px;
  border-bottom: 1px solid var(--border);
  word-break: break-word;
`;

export function CustomerList({ refreshTrigger }: CustomerListProps) {
  const [customers, setCustomers] = useState<Customer[]>([]);

  const loadCustomers = useCallback(async () => {
    try {
      const list = await getCustomers();
      setCustomers(list);
    } catch (err) {
      console.error(err);
    }
  }, []);

  useEffect(() => {
    loadCustomers();
  }, [refreshTrigger, loadCustomers]);

  const customerRows = useMemo(() =>
    customers.map((customer) => (
      <tr key={customer.id}>
        <TableCell>
          {customer.firstName} {customer.lastName}
        </TableCell>
        <TableCell>{customer.email}</TableCell>
        <TableCell>{customer.phoneNumber}</TableCell>
        <TableCell>{new Date(customer.dateCreated).toLocaleString()}</TableCell>
      </tr>
    )), [customers]);

  return (
    <Card>
      <CardTitle>Customers</CardTitle>
      {customers.length === 0 ? (
        <p>No customers registered yet.</p>
      ) : (
        <TableWrapper>
          <Table>
            <thead>
              <tr>
                <TableHeader>Name</TableHeader>
                <TableHeader>Email</TableHeader>
                <TableHeader>Phone</TableHeader>
                <TableHeader>Created</TableHeader>
              </tr>
            </thead>
            <tbody>
              {customerRows}
            </tbody>
          </Table>
        </TableWrapper>
      )}
    </Card>
  );
}