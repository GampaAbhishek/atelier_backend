export interface Ticket {
  id: number;
  poste: string;
  type: string;
  priorite: string;
  impact: string;
  sujet: string;
  description: string;
  piece_jointe?: string | null;
  status?: string;
  timer_started_at?: Date | null;
  timer_ended_at?: Date | null;
  created_at?: Date;
  updated_at?: Date;
  customerId?: number;
}
