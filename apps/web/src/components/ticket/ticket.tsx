import { Badge } from '@/components/ui/badge.tsx';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

function getPriorityVariant(priority: string): 'default' | 'secondary' | 'destructive' | 'outline' {
  switch (priority.toLowerCase()) {
    case 'critical':
    case 'high':
      return 'destructive';
    case 'medium':
      return 'default';
    case 'low':
      return 'secondary';
    default:
      return 'outline';
  }
}

function getStatusVariant(status: string): 'default' | 'secondary' | 'outline' {
  switch (status.toLowerCase()) {
    case 'done':
    case 'resolved':
    case 'closed':
      return 'secondary';
    case 'in progress':
    case 'open':
      return 'default';
    default:
      return 'outline';
  }
}

function UserSummary({ label, user }: { label: string; user: User }) {
  return (
    <div className="flex items-center gap-2">
      <img
        src={user.avatarUrl}
        alt={`${user.name} avatar`}
        className="size-8 rounded-full border object-cover"
      />
      <div className="min-w-0">
        <p className="text-muted-foreground text-xs">{label}</p>
        <p className="truncate font-medium text-sm">{user.name}</p>
      </div>
    </div>
  );
}

function DetailItem({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-muted-foreground text-xs">{label}</p>
      <p className="font-medium text-sm">{value}</p>
    </div>
  );
}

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
    <Card className="w-full max-w-3xl">
      <CardHeader loading={IsLoading}>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div className="min-w-0 space-y-1">
            <CardTitle loading={IsLoading} data-testid="ticket-title">
              {Title}
            </CardTitle>
            <CardDescription loading={IsLoading} data-testid="ticket-description">
              {Description || 'No description provided.'}
            </CardDescription>
          </div>

          <div className="flex shrink-0 flex-wrap gap-2">
            <Badge variant={getStatusVariant(Status)}>{Status}</Badge>
            <Badge variant={getPriorityVariant(Priority)}>{Priority}</Badge>
          </div>
        </div>
      </CardHeader>

      <CardContent loading={IsLoading} data-testid="ticket-content">
        <div className="grid gap-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <UserSummary label="Assigned to" user={AssignedTo} />
            <UserSummary label="Created by" user={CreatedBy} />
          </div>

          <div className="grid gap-4 rounded-lg border bg-muted/30 p-4 sm:grid-cols-2 lg:grid-cols-4">
            <DetailItem label="Category" value={Category} />
            <DetailItem label="Created" value={CreatedAt} />
            <DetailItem label="Updated" value={UpdatedAt} />
            <DetailItem label="Due" value={DueDate} />
          </div>

          <div className="space-y-2">
            <p className="font-medium text-muted-foreground text-xs">Tags</p>
            {Tags.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {Tags.map((tag) => (
                  <Badge key={tag} variant="outline">
                    {tag}
                  </Badge>
                ))}
              </div>
            ) : (
              <p className="text-muted-foreground text-sm">No tags added.</p>
            )}
          </div>
        </div>
      </CardContent>

      <CardFooter loading={IsLoading} data-testid="ticket-footer">
        <div className="flex w-full flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-muted-foreground text-sm">
            {Attachments.length === 0
              ? 'No attachments'
              : `${Attachments.length} attachment${Attachments.length === 1 ? '' : 's'}`}
          </p>

          {Attachments.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {Attachments.map((attachment) => (
                <Badge key={attachment} variant="secondary">
                  {attachment}
                </Badge>
              ))}
            </div>
          )}
        </div>
      </CardFooter>
    </Card>
  );
}
