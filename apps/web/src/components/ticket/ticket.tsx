import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

export type User = {
  name: string;
  avatarUrl: string;
};

export type TicketProps = {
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
    <Card>
      <CardHeader>
        <CardTitle data-testid="ticket-title">{Title}</CardTitle>
        <CardDescription data-testid="ticket-description">{Description}</CardDescription>
      </CardHeader>
      <CardContent data-testid="ticket-content">Content here</CardContent>
      <CardFooter data-testid="ticket-footer">Footer</CardFooter>
    </Card>
  );
}
