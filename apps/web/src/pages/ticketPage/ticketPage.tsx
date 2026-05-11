import {Ticket} from "@/components/ticket/ticket.tsx";
import {Button} from "@/components/ui/button.tsx";

export function TicketPage() {


  return (
    <div>
    <Ticket IsLoading={false} Title="Sample Title" Category="Sample Category" Status={""} Priority={""} AssignedTo={{
      name: "",
      avatarUrl: ""
    }} CreatedBy={{
      name: "",
      avatarUrl: ""
    }} CreatedAt={""} UpdatedAt={""} DueDate={""} Tags={[]} Attachments={[]} Description={""} />

      <Button> Hello </Button>
    </div>
  )
}
