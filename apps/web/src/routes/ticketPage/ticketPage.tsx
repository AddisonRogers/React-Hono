import { Ticket } from '@/components/ticket/ticket.tsx';
import { Button } from '@/components/ui/button.tsx';

export function TicketPage() {
  return (
    <div className="flex flex-col gap-5 px-5 pt-5">
      <Ticket
        IsLoading={false}
        Title="Sample Title"
        Category="Sample Category"
        Status="In Progress"
        Priority="High"
        AssignedTo={{
          name: 'Ava Thompson',
          avatarUrl: 'https://i.pravatar.cc/150?img=32',
        }}
        CreatedBy={{
          name: 'Liam Carter',
          avatarUrl: 'https://i.pravatar.cc/150?img=12',
        }}
        CreatedAt="12/06/2026"
        UpdatedAt="12/07/2027"
        DueDate="12/08/2028"
        Tags={['abc', 'dbc']}
        Attachments={[]}
        Description=""
      />

      <Button> Hello </Button>
    </div>
  );
}
