export interface User {
  id: string;
  email: string;
  role: string;
  created_at: string;
  updated_at: string;
}

export interface Event {
  id: string;
  title: string;
  description?: string;
  event_date: string;
  created_by?: string;
  created_at: string;
  updated_at: string;
}

export interface Participant {
  id: string;
  name: string;
  email: string;
  cnic: string;
  event_id: string;
  created_at: string;
}

export interface Certificate {
  id: string;
  participant_id: string;
  event_id: string;
  certificate_id: string;
  issued_at: string;
  verified_count: number;
  last_verified_at?: string;
}

export interface CertificateData {
  participant: Participant;
  event: Event;
  certificate: Certificate;
}
