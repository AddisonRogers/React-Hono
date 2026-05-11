import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Shimmer } from '@shimmer-from-structure/react';

export type User = {
  name: string;
  avatarUrl: string;
};

export type TicketProps = {
  IsLoading: boolean;
  Title: string;
  Category: string;
  Status: string;
  Priority: string;
  AssignedTo: User;
  CreatedBy: User;
  CreatedAt: string;
  UpdatedAt: string;
  DueDate: string;
  Tags: string[];
  Attachments: string[];
  Description: string;
};

export function Ticket(props: TicketProps) {
  const {
    IsLoading,
    Title,
    Category,
    Status,
    Priority,
    AssignedTo,
    CreatedBy,
    CreatedAt,
    UpdatedAt,
    DueDate,
    Tags,
    Attachments,
    Description,
  } = props;

  return (
    <div className="pt-5 px-5 w-3/4">
    <Card>
      <CardHeader>
        <CardTitle loading={false} data-testid="ticket-title">wassup</CardTitle>
        <CardDescription loading={false} data-testid="ticket-description">yahoo</CardDescription>
      </CardHeader>
      <CardContent loading={true} data-testid="ticket-content">Content here</CardContent>
      <CardFooter loading={true} data-testid="ticket-footer">Footer</CardFooter>
    </Card>
    </div>

  );
}
